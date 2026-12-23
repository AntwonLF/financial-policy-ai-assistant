
const topics = [
  'Multi-Factor Authentication',
  'Account Termination',
  'Access Reviews',
  'Unauthorized Access Reporting',
]

const exampleQuestions = [
  'When must employee access be disabled?',
  'How often are access reviews required?',
  'What are the MFA requirements?',
]
type KnowledgePanelProps = {
  onQuestionSelect: (question: string) => void
}

export default function KnowledgePanel({ onQuestionSelect }: KnowledgePanelProps) {
  return (
    <aside
      aria-label="Knowledge base information"
      className="w-full shrink-0 self-start rounded-2xl border border-white/10 bg-zinc-950/70 p-5 lg:w-64 xl:w-72"
    >
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-teal-400">
          KNOWLEDGE BASE
        </p>
        <h2 className="mt-2 text-lg font-semibold text-gray-200">
          Policy Library
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Explore the sample policy available to the AI.
        </p>
      </div>

      <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-4">
        <p className="text-xs text-gray-400">Demo Document</p>
        <h3 className="mt-2 font-medium text-gray-200">
          Access Control Policy
        </h3>
        <p className="mt-2 text-xs text-teal-400">
          Indexed for semantic retrieval
        </p>
      </div>

      <div className="mt-7">
        <h3 className="mb-3 text-sm font-semibold text-gray-300">
          Policy Topics
        </h3>

        <div className="space-y-2">
          {topics.map((topic) => (
            <div
              key={topic}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-400"
            >
              {topic}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-white/10 pt-5">
        <h3 className="mb-3 text-sm font-semibold text-gray-300">
          Example Questions
        </h3>

        <div className="space-y-3">
          
{exampleQuestions.map((question) => (
  <button
    key={question}
    type="button"
    onClick={() => {
      onQuestionSelect(question)
      document.getElementById('policy-question')?.focus()
    }}
    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-left text-sm text-gray-300 transition hover:border-teal-500/40 hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-teal-400"
  >

          {question}
        </button>
      ))}
        </div>
      </div>
    </aside>
  )
}
