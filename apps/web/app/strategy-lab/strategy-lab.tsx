"use client";

import { useState, type ReactNode } from "react";

const defaultIdea =
  "Buy oversold large-cap technology stocks after positive earnings events, while avoiding high-volatility market regimes.";

const promptSuggestions = [
  "Quality momentum after earnings",
  "Defensive dividend rotation",
  "Low-volatility mean reversion",
];

const signals = [
  {
    name: "RSI 14",
    type: "Technical",
    description: "Relative strength index",
    parameters: "period: 14 · source: close",
    tone: "cyan",
  },
  {
    name: "20-day momentum",
    type: "Technical",
    description: "Close-to-close return",
    parameters: "lookback: 20d · lag: 1d",
    tone: "cyan",
  },
  {
    name: "Historical volatility",
    type: "Technical",
    description: "Annualized realized volatility",
    parameters: "window: 20d · annualization: 252",
    tone: "cyan",
  },
  {
    name: "Earnings sentiment",
    type: "Sentiment",
    description: "Point-in-time earnings tone",
    parameters: "window: 2d · threshold: +0.65",
    tone: "amber",
  },
  {
    name: "Market regime",
    type: "Regime",
    description: "Volatility regime classifier",
    parameters: "benchmark: SPY · window: 60d",
    tone: "emerald",
  },
];

const blueprintSections = [
  {
    title: "Universe",
    summary: "US large-cap technology · 28 eligible assets",
    status: "Configured",
    content: (
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Region" value="United States" />
        <Field label="Asset class" value="Equities" />
        <Field label="Universe" value="Large-cap technology" />
      </div>
    ),
  },
  {
    title: "Exit Rules",
    summary: "RSI recovery, signal decay, or 20-day maximum hold",
    status: "3 rules",
    content: (
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Profit / signal exit" value="RSI 14 above 55" />
        <Field label="Time exit" value="20 trading days" />
      </div>
    ),
  },
  {
    title: "Portfolio",
    summary: "Equal weight · 8 positions · weekly rebalance",
    status: "Configured",
    content: (
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Construction" value="Equal weight" />
        <Field label="Max positions" value="8" />
        <Field label="Rebalance" value="Weekly" />
      </div>
    ),
  },
  {
    title: "Risk",
    summary: "15% max position · 10% volatility target",
    status: "Review",
    content: (
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Maximum position weight" value="15%" warning />
        <Field label="Portfolio volatility target" value="10% annualized" />
      </div>
    ),
  },
  {
    title: "Execution",
    summary: "Next-day open · costs not yet configured",
    status: "Needs input",
    content: (
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Fill timing" value="Next session open" />
        <Field label="Fees" value="0 bps" warning />
        <Field label="Slippage" value="0 bps" warning />
      </div>
    ),
  },
];

const stages = [
  "Trading Idea",
  "Blueprint",
  "Validation",
  "Compilation",
  "Backtest",
  "Risk Verification",
];

type IconName =
  | "spark"
  | "cube"
  | "check"
  | "chevron"
  | "plus"
  | "warning"
  | "error"
  | "code"
  | "shield"
  | "sliders";

function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    spark: <path d="m12 3 1.3 4.2L17.5 8.5l-4.2 1.3L12 14l-1.3-4.2-4.2-1.3 4.2-1.3L12 3Zm-6 9 .8 2.2L9 15l-2.2.8L6 18l-.8-2.2L3 15l2.2-.8L6 12Z" />,
    cube: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v9m8-4.5-8 4.5m-8-4.5 8 4.5m0 9v-9" />,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    warning: <path d="M12 3 2.8 20h18.4L12 3Zm0 6v5m0 3h.01" />,
    error: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5m0 3h.01" />,
    code: <path d="m8 9-3 3 3 3m8-6 3 3-3 3m-2-9-4 12" />,
    shield: <path d="M12 3 5 6v5c0 4.6 2.8 8.1 7 10 4.2-1.9 7-5.4 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
    sliders: <path d="M4 7h10m4 0h2M4 17h2m4 0h10M14 5v4M6 15v4" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Field({
  label,
  value,
  warning = false,
}: {
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        {label}
      </span>
      <input
        className={`w-full rounded-lg border bg-[#0c1117] px-3 py-2.5 text-xs text-slate-200 outline-none transition focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/10 ${
          warning ? "border-amber-500/35" : "border-white/[0.07]"
        }`}
        defaultValue={value}
      />
    </label>
  );
}

function SectionCard({
  title,
  summary,
  status,
  children,
  defaultOpen = false,
}: {
  title: string;
  summary: string;
  status: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group overflow-hidden rounded-xl border border-white/[0.07] bg-[#11171e] transition hover:border-white/[0.11]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400/60">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-[#171f28] text-slate-400">
          <Icon name="sliders" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-slate-100">{title}</span>
          <span className="mt-0.5 block truncate text-xs text-slate-500">{summary}</span>
        </span>
        <span className="hidden rounded-full border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[10px] font-medium text-slate-400 sm:block">
          {status}
        </span>
        <Icon
          name="chevron"
          className="h-4 w-4 text-slate-600 transition-transform duration-200 group-open:rotate-90"
        />
      </summary>
      <div className="border-t border-white/[0.06] px-4 py-4">{children}</div>
    </details>
  );
}

function RuleRow({
  signal,
  operator,
  value,
  accent = false,
}: {
  signal: string;
  operator: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="relative grid gap-2 rounded-lg border border-white/[0.07] bg-[#0c1117] p-2.5 sm:grid-cols-[1fr_0.9fr_0.7fr]">
      <select
        aria-label="Rule signal"
        className="min-w-0 rounded-md border border-white/[0.06] bg-[#141b23] px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500/50"
        defaultValue={signal}
      >
        <option>{signal}</option>
        <option>Historical volatility</option>
        <option>Earnings sentiment</option>
      </select>
      <select
        aria-label="Rule operator"
        className="min-w-0 rounded-md border border-white/[0.06] bg-[#141b23] px-2.5 py-2 text-xs text-slate-300 outline-none focus:border-cyan-500/50"
        defaultValue={operator}
      >
        <option>{operator}</option>
        <option>is above</option>
        <option>is below</option>
        <option>is not</option>
      </select>
      <input
        aria-label="Rule value"
        className={`min-w-0 rounded-md border bg-[#141b23] px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500/50 ${
          accent ? "border-cyan-500/25" : "border-white/[0.06]"
        }`}
        defaultValue={value}
      />
    </div>
  );
}

function SignalCard({ signal }: { signal: (typeof signals)[number] }) {
  const tone =
    signal.tone === "amber"
      ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
      : signal.tone === "emerald"
        ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
        : "border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-300";

  return (
    <article className="group rounded-xl border border-white/[0.07] bg-[#0c1117] p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.13]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-medium text-slate-100">{signal.name}</h4>
          <p className="mt-1 text-[11px] text-slate-500">{signal.description}</p>
        </div>
        <span className={`rounded-md border px-2 py-1 text-[9px] font-semibold uppercase tracking-wider ${tone}`}>
          {signal.type}
        </span>
      </div>
      <div className="mt-3 border-t border-white/[0.05] pt-2.5 font-mono text-[10px] text-slate-500">
        {signal.parameters}
      </div>
    </article>
  );
}

function ValidationItem({
  kind,
  title,
  detail,
}: {
  kind: "warning" | "assumption" | "error";
  title: string;
  detail: string;
}) {
  const warning = kind !== "error";
  return (
    <li className="flex gap-3 rounded-lg border border-white/[0.06] bg-[#0c1117] p-3">
      <span
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md ${
          warning ? "bg-amber-400/10 text-amber-300" : "bg-red-400/10 text-red-300"
        }`}
      >
        <Icon name={warning ? "warning" : "error"} className="h-3.5 w-3.5" />
      </span>
      <span>
        <span className="block text-xs font-medium text-slate-200">{title}</span>
        <span className="mt-1 block text-[11px] leading-4 text-slate-500">{detail}</span>
      </span>
    </li>
  );
}

function BlueprintPreview() {
  return (
    <aside className="xl:sticky xl:top-5 xl:self-start">
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10161d] shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3.5">
          <div className="flex items-center gap-2">
            <Icon name="code" className="h-4 w-4 text-cyan-300" />
            <h2 className="text-xs font-semibold text-slate-200">Blueprint preview</h2>
          </div>
          <span className="rounded-md bg-cyan-400/10 px-2 py-1 font-mono text-[9px] text-cyan-300">
            v0.1 draft
          </span>
        </div>
        <div className="max-h-[calc(100vh-8rem)] overflow-y-auto p-4 text-[11px] leading-5">
          <PreviewGroup label="STRATEGY" value="Post-Earnings Oversold Recovery" />
          <PreviewGroup label="UNIVERSE">
            <PreviewLine keyName="asset_class" value="US equities" />
            <PreviewLine keyName="segment" value="large-cap technology" />
            <PreviewLine keyName="selection" value="top 30 by market cap" />
          </PreviewGroup>
          <PreviewGroup label="SIGNALS">
            <PreviewList items={["rsi_14", "momentum_20d", "earnings_sentiment", "market_regime"]} />
          </PreviewGroup>
          <PreviewGroup label="ENTRY · ALL">
            <PreviewList
              items={[
                "rsi_14 < 30",
                "momentum_20d > 0",
                "earnings_sentiment > 0.65",
                "market_regime != high_volatility",
              ]}
            />
          </PreviewGroup>
          <PreviewGroup label="PORTFOLIO">
            <PreviewLine keyName="construction" value="equal_weight" />
            <PreviewLine keyName="max_positions" value="8" />
            <PreviewLine keyName="max_weight" value="15%" warning />
          </PreviewGroup>
          <PreviewGroup label="EXECUTION">
            <PreviewLine keyName="fill" value="next_session_open" />
            <PreviewLine keyName="transaction_cost" value="0 bps" warning />
          </PreviewGroup>
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-cyan-400/15 bg-cyan-400/[0.04] p-3 text-cyan-200/70">
            <Icon name="shield" className="h-4 w-4 shrink-0" />
            <p className="leading-4">Declarative preview. No generated code will be executed.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function PreviewGroup({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mb-4 border-l border-white/[0.08] pl-3">
      <h3 className="mb-1.5 font-mono text-[9px] font-semibold tracking-[0.16em] text-cyan-400/70">
        {label}
      </h3>
      {value && <p className="text-slate-300">{value}</p>}
      {children}
    </section>
  );
}

function PreviewLine({
  keyName,
  value,
  warning = false,
}: {
  keyName: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <p className="flex gap-2 font-mono">
      <span className="text-slate-600">{keyName}:</span>
      <span className={warning ? "text-amber-300" : "text-slate-300"}>{value}</span>
    </p>
  );
}

function PreviewList({ items }: { items: string[] }) {
  return (
    <ul className="font-mono text-slate-300">
      {items.map((item) => (
        <li key={item}>
          <span className="mr-2 text-cyan-500/50">—</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function StrategyLab() {
  const [idea, setIdea] = useState(defaultIdea);
  const [built, setBuilt] = useState(true);
  const [building, setBuilding] = useState(false);

  function buildBlueprint() {
    setBuilding(true);
    setBuilt(false);
    window.setTimeout(() => {
      setBuilding(false);
      setBuilt(true);
      document.getElementById("blueprint-workspace")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 650);
  }

  return (
    <main className="min-h-screen bg-[#090d12] text-slate-200">
      <header className="border-b border-white/[0.06] bg-[#0b1016]">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
              <Icon name="spark" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-white">AlphaForgeGPT</p>
              <p className="text-[9px] uppercase tracking-[0.18em] text-slate-600">Strategy Lab</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-[10px] text-slate-500 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Draft saved locally
            </span>
            <button className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[11px] font-medium text-slate-300 transition hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-cyan-400">
              Save blueprint
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-white/[0.05] bg-[#0d1218]">
        <nav
          aria-label="Strategy development progress"
          className="mx-auto flex max-w-[1600px] items-center overflow-x-auto px-4 py-3 sm:px-6"
        >
          {stages.map((stage, index) => {
            const active = index < 3;
            return (
              <div key={stage} className="flex shrink-0 items-center">
                <span
                  className={`flex items-center gap-2 text-[10px] font-medium ${
                    active ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full border text-[9px] ${
                      index < 2
                        ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                        : index === 2
                          ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                          : "border-white/[0.07] bg-white/[0.02]"
                    }`}
                  >
                    {index < 2 ? <Icon name="check" className="h-3 w-3" /> : index + 1}
                  </span>
                  {stage}
                </span>
                {index < stages.length - 1 && (
                  <span className={`mx-3 h-px w-6 sm:w-10 ${index < 2 ? "bg-cyan-500/30" : "bg-white/[0.07]"}`} />
                )}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:py-7">
        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11171e] shadow-2xl shadow-black/20">
          <div className="grid lg:grid-cols-[1fr_250px]">
            <div className="p-5 sm:p-6">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-400">
                    01 · Trading idea
                  </p>
                  <h1 className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    What market behavior do you want to test?
                  </h1>
                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    Describe the hypothesis, not the implementation. Every assumption remains reviewable.
                  </p>
                </div>
                <Icon name="spark" className="hidden h-7 w-7 text-cyan-400/40 sm:block" />
              </div>
              <label htmlFor="strategy-idea" className="sr-only">
                Trading hypothesis
              </label>
              <textarea
                id="strategy-idea"
                value={idea}
                onChange={(event) => setIdea(event.target.value)}
                rows={4}
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#0a0f14] px-4 py-3.5 text-sm leading-6 text-slate-200 outline-none transition placeholder:text-slate-700 focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-500/[0.05]"
                placeholder="Describe a trading hypothesis..."
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="py-1.5 text-[10px] font-medium text-slate-600">Try an example</span>
                {promptSuggestions.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setIdea(prompt)}
                    className="rounded-full border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[10px] text-slate-400 transition hover:border-cyan-400/20 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-white/[0.06] bg-[#0d1319] p-5 lg:border-l lg:border-t-0">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <label>
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Asset universe
                  </span>
                  <select className="w-full rounded-lg border border-white/[0.08] bg-[#151c24] px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-cyan-400/40">
                    <option>US large-cap equities</option>
                    <option>US all-cap equities</option>
                    <option>Developed-market equities</option>
                  </select>
                </label>
                <label>
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Research horizon
                  </span>
                  <select className="w-full rounded-lg border border-white/[0.08] bg-[#151c24] px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-cyan-400/40">
                    <option>Medium term · weeks</option>
                    <option>Short term · days</option>
                    <option>Long term · months</option>
                  </select>
                </label>
              </div>
              <button
                onClick={buildBlueprint}
                disabled={building || !idea.trim()}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-300 px-4 py-3 text-xs font-semibold text-[#062027] shadow-lg shadow-cyan-500/5 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <Icon name={building ? "sliders" : "cube"} />
                {building ? "Structuring hypothesis…" : "Build Strategy Blueprint"}
              </button>
              <p className="mt-2 text-center text-[9px] text-slate-600">Mock generation · no external calls</p>
            </div>
          </div>
        </section>

        {built && (
          <div
            id="blueprint-workspace"
            className="mt-6 grid scroll-mt-5 gap-5 animate-[fadeIn_.35s_ease-out] xl:grid-cols-[minmax(0,1fr)_320px]"
          >
            <div className="min-w-0 space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 px-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-400">
                    02 · Strategy Blueprint
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-white">
                    Post-Earnings Oversold Recovery
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500">
                  <span className="rounded-full border border-white/[0.07] px-2.5 py-1">7 modules</span>
                  <span className="rounded-full border border-amber-400/20 bg-amber-400/[0.05] px-2.5 py-1 text-amber-300">
                    3 confirmations
                  </span>
                </div>
              </div>

              <div className="grid gap-3">
                <SectionCard
                  title={blueprintSections[0].title}
                  summary={blueprintSections[0].summary}
                  status={blueprintSections[0].status}
                >
                  {blueprintSections[0].content}
                </SectionCard>

                <SectionCard title="Signals" summary="5 point-in-time features" status="5 signals" defaultOpen>
                  <div className="grid gap-2.5 md:grid-cols-2 2xl:grid-cols-3">
                    {signals.map((signal) => (
                      <SignalCard key={signal.name} signal={signal} />
                    ))}
                    <button className="flex min-h-28 items-center justify-center gap-2 rounded-xl border border-dashed border-white/[0.09] text-xs text-slate-600 transition hover:border-cyan-400/25 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400">
                      <Icon name="plus" />
                      Add signal
                    </button>
                  </div>
                </SectionCard>

                <SectionCard title="Entry Rules" summary="4 conditions · nested Boolean logic" status="Valid" defaultOpen>
                  <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.025] p-3">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-1 font-mono text-[10px] font-semibold text-cyan-300">
                        ALL
                      </span>
                      <span className="text-[10px] text-slate-600">Every condition must pass</span>
                    </div>
                    <div className="ml-2 space-y-2 border-l border-cyan-400/15 pl-3">
                      <RuleRow signal="RSI 14" operator="is below" value="30" accent />
                      <RuleRow signal="20-day momentum" operator="is above" value="0" />
                      <RuleRow signal="Market regime" operator="is not" value="High volatility" />
                      <div className="rounded-lg border border-amber-400/15 bg-amber-400/[0.025] p-2.5">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="rounded-md border border-amber-400/20 bg-amber-400/10 px-2 py-1 font-mono text-[9px] font-semibold text-amber-300">
                            ANY
                          </span>
                          <span className="text-[10px] text-slate-600">One event confirmation</span>
                        </div>
                        <RuleRow signal="Earnings sentiment" operator="is above" value="+0.65" />
                      </div>
                    </div>
                    <button className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-cyan-400/70 transition hover:text-cyan-300">
                      <Icon name="plus" className="h-3.5 w-3.5" />
                      Add condition group
                    </button>
                  </div>
                </SectionCard>

                {blueprintSections.slice(1).map((section) => (
                  <SectionCard
                    key={section.title}
                    title={section.title}
                    summary={section.summary}
                    status={section.status}
                  >
                    {section.content}
                  </SectionCard>
                ))}
              </div>

              <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11171e]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-400/10 text-amber-300">
                      <Icon name="shield" />
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-slate-100">Blueprint validation</h2>
                      <p className="text-[10px] text-slate-500">Structural checks and research assumptions</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-2.5 py-1 text-[10px] font-medium text-amber-300">
                    <Icon name="warning" className="h-3 w-3" />
                    Valid with warnings
                  </span>
                </div>
                <div className="grid gap-4 p-4 lg:grid-cols-[180px_1fr]">
                  <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
                    <div className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.04] p-3">
                      <p className="text-xl font-semibold text-emerald-300">0</p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-600">Errors</p>
                    </div>
                    <div className="rounded-lg border border-amber-400/15 bg-amber-400/[0.04] p-3">
                      <p className="text-xl font-semibold text-amber-300">3</p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-600">Warnings</p>
                    </div>
                    <div className="rounded-lg border border-amber-400/15 bg-amber-400/[0.04] p-3">
                      <p className="text-xl font-semibold text-amber-300">2</p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-600">Assumptions</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    <ValidationItem
                      kind="warning"
                      title="Transaction costs are set to zero"
                      detail="Add commissions, spread, and slippage before compilation."
                    />
                    <ValidationItem
                      kind="warning"
                      title="No minimum-liquidity requirement"
                      detail="Confirm a minimum average daily dollar volume for universe eligibility."
                    />
                    <ValidationItem
                      kind="assumption"
                      title="Maximum position weight is high"
                      detail="15% may create concentrated exposure when fewer than eight assets qualify."
                    />
                  </ul>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-[#0d1319] px-4 py-3">
                  <p className="text-[10px] text-slate-600">Compilation remains locked until required assumptions are confirmed.</p>
                  <button className="rounded-lg border border-amber-400/25 bg-amber-400/[0.07] px-3 py-2 text-[10px] font-semibold text-amber-200 transition hover:bg-amber-400/[0.12] focus-visible:outline-2 focus-visible:outline-amber-400">
                    Review assumptions
                  </button>
                </div>
              </section>
            </div>

            <BlueprintPreview />
          </div>
        )}
      </div>
    </main>
  );
}
