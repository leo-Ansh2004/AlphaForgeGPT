from fastapi import FastAPI

from app.config import settings
from app.routes.health import router as health_router


def create_app() -> FastAPI:
    application = FastAPI(title=settings.service_name, version=settings.version)
    application.include_router(health_router)
    return application


app = create_app()
