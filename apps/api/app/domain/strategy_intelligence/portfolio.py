"""Portfolio construction rules for a Strategy Blueprint."""

from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.domain.strategy_intelligence.enums import WeightingMethod


Percentage = Annotated[float, Field(ge=0.0, le=1.0)]


class PortfolioRules(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    weighting_method: WeightingMethod
    maximum_positions: Annotated[int, Field(ge=1)]
    maximum_position_weight: Percentage
    cash_buffer: Percentage = 0.0
    gross_exposure: Annotated[float, Field(ge=0.0, le=5.0)] = 1.0
    net_exposure: Annotated[float, Field(ge=-5.0, le=5.0)] = 1.0

    @model_validator(mode="after")
    def validate_exposure_relationship(self) -> "PortfolioRules":
        if abs(self.net_exposure) > self.gross_exposure:
            raise ValueError("absolute net exposure cannot exceed gross exposure")
        return self
