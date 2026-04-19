function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-tight">React + Tailwind</h1>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#about" className="hover:text-slate-900">
              About
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
        <section>
          <p className="mb-3 inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700">
            Starter Template
          </p>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Build fast with React and Tailwind CSS
          </h2>
          <p className="mt-5 max-w-xl text-slate-600">
            A clean and responsive starting point with utility-first styling, ready for your next project.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700">
              Get Started
            </button>
            <button className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
              View Docs
            </button>
          </div>
        </section>

        <section id="features" className="grid gap-4">
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Utility-first styling</h3>
            <p className="mt-2 text-sm text-slate-600">Style directly in your markup with Tailwind classes.</p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Responsive by default</h3>
            <p className="mt-2 text-sm text-slate-600">Use breakpoint utilities to adapt layouts to any screen.</p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Easy to customize</h3>
            <p className="mt-2 text-sm text-slate-600">Extend your theme with colors, spacing, and typography.</p>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
