"""Top-level, versioned Strategy Blueprint contract."""

from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.domain.strategy_intelligence.conditions import ConditionGroup
from app.domain.strategy_intelligence.enums import AssetClass, PositionMode, Region
from app.domain.strategy_intelligence.execution import ExecutionRules
from app.domain.strategy_intelligence.portfolio import PortfolioRules
from app.domain.strategy_intelligence.risk import RiskRules
from app.domain.strategy_intelligence.signals import SignalDefinition


class BlueprintMetadata(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    name: Annotated[str, Field(min_length=1, max_length=120)]
    description: Annotated[str, Field(min_length=1, max_length=2_000)]
    research_hypothesis: Annotated[str, Field(min_length=1, max_length=2_000)]
    tags: list[Annotated[str, Field(min_length=1, max_length=50)]] = Field(
        default_factory=list, max_length=20
    )
    blueprint_version: Annotated[str, Field(pattern=r"^1\.[0-9]+\.[0-9]+$")] = "1.0.0"

    @model_validator(mode="after")
    def validate_unique_tags(self) -> "BlueprintMetadata":
        normalized = [tag.casefold() for tag in self.tags]
        if len(normalized) != len(set(normalized)):
            raise ValueError("metadata tags must be unique")
        return self


class TradingUniverse(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    asset_class: AssetClass = AssetClass.EQUITIES
    region: Region
    explicit_symbols: list[Annotated[str, Field(min_length=1, pattern=r"^[A-Z0-9.\-]+$")]] = Field(
        default_factory=list, max_length=10_000
    )
    index_based_universe: Annotated[str, Field(min_length=1)] | None = None
    sector: Annotated[str, Field(min_length=1)] | None = None
    position_mode: PositionMode
    minimum_price: Annotated[float, Field(gt=0.0)] | None = None
    minimum_average_daily_volume: Annotated[float, Field(gt=0.0)] | None = None

    @model_validator(mode="after")
    def reject_contradictory_definitions(self) -> "TradingUniverse":
        if self.explicit_symbols and self.index_based_universe is not None:
            raise ValueError(
                "explicit_symbols and index_based_universe are mutually exclusive"
            )
        if len(self.explicit_symbols) != len(set(self.explicit_symbols)):
            raise ValueError("explicit_symbols must be unique")
        return self


class StrategyBlueprint(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    metadata: BlueprintMetadata
    trading_universe: TradingUniverse
    signal_definitions: Annotated[list[SignalDefinition], Field(min_length=1)]
    entry_rules: ConditionGroup
    exit_rules: ConditionGroup
    portfolio_rules: PortfolioRules
    risk_rules: RiskRules
    execution_rules: ExecutionRules

    @model_validator(mode="after")
    def validate_unique_signal_ids(self) -> "StrategyBlueprint":
        signal_ids = [signal.signal_id for signal in self.signal_definitions]
        if len(signal_ids) != len(set(signal_ids)):
            raise ValueError("signal IDs must be unique")
        return self
