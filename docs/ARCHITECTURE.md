# AlphaForgeGPT Architecture

## Planned product pipeline

```text
Natural-language idea
        |
        v
Strategy planner
        |
        v
Structured strategy specification
        |
        v
Signal and data pipeline
        |
        v
Strategy compiler
        |
        v
Backtesting engine
        |
        v
Risk and verification
        |
        v
Report generator
        |
        v
Frontend dashboard
```

This pipeline describes the intended architecture, not the currently implemented foundation.

## Current foundation

- `apps/web`: minimal Next.js App Router frontend.
- `apps/api`: minimal FastAPI service with a health endpoint.
- PostgreSQL and Redis: local service definitions that are not yet consumed by the applications.

## Planned components

- **Next.js frontend:** strategy workspace, experiment configuration, diagnostics, and report presentation.
- **FastAPI backend:** validated HTTP contracts and orchestration entry points.
- **Strategy orchestration layer:** coordinates clarification, planning, validation, execution, verification, and reporting.
- **Market-data adapters:** provide versioned, point-in-time market and reference data behind stable interfaces.
- **Signal registry:** defines typed technical, fundamental, sentiment, and market-regime signals with lineage and availability rules.
- **Sentiment analysis service:** produces timestamped financial-sentiment features from approved inputs.
- **Strategy DSL:** declaratively represents universes, signals, entries, exits, sizing, costs, portfolio construction, and rebalancing.
- **Deterministic strategy compiler:** validates the DSL and converts allow-listed operators into an execution plan without generated-code execution, `eval()`, or `exec()`.
- **Vectorized backtesting engine:** evaluates strategy rules over historical data using reproducible execution and accounting semantics.
- **Risk and robustness analysis:** measures exposures, drawdowns, costs, sensitivity, stability, leakage, and overfitting risk.
- **PostgreSQL experiment storage:** persists specifications, dataset identities, parameters, code revisions, diagnostics, and results.
- **Redis job state and caching:** tracks short-lived orchestration state and caches safe, reproducible intermediate results.
- **Report generator:** assembles explainable reports from strategy rules, assumptions, diagnostics, and experiment results.

## Architectural boundaries

Domain models must not depend on FastAPI, Next.js, databases, model providers, or a specific backtest engine. Planning, data access, signal construction, compilation, execution, verification, and reporting should communicate through typed, versioned contracts.

Generated strategy text is untrusted. Only a validated declarative specification may reach the deterministic compiler, and only allow-listed operations may execute.

## Reproducibility and quantitative safety

Every experiment must be reconstructable from immutable identifiers for its strategy specification, dataset snapshot, transformations, parameters, costs, code revision, environment, and random seed. Point-in-time availability must be modeled separately from event dates. Verification must test look-ahead bias, target leakage, survivorship bias, universe leakage, multiple testing, regime sensitivity, transaction costs, liquidity, and capacity before results are presented as credible research.
