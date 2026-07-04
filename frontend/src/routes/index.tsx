import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ScanSearch,
  Sparkles,
  Globe,
  MessagesSquare,
  Gauge,
  ArrowRight,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClassificationBadge } from "@/components/classification-badge";
import { RiskMeter } from "@/components/risk-meter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Veritas — Detect Fake News with Explainable AI" },
      { name: "description", content: "Paste an article, URL, PDF, or image. Get a credibility score, evidence, and a plain-English explanation in seconds." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="bg-gradient-hero absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,oklch(1_0_0/0.06)_1px,transparent_0)] [background-size:32px_32px]" />

      <Nav />
      <Hero />
      <LogoStrip />
      <Features />
      <Demo />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="glass sticky top-0 z-40 border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-gradient-primary shadow-glow flex h-9 w-9 items-center justify-center rounded-xl">
            <ShieldCheck className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-semibold">Veritas</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#demo" className="hover:text-foreground">Demo</a>
          <a href="#stats" className="hover:text-foreground">Impact</a>
          <a href="#testimonials" className="hover:text-foreground">Testimonials</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm"><Link to="/login">Sign in</Link></Button>
          <Button asChild size="sm" className="bg-gradient-primary shadow-glow"><Link to="/register">Get started</Link></Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-24 pt-20 lg:grid-cols-2 lg:pt-32">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-accent" /> Now with multi-modal analysis
        </div>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-tight md:text-6xl">
          Stop misinformation <span className="gradient-text">before it spreads.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Veritas analyzes articles, URLs, PDFs, and images with explainable AI — giving you credibility scores,
          evidence, and reasoning you can trust and share.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="bg-gradient-primary shadow-glow">
            <Link to="/register">Start analyzing free <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline" size="lg"><Link to="/app">See live dashboard</Link></Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted-foreground">
          {["No credit card", "Explainable AI", "Cited evidence"].map((t) => (
            <div key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" />{t}</div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
        <div className="glass shadow-elegant rounded-3xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Live analysis</div>
            <ClassificationBadge value="mixed" />
          </div>
          <div className="text-sm font-medium">"Breakthrough vaccine trial shows 98% efficacy in early results"</div>
          <div className="mt-1 text-xs text-muted-foreground">globalhealthdaily.com · 2 min ago</div>
          <div className="mt-6 flex items-center justify-around">
            <RiskMeter score={82} size={180} />
            <div className="space-y-3 text-sm">
              <Row label="Confidence" value="91%" />
              <Row label="Emotional lang." value="24%" />
              <Row label="Clickbait" value="31%" />
              <Row label="Source reliability" value="78%" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-8">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function LogoStrip() {
  const items = ["Reuters", "BBC", "AP News", "Bloomberg", "NYT", "Guardian"];
  return (
    <section className="border-y border-border/50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-6 py-8 text-sm text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Trained on trusted sources</span>
        {items.map((l) => <span key={l} className="font-display text-lg opacity-70">{l}</span>)}
      </div>
    </section>
  );
}

function Features() {
  const feats = [
    { icon: ScanSearch, title: "Multi-modal input", body: "Paste text, upload a PDF or screenshot, or drop a URL. OCR and article extraction handled for you." },
    { icon: Gauge, title: "Credibility scoring", body: "0-100 credibility with a confidence band and classification: real, fake, misleading, or mixed." },
    { icon: Sparkles, title: "Explainable AI", body: "See why. Emotional-language detection, clickbait scoring, source reliability, and cited contradictions." },
    { icon: Globe, title: "URL & source scanner", body: "Domain age, SSL, publisher, DNS, and reputation — before you trust the source." },
    { icon: MessagesSquare, title: "Chat with the article", body: "Ask questions in natural language. 'What claims are unsupported?' 'Show contradictions.'" },
    { icon: ShieldCheck, title: "Evidence-backed", body: "Every verdict comes with links to supporting or refuting articles from trusted publishers." },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs uppercase tracking-widest text-accent">Features</div>
        <h2 className="mt-3 font-display text-4xl font-semibold">Everything you need to verify a claim</h2>
        <p className="mt-4 text-muted-foreground">Built for journalists, researchers, and anyone who cares about the truth.</p>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {feats.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="bg-gradient-primary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl">
              <f.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Demo() {
  return (
    <section id="demo" className="mx-auto max-w-7xl px-6 py-24">
      <div className="glass shadow-elegant rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent">See it work</div>
            <h2 className="mt-3 font-display text-4xl font-semibold">From headline to verdict in seconds</h2>
            <p className="mt-4 text-muted-foreground">
              Drop any suspicious article and Veritas returns a credibility score, evidence for and against,
              named entities, timeline, and a plain-English explanation.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Extracts claims and named entities", "Cross-checks against trusted publishers", "Highlights contradictions and sources", "Exports a shareable PDF report"].map((t) => (
                <li key={t} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-success" />{t}</li>
              ))}
            </ul>
            <Button asChild className="bg-gradient-primary shadow-glow mt-8"><Link to="/app/analyze">Try the analyzer</Link></Button>
          </div>
          <div className="grid gap-3">
            {[
              { title: "Election officials refute viral ballot claim", tag: "real" as const, score: 92 },
              { title: "Deepfake of politician spreads on social media", tag: "fake" as const, score: 12 },
              { title: "Study links coffee to longevity — with caveats", tag: "misleading" as const, score: 45 },
            ].map((r, i) => (
              <motion.div key={r.title} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass flex items-center justify-between rounded-2xl p-4">
                <div>
                  <div className="text-sm font-medium">{r.title}</div>
                  <div className="mt-1 text-xs text-muted-foreground">Cross-checked · {12 + i * 3} sources</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-display text-2xl font-semibold">{r.score}</div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">score</div>
                  </div>
                  <ClassificationBadge value={r.tag} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { v: "12M+", l: "Articles analyzed" },
    { v: "94%", l: "Detection accuracy" },
    { v: "480ms", l: "Average verdict time" },
    { v: "68+", l: "Trusted sources indexed" },
  ];
  return (
    <section id="stats" className="mx-auto max-w-7xl px-6 py-24">
      <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center">
            <div className="gradient-text font-display text-4xl font-semibold md:text-5xl">{s.v}</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { q: "Veritas cut our fact-checking time in half. The explanations make it easy to defend a verdict to editors.", a: "Amelia K.", r: "Investigative reporter" },
    { q: "Finally, an AI that shows its work. The evidence panel is a game-changer for classroom media literacy.", a: "Prof. Daniel R.", r: "Journalism school" },
    { q: "We plug the API into our newsroom CMS. Suspicious pieces get flagged automatically before publish.", a: "Priya S.", r: "Head of Standards" },
  ];
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs uppercase tracking-widest text-accent">Testimonials</div>
        <h2 className="mt-3 font-display text-4xl font-semibold">Trusted by teams who can't afford to be wrong</h2>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
        {t.map((x, i) => (
          <motion.div key={x.a} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass rounded-2xl p-6">
            <Quote className="h-6 w-6 text-accent" />
            <p className="mt-4 text-sm text-foreground/90">"{x.q}"</p>
            <div className="mt-6 text-sm">
              <div className="font-medium">{x.a}</div>
              <div className="text-muted-foreground">{x.r}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="glass shadow-elegant relative overflow-hidden rounded-3xl p-12 text-center">
        <div className="bg-gradient-primary absolute inset-0 -z-10 opacity-20" />
        <h2 className="font-display text-4xl font-semibold md:text-5xl">Verify anything. In seconds.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Join thousands of journalists and researchers using Veritas to keep the information ecosystem honest.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg" className="bg-gradient-primary shadow-glow"><Link to="/register">Get started free</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/app">View dashboard</Link></Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="bg-gradient-primary flex h-8 w-8 items-center justify-center rounded-lg"><ShieldCheck className="h-4 w-4 text-primary-foreground" /></div>
            <span className="font-display font-semibold">Veritas</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Explainable AI for a more honest internet.</p>
        </div>
        {[
          { h: "Product", i: ["Features", "Demo", "Pricing", "API"] },
          { h: "Company", i: ["About", "Careers", "Press", "Contact"] },
          { h: "Legal", i: ["Privacy", "Terms", "Security", "Cookies"] },
        ].map((c) => (
          <div key={c.h}>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.h}</div>
            <ul className="mt-3 space-y-2 text-sm">
              {c.i.map((x) => <li key={x}><a href="#" className="hover:text-foreground text-muted-foreground">{x}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
        © 2026 Veritas AI. All rights reserved.
      </div>
    </footer>
  );
}
