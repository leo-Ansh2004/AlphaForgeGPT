from pydantic import BaseModel, ConfigDict


class AppSettings(BaseModel):
    """Static application metadata for the foundation service."""

    model_config = ConfigDict(frozen=True)

    service_name: str = "alphaforge-api"
    version: str = "0.1.0"


settings = AppSettings()
