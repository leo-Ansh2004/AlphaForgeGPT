from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, ConfigDict

from app.config import settings

router = APIRouter(tags=["system"])


class HealthResponse(BaseModel):
    model_config = ConfigDict(frozen=True)

    service: str
    status: Literal["ok"]
    version: str


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(
        service=settings.service_name,
        status="ok",
        version=settings.version,
    )
