# AlphaForgeGPT Product Specification

## Product intent

AlphaForgeGPT is an agentic quantitative research and experimentation platform that turns natural-language trading ideas into structured strategies, realistic backtests, risk analysis, and explainable research reports. It helps users make assumptions explicit, test them reproducibly, and understand why a strategy behaves as it does.

Research literature may inform internal development and methodology, but paper ingestion and analysis are not a central user workflow.

## Main users

- Quantitative finance students learning rigorous strategy research.
- Independent researchers testing market hypotheses.
- Analysts translating ideas into reproducible experiments.
- Developers building and inspecting quantitative strategies.
- Technically capable traders who need structured research rather than opaque recommendations.

## Main user journey

1. Create a project.
2. Enter a trading hypothesis.
3. Review AI-generated strategy assumptions.
4. Edit the universe, signals, entries, exits, sizing, costs, and rebalance rules.
5. Run a backtest.
6. Inspect performance and risk.
7. Review robustness and leakage warnings.
8. Generate a research report.
9. Refine and rerun the experiment.

## Main product modules

- **Strategy Workspace:** organizes a hypothesis, assumptions, specifications, and experiment history.
- **AI Strategy Planner:** clarifies ambiguous ideas and proposes explicit, reviewable strategy rules.
- **Signal Laboratory:** develops and compares technical, fundamental, sentiment, and market-regime signals.
- **Strategy Builder:** edits the validated strategy specification, including universe, rules, sizing, costs, and rebalancing.
- **Backtesting Engine:** runs deterministic historical simulations with point-in-time inputs and realistic execution assumptions.
- **Risk and Verification Engine:** evaluates exposures, drawdowns, costs, sensitivity, robustness, leakage, and overfitting risk.
- **Experiment Dashboard:** presents performance, risk, trades, assumptions, and diagnostic results.
- **AI Research Report:** explains the hypothesis, strategy logic, evidence, results, limitations, and failure cases.
- **Experiment History:** preserves versioned inputs and results so prior runs remain reproducible and comparable.

## Product principles

- Structured specifications before execution.
- Reproducibility before performance claims.
- Realistic costs and portfolio constraints.
- Human review at consequential transitions.
- Risk, uncertainty, leakage warnings, and limitations remain visible.
- Experiments and their inputs are versioned rather than silently overwritten.

## Product boundary

AlphaForgeGPT is a research and experimentation platform. It is not a broker, investment adviser, portfolio manager, or live-trading recommendation service. Its output is experimental analysis, not financial advice or a promise of performance.

## Foundation scope

The current milestone provides only a minimal web entry point, a health-checked API, local service definitions, and architectural documentation. The product modules described above are planned and are not yet implemented.

## Out of scope for this milestone

Authentication, accounts, agents, LLM calls, market-data integration, sentiment models, strategy generation, backtesting, live trading, and deployment.
