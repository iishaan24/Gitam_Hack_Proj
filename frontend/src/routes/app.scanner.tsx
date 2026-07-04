import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Globe, Lock, Shield, Building2, MapPin, Server, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { analysisService } from "@/services/analysis";

export const Route = createFileRoute("/app/scanner")({
  head: () => ({ meta: [{ title: "URL Scanner — Veritas" }] }),
  component: ScannerPage,
});

function ScannerPage() {
  const [url, setUrl] = useState("");
  const mutation = useMutation({ mutationFn: () => analysisService.scanUrl(url) });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">URL Scanner</h1>
        <p className="text-sm text-muted-foreground">Check a website's reputation, SSL, domain age, publisher, and DNS.</p>
      </div>

      <Card className="glass border-0">
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row">
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" className="flex-1 bg-muted/40" />
          <Button onClick={() => mutation.mutate()} disabled={!url || mutation.isPending} className="bg-gradient-primary shadow-glow">
            {mutation.isPending ? "Scanning…" : "Scan URL"}
          </Button>
        </CardContent>
      </Card>

      {mutation.data && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="glass border-0 lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display">{mutation.data.url}</CardTitle>
              <Badge variant="outline" className="text-success border-success/30 bg-success/15">{mutation.data.reputation}</Badge>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-3">
              <InfoRow icon={<Lock className="h-4 w-4" />} label="HTTPS" value={mutation.data.https ? "Enabled" : "Disabled"} good={mutation.data.https} />
              <InfoRow icon={<Shield className="h-4 w-4" />} label="SSL Issuer" value={mutation.data.ssl.issuer} />
              <InfoRow icon={<Globe className="h-4 w-4" />} label="Domain Age" value={mutation.data.domainAge} />
              <InfoRow icon={<Building2 className="h-4 w-4" />} label="Publisher" value={mutation.data.publisher} />
              <InfoRow icon={<MapPin className="h-4 w-4" />} label="Country" value={mutation.data.country} />
              <InfoRow icon={<Shield className="h-4 w-4" />} label="SSL Valid To" value={mutation.data.ssl.validTo} />
            </CardContent>
          </Card>

          <Card className="glass border-0">
            <CardHeader><CardTitle className="font-display text-base">Reputation Score</CardTitle></CardHeader>
            <CardContent>
              <div className="gradient-text font-display text-6xl font-semibold">{mutation.data.reputationScore}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">out of 100</div>
            </CardContent>
          </Card>

          <Card className="glass border-0 lg:col-span-2">
            <CardHeader><CardTitle className="font-display text-base">DNS Information</CardTitle></CardHeader>
            <CardContent>
              <div className="divide-border/50 divide-y">
                {mutation.data.dns.map((d: { type: string; value: string }) => (
                  <div key={d.type} className="flex items-center justify-between py-2 text-sm">
                    <div className="flex items-center gap-2"><Server className="h-4 w-4 text-muted-foreground" /><Badge variant="secondary">{d.type}</Badge></div>
                    <span className="font-mono text-xs">{d.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-0">
            <CardHeader><CardTitle className="font-display text-base">Suspicious Indicators</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {mutation.data.indicators.map((ind: { label: string; risk: "low" | "medium" | "high" }) => (
                <div key={ind.label} className="flex items-start gap-2 text-sm">
                  {ind.risk === "low" ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" /> : <AlertTriangle className="mt-0.5 h-4 w-4 text-warning" />}
                  <span>{ind.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}

function InfoRow({ icon, label, value, good }: { icon: React.ReactNode; label: string; value: string; good?: boolean }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="mb-1 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">{icon}{label}</div>
      <div className={`text-sm font-medium ${good ? "text-success" : ""}`}>{value}</div>
    </div>
  );
}
