
import { useState, type FormEvent } from 'react'

type PolicySource = {
  source: string
  section: string
  chunk_id?: string
  similarity?: number
}

type PolicyResponse = {
  answer: string
  sources: PolicySource[]
}

type PolicyChatProps = {
  question: string
  onQuestion: (question: string) => void
}

export default function PolicyChat({ question, onQuestion }: PolicyChatProps) {
  const [response, setResponse] = useState<PolicyResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function askPolicy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedQuestion = question.trim()
    if (trimmedQuestion.length < 3 || loading) return

    setLoading(true)
    setError('')

    try {
      const result = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmedQuestion }),
      })

      if (!result.ok) {
        throw new Error(`API request failed: ${result.status}`)
      }

      const data = (await result.json()) as PolicyResponse
      setResponse(data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to get an answer.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="policy-chat" className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 py-10">
      <div>
        <p className="text-xs tracking-widest text-teal-400">
          RAG • LLAMA 3.2 • CHROMADB
        </p>
        <h2 className="mt-3 text-3xl font-semibold">
          Ask a policy question
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Search your policy knowledge base with locally hosted AI.
        </p>
      </div>

      <form onSubmit={askPolicy} className="rounded-2xl border border-white/10 bg-zinc-900/80 p-4">
        <label htmlFor="policy-question" className="mb-3 block text-sm text-gray-300">
          Your question
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="policy-question"
            type="text"
            value={question}
            onChange={(event) => onQuestion(event.target.value)}
            maxLength={1000}
            placeholder="When must employee access be disabled?"
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-gray-200 outline-none focus:border-teal-400"
          />

          <button
            type="submit"
            disabled={loading || question.trim().length < 3}
            className="rounded-xl bg-teal-500 px-6 py-3 font-semibold text-black disabled:opacity-50"
          >
            {loading ? 'Thinking...' : 'Ask'}
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      {response && (
        <article className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
          <h3 className="mb-4 font-semibold text-teal-400">
            Policy Assistant
          </h3>

          <p className="whitespace-pre-wrap leading-7 text-gray-200">
            {response.answer}
          </p>

          {response.sources?.length > 0 && (
            <div className="mt-6 border-t border-white/10 pt-4">
              <h4 className="mb-3 text-sm font-semibold">
                Retrieved Sources
              </h4>

              {response.sources.map((source, index) => (
                <div
                  key={`${source.chunk_id ?? source.section}-${index}`}
                  className="mb-2 rounded-lg border border-white/10 bg-black/30 p-3 text-sm text-gray-400"
                >
                  <p>{source.source}</p>
                  <p className="text-teal-400">{source.section}</p>
                </div>
              ))}
            </div>
          )}
        </article>
      )}
    </section>
  )
}
