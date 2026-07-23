"""Signal declarations referenced by Blueprint conditions."""

from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.domain.strategy_intelligence.enums import SignalCategory
from app.domain.strategy_intelligence.signal_registry import (
    SignalParameterValue,
    get_signal_entry,
    validate_signal_parameters,
)


class SignalDefinition(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    signal_id: Annotated[str, Field(min_length=1, pattern=r"^[a-z][a-z0-9_]*$")]
    canonical_name: Annotated[str, Field(min_length=1)]
    category: SignalCategory = SignalCategory.TECHNICAL
    parameters: dict[str, SignalParameterValue] = Field(default_factory=dict)

    @model_validator(mode="after")
    def validate_registered_signal(self) -> "SignalDefinition":
        entry = get_signal_entry(self.canonical_name)
        if entry is None or entry.category != self.category:
            raise ValueError(f"unregistered {self.category.value} signal: {self.canonical_name}")
        errors = validate_signal_parameters(entry, self.parameters)
        if errors:
            raise ValueError("; ".join(errors))
        return self
