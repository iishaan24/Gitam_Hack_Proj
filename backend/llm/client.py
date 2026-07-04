from __future__ import annotations

import json
from dataclasses import dataclass
from typing import Any, Protocol

import httpx
from langchain_core.messages import HumanMessage, SystemMessage

from backend.config import get_settings

settings = get_settings()


class ReasoningClient(Protocol):
    def analyze(self, payload: dict[str, Any]) -> dict[str, Any]:
        ...

    def chat(self, message: str, context: list[dict[str, Any]] | None = None) -> dict[str, Any]:
        ...


@dataclass(slots=True)
class LocalReasoningClient:
    def analyze(self, payload: dict[str, Any]) -> dict[str, Any]:
        claims = payload.get("claims", [])
        evidence = payload.get("evidence", [])
        source = payload.get("source_reputation", {})
        clickbait = float(payload.get("clickbait_score", 0.0))
        contradictions = float(payload.get("contradiction_score", 0.0))

        support = sum(item.get("similarity_score", 0.0) * (item.get("trust_score", 0.0) / 100.0) for item in evidence)
        support = support / max(1, len(claims)) if claims else 0.0
        missing_evidence = [claim.get("text") for claim in claims if not any(item.get("claim_text") == claim.get("text") for item in evidence)]
        bias = []
        if clickbait >= 50:
            bias.append("headline uses attention-seeking framing")
        if float(source.get("score", 0.0)) < 45:
            bias.append("source reputation is weak")
        hallucination_risk = "high" if not evidence else "moderate" if support < 0.55 else "low"

        verdict = "supported" if support >= 0.65 and contradictions < 0.45 else "questionable" if support >= 0.35 else "unsupported"
        reasoning = {
            "verdict": verdict,
            "support_score": round(min(1.0, support), 4),
            "contradiction_score": round(contradictions, 4),
            "missing_evidence": missing_evidence,
            "bias_indicators": bias,
            "hallucination_risk": hallucination_risk,
            "analysis": [
                "The model prioritizes evidence, source reputation, and claim verification over writing style.",
                "Claims with direct supporting evidence increase the confidence of a Real label.",
                "Claims with weak evidence or contradiction signals reduce the credibility score.",
            ],
        }
        return reasoning

    def chat(self, message: str, context: list[dict[str, Any]] | None = None) -> dict[str, Any]:
        context = context or []
        evidence_lines: list[str] = []
        for item in context[:5]:
            label = item.get("label") or item.get("source_title") or item.get("type") or "context"
            text = item.get("text") or item.get("snippet") or item.get("content") or ""
            if text:
                evidence_lines.append(f"- {label}: {text[:240]}")
        reply = (
            "I evaluated the question against the supplied context and available evidence. "
            "If you want a direct fact-check, provide the article text, URL, or uploaded document so I can run the full verification pipeline."
        )
        if evidence_lines:
            reply += "\n\nRelevant context:\n" + "\n".join(evidence_lines)
        return {"reply": reply, "citations": context[:5]}


class OpenAICompatibleClient:
    def __init__(self) -> None:
        self.base_url = settings.openai_compatible_base_url
        self.api_key = settings.openai_api_key
        self.model = settings.openai_model
        self._local = LocalReasoningClient()

    def analyze(self, payload: dict[str, Any]) -> dict[str, Any]:
        if not self.base_url or not self.api_key:
            return self._local.analyze(payload)
        messages = self._build_messages(payload)
        try:
            with httpx.Client(timeout=25.0) as client:
                response = client.post(
                    f"{self.base_url.rstrip('/')}/chat/completions",
                    headers={"Authorization": f"Bearer {self.api_key}"},
                    json={
                        "model": self.model,
                        "messages": messages,
                        "temperature": 0.1,
                        "response_format": {"type": "json_object"},
                    },
                )
                response.raise_for_status()
                content = response.json()["choices"][0]["message"]["content"]
                return json.loads(content)
        except Exception:
            return self._local.analyze(payload)

    def chat(self, message: str, context: list[dict[str, Any]] | None = None) -> dict[str, Any]:
        context = context or []
        if not self.base_url or not self.api_key:
            return self._local.chat(message, context)
        messages = self._build_chat_messages(message, context)
        try:
            with httpx.Client(timeout=25.0) as client:
                response = client.post(
                    f"{self.base_url.rstrip('/')}/chat/completions",
                    headers={"Authorization": f"Bearer {self.api_key}"},
                    json={
                        "model": self.model,
                        "messages": messages,
                        "temperature": 0.2,
                    },
                )
                response.raise_for_status()
                content = response.json()["choices"][0]["message"]["content"]
                return {"reply": content, "citations": context[:5]}
        except Exception:
            return self._local.chat(message, context)

    def _build_messages(self, payload: dict[str, Any]) -> list[dict[str, str]]:
        system = SystemMessage(
            content=(
                "You are a fact-checking assistant. Use only provided evidence, source reputation, claim extraction, "
                "and semantic similarity. Never decide based on writing style alone. Return JSON with verdict, "
                "support_score, contradiction_score, missing_evidence, bias_indicators, hallucination_risk, analysis."
            )
        )
        human = HumanMessage(content=json.dumps(payload, indent=2, ensure_ascii=False))
        return [
            {"role": "system", "content": system.content},
            {"role": "user", "content": human.content},
        ]

    def _build_chat_messages(self, message: str, context: list[dict[str, Any]]) -> list[dict[str, str]]:
        context_blob = json.dumps(context, indent=2, ensure_ascii=False)
        system = (
            "You are a fact-checking assistant. Use provided context and evidence. "
            "If evidence is insufficient, say so explicitly and avoid speculation."
        )
        return [
            {"role": "system", "content": system},
            {"role": "user", "content": json.dumps({"message": message, "context": context_blob}, indent=2, ensure_ascii=False)},
        ]
