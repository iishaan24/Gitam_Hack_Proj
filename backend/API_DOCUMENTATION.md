# API Documentation

Base path: `/api/v1`

## Analysis

### `POST /analyze`
Analyze article text or a supplied URL payload.

Request:
```json
{
  "article_text": "string",
  "url": "https://example.com/article",
  "source_kind": "article",
  "include_llm_reasoning": true,
  "include_similar_articles": true,
  "include_evidence": true
}
```

### `POST /url`
Analyze content fetched from a URL.

### `POST /upload`
Upload a PDF or image. The service extracts text with OCR and runs the full pipeline.

### `POST /ocr`
Return OCR text only.

### `POST /fact-check`
Run claim-focused fact verification against trusted evidence.

### `POST /chat`
Ask a follow-up question over supplied context.

### `GET /history`
Return recent analyses.

### `GET /report/{id}`
Return a persisted report with evidence and reasoning.

### `GET /dashboard`
Return aggregate platform metrics.

## Auth

### `POST /auth/register`
Create a user account.

### `POST /auth/login`
Authenticate and return access and refresh tokens.

### `POST /auth/refresh`
Rotate refresh tokens.

### `POST /auth/password-reset/request`
Generate a password reset token.

### `POST /auth/password-reset/confirm`
Update the password using a valid reset token.

## Response shape

Each analysis response includes:
- `credibility_score` from 0 to 100
- `label` as `Fake`, `Real`, or `Misleading`
- `confidence_score`
- `explanation`
- `claims`
- `evidence`
- `similar_articles`
- `source_reputation`
- `entities`
- `keywords`
- `readability_score`
- `language`
