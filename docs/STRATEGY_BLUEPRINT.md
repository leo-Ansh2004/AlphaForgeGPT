# Strategy Blueprint

## Contract

A **Strategy Blueprint** is the strict, reviewable, versioned representation of a trading strategy. Version `1.x.x` supports equities only and contains eight required sections:

1. `metadata`
2. `trading_universe`
3. `signal_definitions`
4. `entry_rules`
5. `exit_rules`
6. `portfolio_rules`
7. `risk_rules`
8. `execution_rules`

Unknown fields are rejected and model attributes are frozen after parsing. Blueprint version values use semantic-version form and currently require major version `1`.

## Sections

### Metadata

Metadata records a name, description, research hypothesis, optional unique tags, and `blueprint_version`. These fields describe research intent; they do not claim expected performance.

### Trading universe

The initial asset class is `equities`. A universe records a region, position mode (`long_only` or `long_short`), and may use explicit symbols, an index identifier, and/or a sector filter. Explicit symbols and an index-based universe are mutually exclusive. Optional minimum price and minimum average daily volume fields express liquidity constraints.

### Signal definitions

Every signal has a unique stable `signal_id`, a registered `canonical_name`, category `technical`, and a parameter object. Registry validation rejects missing, unknown, incorrectly typed, or out-of-range parameters.

### Conditions

Every condition carries a `condition_type` discriminator:

- `signal_value` compares one signal with a numeric value;
- `signal_comparison` compares two signals;
- `holding_period` compares elapsed holding bars with an integer;
- `group` combines one or more child conditions with `all` or `any` and may nest recursively.

Comparison operators are `greater_than`, `greater_than_or_equal`, `less_than`, `less_than_or_equal`, `equal`, `not_equal`, `crosses_above`, and `crosses_below`. Holding-period conditions cannot use crossing operators. Entry and exit groups must each contain at least one condition.

### Portfolio and risk rules

Portfolio weighting supports `equal`, `inverse_volatility`, and `signal`. Position weights and cash buffers are bounded from 0% through 100%. Gross exposure is bounded from 0 through 500%; net exposure is bounded from -500% through 500%, and absolute net exposure cannot exceed gross exposure.

Risk controls are optional and include stop loss, take profit, maximum holding period, maximum portfolio drawdown, and per-position risk limit.

### Execution rules

Execution assumptions record bar frequency, rebalance frequency, signal delay in bars, commission and slippage in basis points, and minimum trade value. Costs and trade values cannot be negative. Signal delay defaults to one bar; zero is permitted only so the validator can flag it explicitly as a look-ahead-risk warning.

## Structured validation report

`validate_blueprint` returns a `BlueprintValidationReport` with `is_valid`, `errors`, and `warnings`. Each issue has a stable code, message, field path, and severity.

Current errors cover undefined signal references and incompatible negative net exposure in long-only mode. Current warnings cover zero signal delay, zero transaction costs, excessive position concentration, very small explicit universes, absent liquidity constraints, unusually short indicator periods, and excessive gross exposure.

Any error rejects the Blueprint from downstream use. Warnings describe executable but risky assumptions that require review.

## Minimal shape

```json
{
  "metadata": {
    "name": "Example",
    "description": "Example Blueprint.",
    "research_hypothesis": "A testable market hypothesis.",
    "blueprint_version": "1.0.0"
  },
  "trading_universe": {
    "asset_class": "equities",
    "region": "north_america",
    "index_based_universe": "S&P 500",
    "position_mode": "long_only"
  },
  "signal_definitions": [
    {"signal_id": "sma_20", "canonical_name": "sma", "parameters": {"period": 20}}
  ],
  "entry_rules": {
    "condition_type": "group",
    "operator": "all",
    "conditions": [{"condition_type": "signal_value", "signal_id": "sma_20", "operator": "greater_than", "value": 0.0}]
  },
  "exit_rules": {
    "condition_type": "group",
    "operator": "any",
    "conditions": [{"condition_type": "holding_period", "operator": "greater_than_or_equal", "bars": 20}]
  },
  "portfolio_rules": {
    "weighting_method": "equal",
    "maximum_positions": 10,
    "maximum_position_weight": 0.1
  },
  "risk_rules": {},
  "execution_rules": {"bar_frequency": "daily", "rebalance_frequency": "monthly"}
}
```
