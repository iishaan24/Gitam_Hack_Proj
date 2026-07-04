from __future__ import annotations

from dataclasses import dataclass
from io import BytesIO
from pathlib import Path
from typing import BinaryIO

import pytesseract
from PIL import Image
from pdf2image import convert_from_bytes
from pypdf import PdfReader

from backend.config import get_settings

settings = get_settings()

if settings.tesseract_cmd:
    pytesseract.pytesseract.tesseract_cmd = settings.tesseract_cmd


@dataclass(slots=True)
class OCRResult:
    text: str
    pages: int
    confidence: float


class OCRService:
    def extract_from_pdf_bytes(self, file_bytes: bytes) -> OCRResult:
        extracted = self._extract_pdf_text(file_bytes)
        if extracted.text.strip():
            return extracted
        images = convert_from_bytes(file_bytes)
        page_texts: list[str] = []
        for image in images:
            page_texts.append(pytesseract.image_to_string(image))
        text = "\n".join(page_texts).strip()
        confidence = self._confidence(text, len(images))
        return OCRResult(text=text, pages=len(images), confidence=confidence)

    def extract_from_image_bytes(self, file_bytes: bytes) -> OCRResult:
        image = Image.open(BytesIO(file_bytes))
        text = pytesseract.image_to_string(image).strip()
        return OCRResult(text=text, pages=1, confidence=self._confidence(text, 1))

    def _extract_pdf_text(self, file_bytes: bytes) -> OCRResult:
        reader = PdfReader(BytesIO(file_bytes))
        texts = [page.extract_text() or "" for page in reader.pages]
        text = "\n".join(texts).strip()
        confidence = self._confidence(text, max(1, len(reader.pages)))
        return OCRResult(text=text, pages=max(1, len(reader.pages)), confidence=confidence)

    def _confidence(self, text: str, pages: int) -> float:
        if not text:
            return 0.0
        density = min(1.0, len(text) / max(100.0, pages * 250.0))
        return round(0.55 + density * 0.45, 4)
