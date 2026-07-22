# Research Questions

AlphaForgeGPT should be evaluated as a quantitative research system, not merely as a text-generation product.

## Strategy planning and validation

- How accurately can an LLM convert ambiguous trading ideas into executable strategy rules?
- Does a multi-agent workflow outperform a single strategy-planning agent in specification quality, consistency, and cost?
- Which clarification questions most effectively surface missing assumptions without overwhelming the user?
- How should generated strategies be validated before execution?
- How often does the structured specification preserve the economic meaning of the user's original hypothesis?

## Signals and market behavior

- Can custom financial sentiment improve traditional technical signals after realistic costs and multiple-testing controls?
- How stable are generated strategies across market regimes, universes, asset classes, and parameter choices?
- How can the system distinguish genuine alpha from known factor exposure or unintended portfolio concentration?
- Which combinations of technical, fundamental, sentiment, and regime signals remain robust out of sample?

## Backtesting and verification

- How can look-ahead bias, survivorship bias, universe leakage, and other data leakage be automatically detected?
- How should transaction costs, spread, slippage, liquidity, borrow constraints, and delayed execution affect generated strategies?
- Which purging, embargo, walk-forward, and multiple-testing controls are appropriate for each experiment design?
- Which robustness checks best predict whether apparent performance will decay out of sample?

## Explainability and reproducibility

- Which explanation methods best help users understand strategy behavior, exposures, drawdowns, and failure cases?
- How reproducible are AI-generated experiments across model runs, code revisions, and environments?
- What provenance is required to reconstruct every strategy decision, transformation, and reported metric?
- How should uncertainty and negative evidence be presented so users do not over-trust headline performance?
