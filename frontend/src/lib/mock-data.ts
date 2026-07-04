// Centralized mock data & types for the platform.
export type Classification = "real" | "fake" | "misleading" | "mixed";

export interface AnalysisResult {
  id: string;
  title: string;
  source: string;
  url?: string;
  date: string;
  credibility: number; // 0-100
  confidence: number; // 0-100
  classification: Classification;
  emotional: number;
  clickbait: number;
  sourceReliability: number;
  sentiment: "positive" | "negative" | "neutral";
  keywords: string[];
  entities: { name: string; type: string }[];
  explanation: string;
  reasons: string[];
  contradictions: string[];
  evidence: { title: string; source: string; url: string; verdict: "supports" | "refutes" | "context" }[];
  similar: { title: string; source: string; url: string; credibility: number }[];
  timeline: { date: string; event: string }[];
  excerpt: string;
}

export const classificationColor: Record<Classification, string> = {
  real: "var(--color-success)",
  fake: "var(--color-destructive)",
  misleading: "var(--color-warning)",
  mixed: "var(--color-accent)",
};

export const dashboardStats = {
  total: 12847,
  fake: 3421,
  real: 7893,
  misleading: 1104,
  mixed: 429,
  avgCredibility: 71,
  today: 128,
  weeklyDelta: 12.4,
};

export const weeklySeries = [
  { day: "Mon", analyses: 84, fake: 22, real: 55 },
  { day: "Tue", analyses: 112, fake: 31, real: 71 },
  { day: "Wed", analyses: 96, fake: 27, real: 60 },
  { day: "Thu", analyses: 140, fake: 44, real: 82 },
  { day: "Fri", analyses: 168, fake: 51, real: 102 },
  { day: "Sat", analyses: 121, fake: 38, real: 74 },
  { day: "Sun", analyses: 128, fake: 40, real: 79 },
];

export const classificationBreakdown = [
  { name: "Real", value: 7893, color: "var(--color-success)" },
  { name: "Fake", value: 3421, color: "var(--color-destructive)" },
  { name: "Misleading", value: 1104, color: "var(--color-warning)" },
  { name: "Mixed", value: 429, color: "var(--color-accent)" },
];

export const mockAnalysis: AnalysisResult = {
  id: "an_01H8VZ",
  title: "Breakthrough vaccine trial shows 98% efficacy in early results",
  source: "globalhealthdaily.com",
  url: "https://globalhealthdaily.com/vaccine-trial-98",
  date: "2026-07-02",
  credibility: 82,
  confidence: 91,
  classification: "mixed",
  emotional: 24,
  clickbait: 31,
  sourceReliability: 78,
  sentiment: "positive",
  keywords: ["vaccine", "efficacy", "clinical trial", "phase 3", "immune response"],
  entities: [
    { name: "WHO", type: "Organization" },
    { name: "Dr. Elena Rossi", type: "Person" },
    { name: "Geneva", type: "Location" },
    { name: "Phase 3", type: "Event" },
  ],
  explanation:
    "The article accurately reports early-stage results but overstates certainty. Two claims about long-term efficacy could not be verified against peer-reviewed sources. Emotional framing is moderate; the headline is slightly sensationalized.",
  reasons: [
    "Primary source (WHO briefing) matches quoted figures",
    "Author has verified byline history on the domain",
    "Statistical claims lack peer-reviewed citation",
    "Headline uses 'breakthrough' — mild clickbait pattern",
  ],
  contradictions: [
    "Article claims 98% efficacy; press release states 91-94% confidence interval",
    "Timeline for public rollout contradicts FDA statement (Q2 vs Q4)",
  ],
  evidence: [
    { title: "WHO Phase 3 Briefing Notes", source: "who.int", url: "#", verdict: "supports" },
    { title: "Reuters — Trial data released", source: "reuters.com", url: "#", verdict: "supports" },
    { title: "FDA Rollout Timeline", source: "fda.gov", url: "#", verdict: "refutes" },
    { title: "NEJM commentary on early results", source: "nejm.org", url: "#", verdict: "context" },
  ],
  similar: [
    { title: "Phase 3 trial data released for new vaccine", source: "reuters.com", url: "#", credibility: 92 },
    { title: "Analysts weigh in on vaccine efficacy claims", source: "bloomberg.com", url: "#", credibility: 88 },
    { title: "What we know about the Geneva trial", source: "bbc.com", url: "#", credibility: 90 },
  ],
  timeline: [
    { date: "2026-06-18", event: "Phase 3 trial completed" },
    { date: "2026-06-28", event: "Preliminary data submitted" },
    { date: "2026-07-01", event: "WHO briefing" },
    { date: "2026-07-02", event: "Article published" },
  ],
  excerpt:
    "Early data from the Geneva-led phase 3 trial suggests the candidate vaccine may offer strong protection, according to a WHO briefing on Tuesday. Researchers cautioned that follow-up data will be needed to confirm long-term efficacy...",
};

export const historyItems: AnalysisResult[] = Array.from({ length: 14 }).map((_, i) => ({
  ...mockAnalysis,
  id: `an_${1000 + i}`,
  title: [
    "Election officials refute viral claim about ballot tampering",
    "Study links coffee to longevity — with caveats",
    "Video allegedly shows military convoy — but it's from 2019",
    "Central bank denies planned rate cut leaked online",
    "Deepfake of politician spreads on social media",
    "New study: microplastics found in bottled water",
    "Photo of 'meteor' turns out to be plane contrail",
    "Company denies data breach reported by anonymous forum",
    "AI-generated image of protest goes viral",
    "Celebrity death hoax resurfaces on TikTok",
    "Wildfire footage misattributed to wrong region",
    "Health influencer's cancer 'cure' claim debunked",
    "Sports star's retirement announcement — real or rumor?",
    "Weather agency corrects viral snowfall forecast",
  ][i],
  source: ["nytimes.com", "bbc.com", "reuters.com", "apnews.com", "randomblog.co"][i % 5],
  date: `2026-07-0${(i % 4) + 1}`,
  credibility: [92, 45, 20, 78, 12, 88, 30, 66, 15, 8, 40, 22, 71, 84][i],
  classification: (["real", "misleading", "fake", "real", "fake", "real", "fake", "mixed", "fake", "fake", "misleading", "fake", "real", "real"] as Classification[])[i],
}));

export const urlScanResult = {
  url: "https://globalhealthdaily.com",
  reputation: "Good",
  reputationScore: 78,
  https: true,
  ssl: { issuer: "Let's Encrypt", validTo: "2026-12-14" },
  domainAge: "6 years, 3 months",
  publisher: "Global Health Media Ltd.",
  country: "United Kingdom",
  dns: [
    { type: "A", value: "104.21.42.19" },
    { type: "MX", value: "mx.googlemail.com" },
    { type: "NS", value: "ns1.cloudflare.com" },
  ],
  indicators: [
    { label: "No recent phishing reports", risk: "low" as const },
    { label: "Domain registered privately", risk: "medium" as const },
    { label: "Author bylines verified", risk: "low" as const },
  ],
};
