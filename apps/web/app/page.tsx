import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16 sm:px-10">
      <section id="strategy-lab" className="max-w-3xl">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">
          Agentic quantitative research
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
          AlphaForgeGPT
        </h1>
        <p className="mt-7 text-3xl font-medium tracking-tight text-white sm:text-5xl">
          Turn trading ideas into testable strategies.
        </p>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
          Transform natural-language hypotheses into structured strategies, realistic backtests,
          risk verification, and explainable quantitative research reports.
        </p>
        <p className="mt-10 text-2xl font-medium tracking-tight text-emerald-200 sm:text-3xl">
          Research. Test. Verify.
        </p>
        <Link
          href="#strategy-lab"
          className="mt-10 inline-flex rounded-full border border-emerald-300/40 bg-emerald-300 px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
        >
          Enter Strategy Lab
        </Link>
      </section>
    </main>
  );
}
