from __future__ import annotations

from celery import Celery

from backend.config import get_settings
from backend.services.analysis_service import AnalysisService

settings = get_settings()

celery_app = Celery(
    "backend",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
)
celery_app.conf.task_routes = {"backend.services.tasks.*": {"queue": "analysis"}}


@celery_app.task(name="backend.services.tasks.analyze_text")
def analyze_text_task(payload: dict) -> dict:
    service = AnalysisService()
    return service.analyze_payload(payload)
