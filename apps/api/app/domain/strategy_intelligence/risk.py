"""Optional risk controls for a Strategy Blueprint."""

from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field


PositivePercentage = Annotated[float, Field(gt=0.0, le=1.0)]


class RiskRules(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    stop_loss: PositivePercentage | None = None
    take_profit: PositivePercentage | None = None
    maximum_holding_period: Annotated[int, Field(ge=1)] | None = None
    maximum_portfolio_drawdown: PositivePercentage | None = None
    per_position_risk_limit: PositivePercentage | None = None
