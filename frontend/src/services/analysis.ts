import { api } from "./api";
import { mockAnalysis, historyItems, dashboardStats, weeklySeries, classificationBreakdown, urlScanResult, type AnalysisResult } from "@/lib/mock-data";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

type BackendAnalysisResponse = {
  id: string;
  label: "Fake" | "Real" | "Misleading";
  credibility_score: number;
  confidence_score: number;
  clickbait_score: number;
  source_reputation_score: number;
  evidence_score: number;
  similarity_score: number;
  sentiment_score: number;
  explanation: string;
  llm_reasoning?: {
    verdict?: string;
    missing_evidence?: string[];
    bias_indicators?: string[];
    analysis?: string[];
  } | null;
  claims: Array<{ text: string; subject?: string | null; predicate?: string | null; object?: string | null }>;
  evidence: Array<{ source_title: string; source_url: string; source_domain: string; snippet: string; verified: boolean }>;
  similar_articles: Array<{ title?: string; source?: string; url: string; domain?: string; trust_score?: number; similarity_score?: number }>;
  source_reputation: { domain?: string; score?: number };
  entities: Array<{ text: string; label: string }>
  keywords: string[];
  readability_score: number;
  language: string;
  source_text?: string | null;
  extracted_text?: string | null;
  created_at?: string | null;
};

type BackendHistoryItem = {
  id: string;
  label: string | null;
  credibility_score: number | null;
  confidence_score: number | null;
  source_type: string;
  source_url: string | null;
  created_at: string;
  title?: string | null;
  classification?: "real" | "fake" | "misleading" | "mixed" | null;
};

type BackendDashboard = {
  total_analyses: number;
  fake_count: number;
  real_count: number;
  misleading_count: number;
  average_credibility_score: number;
  average_confidence_score: number;
  recent_trends: Array<{ id: string; label: string | null; score: number | null; created_at: string }>;
};

function toClassification(label?: string | null) {
  switch ((label ?? "").toLowerCase()) {
    case "real":
      return "real" as const;
    case "fake":
      return "fake" as const;
    case "misleading":
      return "misleading" as const;
    default:
      return "mixed" as const;
  }
}

function sourceFromUrl(url?: string | null) {
  if (!url) return "backend";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function headlineFromText(text?: string | null) {
  const cleaned = (text ?? "").trim().replace(/\s+/g, " ");
  if (!cleaned) return "Analysis report";
  const sentence = cleaned.split(/(?<=[.!?])\s+/)[0] ?? cleaned;
  return sentence.slice(0, 120);
}

function sentimentFromScore(score: number) {
  if (score > 0.15) return "positive" as const;
  if (score < -0.15) return "negative" as const;
  return "neutral" as const;
}

function toAnalysisResult(payload: BackendAnalysisResponse): AnalysisResult {
  const sourceUrl = payload.source_reputation?.domain ? `https://${payload.source_reputation.domain}` : undefined;
  const sourceText = payload.source_text ?? payload.extracted_text ?? "";
  const similar = payload.similar_articles.map((item) => ({
    title: item.title ?? headlineFromText(item.source ?? item.url),
    source: item.domain ?? item.source ?? sourceFromUrl(item.url),
    url: item.url,
    credibility: Math.round((item.trust_score ?? 0) || (item.similarity_score ?? 0) * 100),
  }));
  const evidence = payload.evidence.map((item) => ({
    title: item.source_title,
    source: item.source_domain,
    url: item.source_url,
    verdict: item.verified ? "supports" : "context" as const,
  }));
  const reasons = [
    ...(payload.llm_reasoning?.bias_indicators ?? []),
    ...(payload.llm_reasoning?.analysis ?? []),
  ];
  const contradictions = payload.llm_reasoning?.missing_evidence?.length
    ? payload.llm_reasoning.missing_evidence.map((entry) => `Missing evidence for claim: ${entry}`)
    : payload.llm_reasoning?.verdict
      ? [`LLM verdict: ${payload.llm_reasoning.verdict}`]
      : [];

  return {
    id: payload.id,
    title: headlineFromText(sourceText),
    source: sourceFromUrl(sourceUrl),
    url: sourceUrl,
    date: payload.created_at ?? new Date().toISOString(),
    credibility: Math.round(payload.credibility_score),
    confidence: Math.round(payload.confidence_score),
    classification: toClassification(payload.label),
    emotional: Math.round(Math.min(100, Math.abs(payload.sentiment_score) * 100)),
    clickbait: Math.round(payload.clickbait_score),
    sourceReliability: Math.round(payload.source_reputation_score),
    sentiment: sentimentFromScore(payload.sentiment_score),
    keywords: payload.keywords,
    entities: payload.entities.map((entity) => ({ name: entity.text, type: entity.label })),
    explanation: payload.explanation,
    reasons: reasons.length ? reasons : ["Evidence-led analysis completed"],
    contradictions,
    evidence,
    similar,
    timeline: [
      { date: payload.created_at ?? new Date().toISOString(), event: "Analysis completed" },
      { date: payload.created_at ?? new Date().toISOString(), event: `Claims extracted: ${payload.claims.length}` },
      { date: payload.created_at ?? new Date().toISOString(), event: `Evidence matches: ${payload.evidence.length}` },
    ],
    excerpt: sourceText.slice(0, 280),
  };
}

function toHistoryAnalysis(item: BackendHistoryItem): AnalysisResult {
  const created = item.created_at ?? new Date().toISOString();
  return {
    id: item.id,
    title: item.title ?? headlineFromText(item.source_url),
    source: sourceFromUrl(item.source_url),
    url: item.source_url ?? undefined,
    date: created,
    credibility: Math.round(item.credibility_score ?? 0),
    confidence: Math.round(item.confidence_score ?? 0),
    classification: toClassification(item.classification ?? item.label),
    emotional: 0,
    clickbait: 0,
    sourceReliability: Math.round(item.credibility_score ?? 0),
    sentiment: "neutral",
    keywords: [],
    entities: [],
    explanation: item.label ?? "Analysis available in report view",
    reasons: [],
    contradictions: [],
    evidence: [],
    similar: [],
    timeline: [{ date: created, event: "Analysis stored" }],
    excerpt: item.source_url ?? item.id,
  };
}

function toDashboard(payload: BackendDashboard) {
  return {
    stats: {
      total: payload.total_analyses,
      fake: payload.fake_count,
      real: payload.real_count,
      misleading: payload.misleading_count,
      mixed: Math.max(0, payload.total_analyses - payload.fake_count - payload.real_count - payload.misleading_count),
      avgCredibility: Math.round(payload.average_credibility_score),
      today: payload.recent_trends.length,
      weeklyDelta: 0,
    },
    weekly: weeklySeries,
    breakdown: classificationBreakdown,
  };
}

export const analysisService = {
  async analyze(payload: { text?: string; url?: string; file?: File }): Promise<AnalysisResult> {
    if (USE_MOCK) {
      await delay(1400);
      return { ...mockAnalysis, id: `an_${Date.now()}` };
    }
    if (payload.file) {
      const form = new FormData();
      form.append("file", payload.file);
      if (payload.url) form.append("source_url", payload.url);
      const response = await api.post("/upload", form);
      return toAnalysisResult(response.data);
    }
    if (payload.url && !payload.text) {
      const response = await api.post("/url", { url: payload.url, source_kind: "url" });
      return toAnalysisResult(response.data);
    }
    const response = await api.post("/analyze", {
      article_text: payload.text ?? "",
      url: payload.url ?? null,
      source_kind: payload.url ? "url" : "article",
      include_llm_reasoning: true,
      include_similar_articles: true,
      include_evidence: true,
    });
    return toAnalysisResult(response.data);
  },

  async factCheck(claim: string) {
    if (USE_MOCK) {
      await delay(800);
      return { claim, evidence: mockAnalysis.evidence };
    }
    return (await api.post("/fact-check", { claim })).data;
  },

  async upload(file: File) {
    if (USE_MOCK) {
      await delay(700);
      return { id: `up_${Date.now()}`, name: file.name, size: file.size };
    }
    const form = new FormData();
    form.append("file", file);
    return (await api.post("/upload", form)).data;
  },

  async chat(messages: { role: "user" | "assistant"; content: string }[]) {
    if (USE_MOCK) {
      await delay(900);
      const last = messages[messages.length - 1]?.content ?? "";
      return {
        role: "assistant" as const,
        content: `Based on the analyzed article, here's what I found regarding "${last.slice(0, 60)}"…\n\n• Two claims lack peer-reviewed sources.\n• Headline framing is mildly sensationalized.\n• Primary quoted source (WHO) is verified.`,
      };
    }
    const last = messages[messages.length - 1]?.content ?? "";
    const context = messages.slice(0, -1);
    const response = await api.post("/chat", { message: last, context });
    return { role: "assistant" as const, content: response.data.reply ?? response.data.content ?? "" };
  },

  async history(): Promise<AnalysisResult[]> {
    if (USE_MOCK) {
      await delay(400);
      return historyItems;
    }
    const response = await api.get("/history");
    return (response.data as BackendHistoryItem[]).map(toHistoryAnalysis);
  },

  async dashboard() {
    if (USE_MOCK) {
      await delay(300);
      return { stats: dashboardStats, weekly: weeklySeries, breakdown: classificationBreakdown };
    }
    return toDashboard((await api.get("/dashboard")).data as BackendDashboard);
  },

  async report(id: string) {
    if (USE_MOCK) {
      await delay(300);
      return { ...mockAnalysis, id };
    }
    return toAnalysisResult((await api.get(`/report/${id}`)).data as BackendAnalysisResponse);
  },

  async scanUrl(url: string) {
    if (USE_MOCK) {
      await delay(1000);
      return { ...urlScanResult, url };
    }
    return toAnalysisResult((await api.post("/url", { url })).data as BackendAnalysisResponse);
  },
};
