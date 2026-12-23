import './App.css'
import { useState } from 'react'
import PolicyChat from './components/PolicyChat'
import Sidebar from './components/Sidebar'
import KnowledgePanel from './components/KnowledgePanel'


function App() {
  const [question, setQuestion] = useState('')
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07090b] text-[#d6d9dc]">
      <div className="metallic-background pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-teal-400">
              POLICY INTELLIGENCE
            </p>
            <h1 className="mt-2 text-2xl font-semibold">
              Financial Policy AI Assistant
            </h1>
          </div>

          <span className="rounded-full border border-white/15 px-4 py-2 text-xs text-gray-400">
            Development Preview
          </span>
        </header>

        <section className="flex flex-1 items-center justify-center py-16">
          <div className="max-w-2xl text-center">
            <p className="mb-4 text-sm text-teal-400">
              RAG • LLAMA 3.2 • CHROMADB
            </p>

            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Ask questions.
              <br />
              Find answers.
              <br />
              <span className="text-teal-400">Verify sources.</span>
            </h2>

            <p className="mt-6 text-gray-400">
              Explore financial and cybersecurity policies using
              retrieval-augmented generation and locally hosted AI.
            </p>
          </div>
        </section>
    
        <div className="flex flex-1 flex-col gap-6 lg:flex-row">
          <Sidebar />

          <div className='min-w-0 flex-1'>
          <PolicyChat 
            question={question}
            onQuestion={setQuestion}
          />
          </div>

          <KnowledgePanel onQuestionSelect={setQuestion} />
          </div>  
      </div>
    </main>
  )
}

export default App
