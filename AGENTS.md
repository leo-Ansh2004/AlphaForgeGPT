# AlphaForgeGPT Repository Instructions

## Project purpose

AlphaForgeGPT is an agentic quantitative strategy research platform. It will clarify natural-language trading ideas, convert them into explicit strategy specifications, construct technical, fundamental, financial-sentiment, and market-regime signals, and evaluate them through realistic, leakage-aware, reproducible backtests. The platform must make transaction costs, portfolio construction, risk analysis, robustness checks, and strategy behavior visible in explainable research reports.

Research literature may inform internal development and methodology, but research-paper ingestion, browsing, and analysis are not primary product requirements.

## Planned architecture

- `apps/web`: Next.js TypeScript interface for strategy planning, experiment configuration, backtest review, risk analysis, and explainable reports.
- `apps/api`: FastAPI service for domain workflows, validation, persistence, and strategy experiment orchestration.
- Strategy planning: clarify natural-language intent and produce reviewable assumptions before creating a specification.
- Strategy specifications: use a constrained, validated DSL for universes, signals, entries, exits, sizing, costs, portfolio construction, and rebalancing.
- Signal and market analysis: isolate technical, fundamental, financial-sentiment, and market-regime signals behind typed, point-in-time interfaces.
- Backtesting and verification: keep execution deterministic, model transaction costs, and test risk, robustness, leakage, and overfitting.
- PostgreSQL: durable metadata, strategy specifications, experiment inputs, and results.
- Redis: short-lived caching and future background-work coordination.
- Reporting: connect every explainable claim to strategy rules, assumptions, inputs, diagnostics, and results.
- Future planning, signal, data, compilation, backtesting, risk, and reporting modules must be isolated behind typed interfaces. Do not implement them until requested.

Keep domain logic independent of HTTP and UI frameworks. Prefer explicit data contracts and one-way dependencies: presentation -> application -> domain -> infrastructure interfaces.

## Coding standards

- Prefer small, cohesive modules with descriptive names and typed public interfaces.
- Optimize for readability, reproducibility, and reviewability over cleverness.
- Keep configuration outside business logic and use environment variables for deploy-specific values.
- Validate data at system boundaries and handle failures explicitly.
- Document non-obvious assumptions and decisions; remove dead code instead of preserving speculative abstractions.
- Do not modify unrelated files or reformat code outside the requested scope.
- Never use `eval()` or `exec()` to interpret or run strategy definitions, formulas, user input, or generated content.
- Never place secrets, credentials, tokens, private keys, or production connection strings in source code.

## Frontend standards

- Use Next.js App Router, TypeScript strict mode, Tailwind CSS, and ESLint.
- Prefer Server Components; add Client Components only when browser state or interactivity requires them.
- Build accessible semantic interfaces with keyboard support, visible focus states, sufficient contrast, and meaningful labels.
- Keep components focused and reusable without prematurely creating a design-system abstraction.
- Represent loading, empty, error, and stale-data states explicitly when data flows are added.
- Do not expose secrets or privileged backend operations in browser code.

## Backend standards

- Target Python 3.12 and use type annotations throughout application code.
- Use FastAPI for HTTP, Pydantic models for boundary validation, and pytest for tests.
- Keep route definitions separate from application creation and configuration.
- Use dependency injection at integration boundaries; avoid mutable global application state.
- Return stable, documented response schemas and intentional HTTP status codes.
- Keep database, provider, and transport concerns out of domain logic.

## Testing requirements

- Add or update tests for every behavior change and regression fix.
- Backend routes require success and relevant failure-path tests.
- Quantitative code requires deterministic fixtures, numerical tolerance rules, and tests covering missing, delayed, revised, and malformed data.
- Tests must not depend on live third-party services, uncontrolled wall-clock time, or nondeterministic randomness.
- Run the relevant lint, type, unit, and integration checks before handing work off; report commands and failures.

## Security requirements

- Treat research documents, market data, strategy definitions, and generated output as untrusted input.
- Use strict schema validation, bounded inputs, safe parsers, and parameterized database queries.
- Apply least privilege to services and credentials. Never log secrets or sensitive payloads.
- Keep secrets in environment variables or an approved secret manager; keep only safe placeholders in `.env.example`.
- Pin and review dependencies deliberately. Do not add a package when the standard library or an existing dependency is sufficient.
- Do not execute generated code, shell commands, serialized objects, or strategy text.

## Quantitative-finance safety rules

- Research output is experimental evidence, not financial advice or a promise of performance.
- Preserve provenance for sources, datasets, transformations, assumptions, prompts, code versions, and experiment parameters.
- Prevent look-ahead bias, target leakage, survivorship bias, universe leakage, and accidental use of revised data.
- Enforce point-in-time semantics and publication/availability timestamps; event time alone is insufficient.
- Separate training, validation, and test periods. Use walk-forward or purged/embargoed validation where observations overlap.
- Include realistic fees, spread, slippage, latency, liquidity, capacity, borrow availability, and corporate actions where applicable.
- Report uncertainty, multiple-testing risk, sensitivity, turnover, exposures, drawdowns, and failure cases alongside headline performance.
- Make experiments deterministic when possible, record random seeds, and never overwrite prior results silently.
- Strategy specifications must use a constrained, validated, declarative schema. Never use `eval()` or `exec()` for strategies.
- Require human review before any future connection to brokerage, order-management, or live-trading systems.
