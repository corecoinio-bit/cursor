/* global self */
let pyodideReadyPromise;
async function initPyodide() {
  importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.3/full/pyodide.js');
  const pyodide = await self.loadPyodide({ stdout: (t) => self.postMessage({ type: 'stdout', data: t }) });
  await pyodide.loadPackage(['micropip']);
  return pyodide;
}
self.onmessage = async (event) => {
  const { type, code } = event.data || {};
  if (type === 'init') {
    if (!pyodideReadyPromise) pyodideReadyPromise = initPyodide();
    await pyodideReadyPromise;
    self.postMessage({ type: 'ready' });
    return;
  }
  if (type === 'run') {
    try {
      const pyodide = await pyodideReadyPromise;
      const result = await pyodide.runPythonAsync(code);
      self.postMessage({ type: 'result', data: typeof result === 'undefined' ? '' : String(result) });
    } catch (err) {
      self.postMessage({ type: 'error', data: String(err) });
    }
  }
};