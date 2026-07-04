# AI Fake News Detection and Fact Verification Platform

Production-ready FastAPI backend for analyzing articles, URLs, PDFs, and images to produce credibility scores, fake/real/misleading labels, explainable reasoning, and evidence-backed fact verification.

## Stack

- Python 3.12
- FastAPI
- Pydantic
- SQLAlchemy
- PostgreSQL
- Redis
- Celery
- Docker
- FAISS
- LangChain
- HuggingFace
- spaCy
- SentenceTransformers
- PyTorch
- OpenAI-compatible LLM interface

## Layout

- `backend/api` - REST routes and request/response schemas
- `backend/models` - SQLAlchemy ORM models
- `backend/services` - orchestration, scoring, reputation, reporting
- `backend/fact_checker` - claim extraction and evidence retrieval
- `backend/nlp` - text normalization, clickbait detection, NLP primitives
- `backend/ocr` - OCR for PDFs and images
- `backend/vector` - embeddings and FAISS storage
- `backend/auth` - JWT auth and password reset utilities
- `backend/database` - SQLAlchemy session and metadata wiring

## Run locally

1. Copy `.env.example` to `.env` and fill in the values you need.
2. Install PostgreSQL and Redis or use Docker Compose.
3. Install Python dependencies from `backend/requirements.txt`.
4. Start the API with `uvicorn backend.main:app --reload` from the repository root.

## Docker

The root `docker-compose.yml` starts PostgreSQL, Redis, the API, and a Celery worker.

## Notes

The backend is designed to work with or without external LLM and OCR services. When API keys or services are unavailable, it falls back to deterministic evidence-based scoring and local OCR/NLP heuristics instead of returning empty placeholders.
