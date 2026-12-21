const steps = [
  { title: "Ask", text: "Type a plain-English question about a KPI." },
  { title: "Trace", text: "Follow the number back through every data layer." },
  { title: "Investigate", text: "AI agents test each suspect with real queries." },
  { title: "Verify", text: "A Skeptic agent tries to disprove the answer." },
  { title: "Explain & act", text: "A cited answer and a fix ticket for a human to approve." },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-12 px-6 py-20">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-medium uppercase tracking-widest text-orange-600">
          Prototype · work in progress
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Explain My Number
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A team of AI agents that finds out <em>why</em> a business number changed, and proves it.
          Is it a real business change, or is something broken in the data?
        </p>
        <blockquote className="border-l-4 border-orange-500 pl-4 text-zinc-800 dark:text-zinc-200">
          &ldquo;Why did Net Revenue for EMEA Snacks drop 18% in March 2026?&rdquo;
        </blockquote>
      </header>

      <section aria-labelledby="how" className="flex flex-col gap-4">
        <h2 id="how" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          How it works
        </h2>
        <ol className="grid gap-3 sm:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <p className="text-xs font-semibold text-orange-600">Step {i + 1}</p>
              <p className="font-medium text-zinc-900 dark:text-zinc-50">{step.title}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-auto text-sm text-zinc-500">
        All company names, data and documents are fictional (Aurora Consumer Goods). 100% synthetic
        data.
      </footer>
    </main>
  );
}
