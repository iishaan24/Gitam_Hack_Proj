import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { FileText, Link2, Upload, Image as ImageIcon, Sparkles, Download, CheckCircle2, XCircle, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RiskMeter } from "@/components/risk-meter";
import { ClassificationBadge } from "@/components/classification-badge";
import { analysisService } from "@/services/analysis";
import type { AnalysisResult } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/app/analyze")({
  head: () => ({ meta: [{ title: "Analyze News — Veritas" }] }),
  component: AnalyzePage,
});

function AnalyzePage() {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const mutation = useMutation({
    mutationFn: () => analysisService.analyze({ text, url, file: file ?? undefined }),
    onSuccess: (r) => { setResult(r); toast.success("Analysis complete"); },
    onError: () => toast.error("Analysis failed"),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Analyze News</h1>
        <p className="text-sm text-muted-foreground">Paste an article, drop a URL, or upload a file. Veritas will do the rest.</p>
      </div>

      <Card className="glass border-0">
        <CardContent className="p-4 md:p-6">
          <Tabs defaultValue="text">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="text"><FileText className="mr-2 h-4 w-4" />Text</TabsTrigger>
              <TabsTrigger value="url"><Link2 className="mr-2 h-4 w-4" />URL</TabsTrigger>
              <TabsTrigger value="pdf"><Upload className="mr-2 h-4 w-4" />PDF</TabsTrigger>
              <TabsTrigger value="image"><ImageIcon className="mr-2 h-4 w-4" />Image</TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="mt-4">
              <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste the full article text here…" className="min-h-[200px] bg-muted/40" />
            </TabsContent>
            <TabsContent value="url" className="mt-4">
              <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/article" className="bg-muted/40" />
            </TabsContent>
            <TabsContent value="pdf" className="mt-4">
              <FileDrop accept=".pdf" file={file} onFile={setFile} hint="PDF up to 20MB" />
            </TabsContent>
            <TabsContent value="image" className="mt-4">
              <FileDrop accept="image/*" file={file} onFile={setFile} hint="PNG, JPG (OCR)" />
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground">Results include credibility score, evidence, entities, and explanation.</div>
            <Button onClick={() => mutation.mutate()} disabled={mutation.isPending || (!text && !url && !file)} size="lg" className="bg-gradient-primary shadow-glow">
              <Sparkles className="mr-2 h-4 w-4" />{mutation.isPending ? "Analyzing…" : "Analyze"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {mutation.isPending && <Loader key="loader" />}
        {result && !mutation.isPending && <ResultsPanel key="results" data={result} />}
      </AnimatePresence>
    </div>
  );
}

function FileDrop({ file, onFile, accept, hint }: { file: File | null; onFile: (f: File | null) => void; accept: string; hint: string }) {
  return (
    <label className="glass hover:bg-muted/30 flex min-h-[180px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition">
      <Upload className="h-6 w-6 text-muted-foreground" />
      <div className="text-sm">{file ? file.name : <><span className="text-accent">Click to upload</span> or drag & drop</>}</div>
      <div className="text-xs text-muted-foreground">{hint}</div>
      <input type="file" accept={accept} className="hidden" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
    </label>
  );
}

function Loader() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass rounded-2xl p-10">
      <div className="mx-auto max-w-md text-center">
        <div className="bg-gradient-primary shadow-glow mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
          <Sparkles className="h-6 w-6 animate-pulse text-primary-foreground" />
        </div>
        <div className="mt-4 font-display text-lg font-semibold">Analyzing article…</div>
        <p className="mt-1 text-sm text-muted-foreground">Extracting claims · cross-checking sources · scoring credibility</p>
        <div className="mt-6 space-y-2 text-left">
          {["Extracting content", "Detecting claims and entities", "Cross-referencing trusted sources", "Scoring credibility"].map((s, i) => (
            <motion.div key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.25 }} className="flex items-center gap-2 text-sm">
              <div className="bg-accent h-1.5 w-1.5 animate-pulse rounded-full" />{s}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ResultsPanel({ data }: { data: AnalysisResult }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
      <Card className="glass border-0">
        <CardContent className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <RiskMeter score={data.credibility} size={220} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <ClassificationBadge value={data.classification} />
              <Badge variant="outline" className="rounded-full">Confidence {data.confidence}%</Badge>
              <Badge variant="outline" className="rounded-full capitalize">Sentiment: {data.sentiment}</Badge>
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold">{data.title}</h2>
            <div className="mt-1 text-sm text-muted-foreground">{data.source} · {data.date}</div>
            <p className="mt-4 text-sm text-foreground/85">{data.excerpt}</p>
          </div>
          <Button variant="outline" onClick={() => toast.success("Report exported")}><Download className="mr-2 h-4 w-4" />Download report</Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="glass border-0">
          <CardHeader><CardTitle className="font-display">Why this score?</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Emotional language", value: data.emotional, invert: true },
              { label: "Clickbait score", value: data.clickbait, invert: true },
              { label: "Source reliability", value: data.sourceReliability },
            ].map((m) => (
              <div key={m.label}>
                <div className="mb-1 flex items-center justify-between text-sm"><span className="text-muted-foreground">{m.label}</span><span className="font-medium">{m.value}%</span></div>
                <Progress value={m.value} className="h-2" />
              </div>
            ))}
            <div className="mt-4 space-y-2">
              {data.reasons.map((r) => (
                <div key={r} className="flex items-start gap-2 text-sm"><Info className="mt-0.5 h-4 w-4 text-accent" />{r}</div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardHeader><CardTitle className="font-display">LLM Explanation</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-foreground/85">{data.explanation}</p>
            {data.contradictions.length > 0 && (
              <div className="mt-2">
                <div className="mb-2 text-xs uppercase tracking-widest text-destructive">Contradictions</div>
                <div className="space-y-2">
                  {data.contradictions.map((c) => (
                    <div key={c} className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm"><XCircle className="mt-0.5 h-4 w-4 text-destructive" />{c}</div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="glass border-0">
          <CardHeader><CardTitle className="font-display text-base">Keywords</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {data.keywords.map((k) => <Badge key={k} variant="secondary" className="rounded-full">{k}</Badge>)}
          </CardContent>
        </Card>
        <Card className="glass border-0">
          <CardHeader><CardTitle className="font-display text-base">Named Entities</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {data.entities.map((e) => (
              <div key={e.name} className="flex items-center justify-between text-sm">
                <span>{e.name}</span>
                <Badge variant="outline" className="text-xs">{e.type}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="glass border-0">
          <CardHeader><CardTitle className="font-display text-base">Timeline</CardTitle></CardHeader>
          <CardContent>
            <ol className="relative space-y-3 border-l border-border pl-4">
              {data.timeline.map((t) => (
                <li key={t.date} className="relative">
                  <span className="bg-gradient-primary absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full" />
                  <div className="text-xs text-muted-foreground">{t.date}</div>
                  <div className="text-sm">{t.event}</div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <Card className="glass border-0">
        <CardHeader><CardTitle className="font-display">Fact Check Evidence</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {data.evidence.map((e) => (
            <div key={e.title} className="glass rounded-xl p-4">
              <div className="mb-2 flex items-center gap-2">
                {e.verdict === "supports" && <><CheckCircle2 className="h-4 w-4 text-success" /><span className="text-xs uppercase tracking-widest text-success">Supports</span></>}
                {e.verdict === "refutes" && <><XCircle className="h-4 w-4 text-destructive" /><span className="text-xs uppercase tracking-widest text-destructive">Refutes</span></>}
                {e.verdict === "context" && <><Info className="h-4 w-4 text-accent" /><span className="text-xs uppercase tracking-widest text-accent">Context</span></>}
              </div>
              <div className="text-sm font-medium">{e.title}</div>
              <div className="text-xs text-muted-foreground">{e.source}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="glass border-0">
        <CardHeader><CardTitle className="font-display">Similar Articles</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {data.similar.map((s) => (
            <div key={s.title} className="glass flex items-center justify-between rounded-xl p-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{s.title}</div>
                <div className="text-xs text-muted-foreground">{s.source}</div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg font-semibold">{s.credibility}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">score</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
