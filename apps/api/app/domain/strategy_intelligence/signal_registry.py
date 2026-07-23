"""Deterministic allow-list and parameter contracts for technical signals."""

from dataclasses import dataclass
from types import MappingProxyType
from typing import Mapping

from app.domain.strategy_intelligence.enums import SignalCategory, SignalOutputType

SignalParameterValue = int | float | str


@dataclass(frozen=True)
class SignalParameterRule:
    value_type: type[int] | type[float] | type[str]
    minimum: int | float | None = None
    maximum: int | float | None = None


@dataclass(frozen=True)
class SignalRegistryEntry:
    canonical_name: str
    category: SignalCategory
    required_parameters: Mapping[str, SignalParameterRule]
    optional_parameters: Mapping[str, SignalParameterRule]
    output_type: SignalOutputType
    explanation: str


def _period(maximum: int = 500) -> SignalParameterRule:
    return SignalParameterRule(int, minimum=2, maximum=maximum)


def _entry(
    name: str,
    explanation: str,
    *,
    required: Mapping[str, SignalParameterRule] | None = None,
    optional: Mapping[str, SignalParameterRule] | None = None,
) -> SignalRegistryEntry:
    return SignalRegistryEntry(
        canonical_name=name,
        category=SignalCategory.TECHNICAL,
        required_parameters=MappingProxyType(dict(required or {})),
        optional_parameters=MappingProxyType(dict(optional or {})),
        output_type=SignalOutputType.NUMERIC,
        explanation=explanation,
    )


SIGNAL_REGISTRY: Mapping[str, SignalRegistryEntry] = MappingProxyType(
    {
        "sma": _entry("sma", "Simple moving average of price.", required={"period": _period()}),
        "ema": _entry(
            "ema",
            "Exponentially weighted moving average of price.",
            required={"period": _period()},
        ),
        "rsi": _entry(
            "rsi",
            "Relative Strength Index oscillator.",
            required={"period": _period(100)},
        ),
        "macd": _entry(
            "macd",
            "Difference between fast and slow exponential averages.",
            required={"fast_period": _period(), "slow_period": _period()},
            optional={"signal_period": _period(100)},
        ),
        "atr": _entry(
            "atr",
            "Average True Range volatility measure.",
            required={"period": _period()},
        ),
        "bollinger_bands": _entry(
            "bollinger_bands",
            "Price bands around a moving average.",
            required={"period": _period()},
            optional={"standard_deviations": SignalParameterRule(float, 0.1, 10.0)},
        ),
        "momentum": _entry(
            "momentum",
            "Absolute price change over a lookback.",
            required={"period": _period()},
        ),
        "rate_of_change": _entry(
            "rate_of_change",
            "Percentage price change over a lookback.",
            required={"period": _period()},
        ),
        "historical_volatility": _entry(
            "historical_volatility",
            "Realized return volatility over a lookback.",
            required={"period": _period()},
            optional={"annualization_factor": SignalParameterRule(int, 1, 366)},
        ),
        "volume_sma": _entry(
            "volume_sma",
            "Simple moving average of trading volume.",
            required={"period": _period()},
        ),
        "on_balance_volume": _entry("on_balance_volume", "Cumulative signed volume measure."),
        "z_score": _entry(
            "z_score",
            "Standardized price distance from its rolling mean.",
            required={"period": _period()},
        ),
        "price_to_sma_distance": _entry(
            "price_to_sma_distance",
            "Percentage distance between price and its simple moving average.",
            required={"period": _period()},
        ),
        "beta": _entry(
            "beta",
            "Rolling sensitivity to a benchmark return series.",
            required={"period": _period(), "benchmark": SignalParameterRule(str)},
        ),
        "relative_strength": _entry(
            "relative_strength",
            "Relative return versus a benchmark over a lookback.",
            required={"period": _period(), "benchmark": SignalParameterRule(str)},
        ),
    }
)


def get_signal_entry(canonical_name: str) -> SignalRegistryEntry | None:
    return SIGNAL_REGISTRY.get(canonical_name)


def validate_signal_parameters(
    entry: SignalRegistryEntry, parameters: Mapping[str, SignalParameterValue]
) -> list[str]:
    """Return deterministic parameter errors for a registry entry."""
    errors: list[str] = []
    required = set(entry.required_parameters)
    allowed = required | set(entry.optional_parameters)

    missing = sorted(required - set(parameters))
    unknown = sorted(set(parameters) - allowed)
    if missing:
        errors.append(f"missing required parameters: {', '.join(missing)}")
    if unknown:
        errors.append(f"unknown parameters: {', '.join(unknown)}")

    rules = {**entry.required_parameters, **entry.optional_parameters}
    for name in sorted(set(parameters) & allowed):
        value = parameters[name]
        rule = rules[name]
        if isinstance(value, bool) or not isinstance(value, rule.value_type):
            errors.append(f"parameter '{name}' must be {rule.value_type.__name__}")
            continue
        if isinstance(value, str):
            if not value.strip():
                errors.append(f"parameter '{name}' must not be empty")
            continue
        if rule.minimum is not None and value < rule.minimum:
            errors.append(f"parameter '{name}' must be at least {rule.minimum}")
        if rule.maximum is not None and value > rule.maximum:
            errors.append(f"parameter '{name}' must be at most {rule.maximum}")

    if entry.canonical_name == "macd":
        fast = parameters.get("fast_period")
        slow = parameters.get("slow_period")
        if isinstance(fast, int) and isinstance(slow, int) and fast >= slow:
            errors.append("parameter 'fast_period' must be less than 'slow_period'")
    return errors
