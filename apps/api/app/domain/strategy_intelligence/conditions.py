"""Strongly typed, nestable condition contracts."""

from __future__ import annotations

from typing import Annotated, Literal, Union

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.domain.strategy_intelligence.enums import ComparisonOperator, GroupOperator


class SignalValueCondition(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    condition_type: Literal["signal_value"] = "signal_value"
    signal_id: Annotated[str, Field(min_length=1)]
    operator: ComparisonOperator
    value: float


class SignalComparisonCondition(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    condition_type: Literal["signal_comparison"] = "signal_comparison"
    left_signal_id: Annotated[str, Field(min_length=1)]
    operator: ComparisonOperator
    right_signal_id: Annotated[str, Field(min_length=1)]


class HoldingPeriodCondition(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    condition_type: Literal["holding_period"] = "holding_period"
    operator: ComparisonOperator
    bars: Annotated[int, Field(ge=1)]

    @model_validator(mode="after")
    def reject_crossing_operator(self) -> "HoldingPeriodCondition":
        if self.operator in {
            ComparisonOperator.CROSSES_ABOVE,
            ComparisonOperator.CROSSES_BELOW,
        }:
            raise ValueError("holding-period conditions do not support crossing operators")
        return self


Condition = Annotated[
    Union[
        SignalValueCondition,
        SignalComparisonCondition,
        HoldingPeriodCondition,
        "ConditionGroup",
    ],
    Field(discriminator="condition_type"),
]


class ConditionGroup(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    condition_type: Literal["group"] = "group"
    operator: GroupOperator
    conditions: Annotated[list[Condition], Field(min_length=1)]


ConditionGroup.model_rebuild()
