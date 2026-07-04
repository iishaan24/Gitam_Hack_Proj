from __future__ import annotations

import html
import re
from collections import Counter
from typing import Iterable

from bs4 import BeautifulSoup

HTML_TAG_RE = re.compile(r"<[^>]+>")
WHITESPACE_RE = re.compile(r"\s+")
WORD_RE = re.compile(r"[A-Za-z0-9][A-Za-z0-9'\-]+")

STOPWORDS = {
    "a",
    "an",
    "and",
    "are",
    "as",
    "at",
    "be",
    "by",
    "for",
    "from",
    "has",
    "have",
    "in",
    "is",
    "it",
    "its",
    "of",
    "on",
    "or",
    "that",
    "the",
    "their",
    "this",
    "to",
    "was",
    "were",
    "will",
    "with",
    "you",
    "your",
}


def strip_html(text: str) -> str:
    if not text:
        return ""
    soup = BeautifulSoup(text, "html.parser")
    return soup.get_text(separator=" ", strip=True)


def clean_text(text: str) -> str:
    if not text:
        return ""
    text = html.unescape(text)
    text = strip_html(text)
    text = text.replace("\u00a0", " ")
    text = re.sub(r"https?://\S+", " ", text)
    text = re.sub(r"\[[0-9]+\]", " ", text)
    text = WHITESPACE_RE.sub(" ", text).strip()
    return text


def split_sentences(text: str) -> list[str]:
    text = clean_text(text)
    if not text:
        return []
    return [segment.strip() for segment in re.split(r"(?<=[.!?])\s+", text) if segment.strip()]


def tokenize(text: str) -> list[str]:
    return WORD_RE.findall(clean_text(text).lower())


def keyword_candidates(text: str, limit: int = 10) -> list[str]:
    words = [word for word in tokenize(text) if word not in STOPWORDS and len(word) > 2]
    counts = Counter(words)
    ranked = [word for word, _ in counts.most_common(limit)]
    return ranked


def unique_ngrams(tokens: Iterable[str], n: int = 2) -> set[str]:
    token_list = list(tokens)
    return {" ".join(token_list[index:index + n]) for index in range(max(0, len(token_list) - n + 1))}
