from __future__ import annotations

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from backend.api.deps import get_current_user, get_db
from backend.api.schemas import AnalyzeRequest, AnalysisResponse, ChatRequest, ChatResponse, DashboardMetrics, FactCheckRequest, HistoryItem, OCRResponse, ReportResponse
from backend.config import get_settings
from backend.services.analysis_service import AnalysisService

settings = get_settings()
router = APIRouter(prefix=settings.api_v1_prefix, tags=["analysis"])
service = AnalysisService()


@router.post("/analyze", response_model=AnalysisResponse)
def analyze(request: AnalyzeRequest, db: Session = Depends(get_db)):
    try:
        result = service.analyze_text(
            article_text=request.article_text or "",
            source_url=str(request.url) if request.url else None,
            source_kind=request.source_kind.value,
            include_llm_reasoning=request.include_llm_reasoning,
            include_similar_articles=request.include_similar_articles,
            include_evidence=request.include_evidence,
            db=db,
        )
        db.commit()
        return result
    except ValueError as exc:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc


@router.post("/url", response_model=AnalysisResponse)
def analyze_url(request: AnalyzeRequest, db: Session = Depends(get_db)):
    if request.url is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="url is required")
    try:
        result = service.analyze_url(str(request.url), db=db, include_llm_reasoning=request.include_llm_reasoning)
        db.commit()
        return result
    except ValueError as exc:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc


@router.post("/upload", response_model=AnalysisResponse)
async def upload_source(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_bytes = await file.read()
    try:
        result = service.analyze_file(file_bytes=file_bytes, filename=file.filename, content_type=file.content_type, db=db)
        db.commit()
        return result
    except ValueError as exc:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc


@router.post("/ocr", response_model=OCRResponse)
async def ocr(file: UploadFile = File(...)):
    file_bytes = await file.read()
    try:
        file_type = service._infer_file_type(file.filename, file.content_type)
        if file_type == "pdf":
            result = service.ocr.extract_from_pdf_bytes(file_bytes)
        elif file_type == "image":
            result = service.ocr.extract_from_image_bytes(file_bytes)
        else:
            raise ValueError("Only PDF and image files are supported")
        return OCRResponse(text=result.text, pages=result.pages, confidence=result.confidence)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc


@router.post("/fact-check", response_model=AnalysisResponse)
def fact_check(request: FactCheckRequest, db: Session = Depends(get_db)):
    try:
        result = service.fact_check(request, db=db)
        db.commit()
        return result
    except ValueError as exc:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    response = service.chat(request.message, request.context)
    return ChatResponse(reply=response["reply"], citations=response.get("citations", []))


@router.get("/history", response_model=list[HistoryItem])
def history(limit: int = 50, offset: int = 0, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return service.list_history(db, limit=limit, offset=offset)


@router.get("/report/{analysis_id}", response_model=ReportResponse)
def report(analysis_id: str, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    try:
        return service.report(db, analysis_id)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc)) from exc


@router.get("/dashboard", response_model=DashboardMetrics)
def dashboard(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return service.dashboard(db)
