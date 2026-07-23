"""Stable enumeration values used by Strategy Blueprints."""

from enum import StrEnum


class AssetClass(StrEnum):
    EQUITIES = "equities"


class Region(StrEnum):
    GLOBAL = "global"
    NORTH_AMERICA = "north_america"
    EUROPE = "europe"
    ASIA_PACIFIC = "asia_pacific"
    EMERGING_MARKETS = "emerging_markets"


class PositionMode(StrEnum):
    LONG_ONLY = "long_only"
    LONG_SHORT = "long_short"


class SignalCategory(StrEnum):
    TECHNICAL = "technical"


class SignalOutputType(StrEnum):
    NUMERIC = "numeric"


class GroupOperator(StrEnum):
    ALL = "all"
    ANY = "any"


class ComparisonOperator(StrEnum):
    GREATER_THAN = "greater_than"
    GREATER_THAN_OR_EQUAL = "greater_than_or_equal"
    LESS_THAN = "less_than"
    LESS_THAN_OR_EQUAL = "less_than_or_equal"
    EQUAL = "equal"
    NOT_EQUAL = "not_equal"
    CROSSES_ABOVE = "crosses_above"
    CROSSES_BELOW = "crosses_below"


class WeightingMethod(StrEnum):
    EQUAL = "equal"
    INVERSE_VOLATILITY = "inverse_volatility"
    SIGNAL = "signal"


class BarFrequency(StrEnum):
    MINUTE = "minute"
    HOUR = "hour"
    DAILY = "daily"
    WEEKLY = "weekly"


class RebalanceFrequency(StrEnum):
    DAILY = "daily"
    WEEKLY = "weekly"
    MONTHLY = "monthly"
    QUARTERLY = "quarterly"
