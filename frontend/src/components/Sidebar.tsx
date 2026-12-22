
const plannedFeatures = [
  'Policy Library',
  'Chat History',
  'Saved Answers',
  'Upload Documents',
]

export default function Sidebar() {
  return (
    <aside className="w-full shrink-0 rounded-2xl border border-white/10 bg-zinc-950/70 p-5 lg:w-64">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-teal-400">
          WORKSPACE
        </p>
        <h2 className="mt-2 text-lg font-semibold text-gray-200">
          Policy Intelligence
        </h2>
      </div>

      <nav aria-label="Main navigation">
        <a
          href="#policy-chat"
          aria-current="page"
          className="block rounded-xl border border-teal-500/30 bg-teal-500/15 px-4 py-3 font-medium text-teal-300"
        >
          Ask a Question
        </a>
      </nav>

      <div className="mt-3 space-y-2">
        {plannedFeatures.map((feature) => (
          <div
            key={feature}
            className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-gray-500"
          >
            <span>{feature}</span>
            <span className="text-xs">Soon</span>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-medium text-gray-300">
          AI Engine
        </p>
        <p className="mt-2 text-xs text-gray-400">
          Llama 3.2 • ChromaDB
        </p>
        <p className="mt-1 text-xs text-teal-400">
          Local Development
        </p>
      </div>
    </aside>
  )
}
