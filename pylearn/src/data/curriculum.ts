export type Lesson = {
  id: string
  title: string
  summary: string
  codeStarter?: string
  quiz?: { question: string; options: string[]; answer: number }
  project?: { brief: string }
}

export const curriculum: Record<string, Lesson[]> = {
  beginner: [
    { id: 'variables', title: 'Variables', summary: 'Learn Python variables and types',
      codeStarter: 'x = 42\nprint(x)\n' },
    { id: 'loops', title: 'Loops', summary: 'for and while loops',
      codeStarter: 'for i in range(5):\n    print(i)\n' },
    { id: 'conditionals', title: 'Conditionals', summary: 'if/elif/else',
      codeStarter: 'x = 7\nif x % 2 == 0:\n    print("even")\nelse:\n    print("odd")\n' },
    { id: 'functions', title: 'Functions', summary: 'Define and call functions',
      codeStarter: 'def add(a, b):\n    return a + b\nprint(add(2, 3))\n' },
  ],
  intermediate: [
    { id: 'oop', title: 'OOP', summary: 'Classes and objects',
      codeStarter: 'class Counter:\n    def __init__(self):\n        self.n = 0\n    def inc(self):\n        self.n += 1\nc = Counter(); c.inc(); print(c.n)\n' },
    { id: 'errors', title: 'Error Handling', summary: 'try/except/raise' },
    { id: 'files', title: 'File Handling', summary: 'Read/write files' },
    { id: 'modules', title: 'Modules', summary: 'import and packages' },
  ],
  advanced: [
    { id: 'data-structures', title: 'Data Structures', summary: 'lists, dicts, sets, heaps' },
    { id: 'algorithms', title: 'Algorithms', summary: 'complexity, sorting, searching' },
    { id: 'decorators', title: 'Decorators', summary: 'decorate functions', codeStarter:
      'def log(fn):\n    def wrap(*a, **k):\n        print("calling", fn.__name__)\n        return fn(*a, **k)\n    return wrap\n\n@log\ndef greet():\n    print("hi")\n\ngreet()\n' },
    { id: 'generators', title: 'Generators', summary: 'yield and iterators' },
    { id: 'apis', title: 'APIs', summary: 'requests and JSON' },
    { id: 'databases', title: 'Databases', summary: 'sqlite basics' },
  ],
  expert: [
    { id: 'scraping', title: 'Web Scraping', summary: 'BeautifulSoup & requests' },
    { id: 'automation', title: 'Automation', summary: 'os, subprocess, schedulers' },
    { id: 'data-analysis', title: 'Data Analysis', summary: 'pandas, numpy basics' },
    { id: 'ml', title: 'Intro ML', summary: 'simple classifiers' },
  ],
}