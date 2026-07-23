# Signal Registry

## Contract

The Strategy Intelligence Core uses an immutable, deterministic allow-list for technical signals. A registry entry defines its canonical serialized name, category, required and optional parameters, allowed ranges, numeric output type, and explanation. Names and parameters are case-sensitive. Unknown signals and unknown parameters are rejected.

Integer periods have an inclusive minimum of 2 and, unless stated otherwise, an inclusive maximum of 500. String benchmark identifiers must not be empty.

## Initial technical signals

| Canonical name | Required parameters | Optional parameters | Output | Explanation |
| --- | --- | --- | --- | --- |
| `sma` | `period`: integer 2–500 | — | numeric | Simple moving average of price |
| `ema` | `period`: integer 2–500 | — | numeric | Exponentially weighted moving average of price |
| `rsi` | `period`: integer 2–100 | — | numeric | Relative Strength Index oscillator |
| `macd` | `fast_period`, `slow_period`: integer 2–500 | `signal_period`: integer 2–100 | numeric | Difference between fast and slow exponential averages; fast must be below slow |
| `atr` | `period`: integer 2–500 | — | numeric | Average True Range volatility measure |
| `bollinger_bands` | `period`: integer 2–500 | `standard_deviations`: float 0.1–10 | numeric | Price bands around a moving average |
| `momentum` | `period`: integer 2–500 | — | numeric | Absolute price change over a lookback |
| `rate_of_change` | `period`: integer 2–500 | — | numeric | Percentage price change over a lookback |
| `historical_volatility` | `period`: integer 2–500 | `annualization_factor`: integer 1–366 | numeric | Realized return volatility over a lookback |
| `volume_sma` | `period`: integer 2–500 | — | numeric | Simple moving average of trading volume |
| `on_balance_volume` | — | — | numeric | Cumulative signed volume measure |
| `z_score` | `period`: integer 2–500 | — | numeric | Standardized price distance from its rolling mean |
| `price_to_sma_distance` | `period`: integer 2–500 | — | numeric | Percentage distance between price and its simple moving average |
| `beta` | `period`: integer 2–500; `benchmark`: string | — | numeric | Rolling sensitivity to benchmark returns |
| `relative_strength` | `period`: integer 2–500; `benchmark`: string | — | numeric | Relative return versus a benchmark |

## Extension rules

Adding a signal requires a new immutable registry entry, documentation, valid and invalid parameter tests, and an explicit definition of point-in-time input semantics before calculation is implemented. Registration does not implement an indicator calculation and must never accept executable formulas or generated code.
