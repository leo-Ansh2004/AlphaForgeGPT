"""Execution and transaction-cost assumptions."""

from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field

from app.domain.strategy_intelligence.enums import BarFrequency, RebalanceFrequency


class ExecutionRules(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    bar_frequency: BarFrequency
    rebalance_frequency: RebalanceFrequency
    signal_delay_bars: Annotated[int, Field(ge=0)] = 1
    commission_basis_points: Annotated[float, Field(ge=0.0)] = 0.0
    slippage_basis_points: Annotated[float, Field(ge=0.0)] = 0.0
    minimum_trade_value: Annotated[float, Field(ge=0.0)] = 0.0
