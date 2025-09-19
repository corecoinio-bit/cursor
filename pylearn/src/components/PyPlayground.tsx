'use client'

import React from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { motion } from 'framer-motion'
import { Play, Sparkles, StopCircle } from 'lucide-react'
import { useGameStore } from '@/store/gameStore'

type Props = { starter?: string; lessonKey?: string }

type WorkerMessage = { type: 'ready' | 'stdout' | 'result' | 'error'; data?: string }

export function PyPlayground({ starter = 'print("Hello, Python!")\n', lessonKey }: Props) {
  const [code, setCode] = React.useState(starter)
  const [output, setOutput] = React.useState<string>('')
  const [status, setStatus] = React.useState<'idle' | 'running' | 'ready'>('idle')
  const workerRef = React.useRef<Worker | null>(null)
  const addPoints = useGameStore(s => s.addPoints)
  const incrementStreak = useGameStore(s => s.incrementStreak)

  React.useEffect(() => {
    const worker = new Worker('/pyodide-worker.js')
    workerRef.current = worker
    worker.onmessage = (e: MessageEvent<WorkerMessage>) => {
      const { type, data } = e.data || ({} as WorkerMessage)
      if (type === 'ready') setStatus('ready')
      if (type === 'stdout' && typeof data === 'string') setOutput((prev: string) => prev + data + '\n')
      if (type === 'result') {
        if (typeof data === 'string' && data) setOutput((prev: string) => prev + data + '\n')
        setStatus('idle')
        addPoints(5); incrementStreak()
      }
      if (type === 'error' && typeof data === 'string') {
        setOutput((prev: string) => prev + '[Error] ' + data + '\n')
        setStatus('idle')
      }
    }
    worker.postMessage({ type: 'init' })
    return () => worker.terminate()
  }, [addPoints, incrementStreak])

  const run = () => {
    setOutput('')
    setStatus('running')
    workerRef.current?.postMessage({ type: 'run', code })
  }

  const askHint = async () => {
    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, lessonKey }),
      })
      const data = await res.json()
      setOutput((prev: string) => prev + '\n[Hint] ' + (data.hint ?? 'No hint') + '\n')
    } catch {
      setOutput((prev: string) => prev + '\n[Hint] Try printing intermediate values or using a smaller input.\n')
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white/70 backdrop-blur p-4 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Interactive Python</h3>
        <div className="flex gap-2">
          <button onClick={run} disabled={status === 'running'} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-brand text-white hover:bg-brand/90">
            <Play size={16}/> Run
          </button>
          <button onClick={askHint} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border">
            <Sparkles size={16}/> Hint
          </button>
          <button onClick={() => setOutput('')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border">
            <StopCircle size={16}/> Clear
          </button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
        <CodeMirror
          value={code}
          height="260px"
          theme="light"
          extensions={[python()]}
          onChange={(v: string) => setCode(v)}
        />
      </motion.div>

      <div className="mt-3">
        <div className="text-sm font-medium text-slate-600">Output</div>
        <pre className="mt-1 h-40 overflow-auto rounded-md bg-slate-50 p-3 text-sm">{output || '...'}</pre>
        {status !== 'ready' && (
          <div className="text-xs text-slate-500 mt-1">Loading Python runtime...</div>
        )}
      </div>
    </div>
  )
}