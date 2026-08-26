"""OccasionCart API — FastAPI application entrypoint."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import get_settings
from app.core.logging import log_startup

settings = get_settings()

app = FastAPI(title=settings.app_name)

log_startup()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.api_v1_prefix)


@app.get("/")
def read_root() -> dict[str, str]:
    """Root route with basic service info."""
    return {
        "service": "OccasionCart API",
        "status": "running",
        "docs": "/docs",
    }
