import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, Search, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ClassificationBadge } from "@/components/classification-badge";
import { analysisService } from "@/services/analysis";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import type { Classification } from "@/lib/mock-data";

export const Route = createFileRoute("/app/history")({
  head: () => ({ meta: [{ title: "History — Veritas" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const { data, isLoading } = useQuery({ queryKey: ["history"], queryFn: () => analysisService.history() });
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Classification | "all">("all");
  const [deleted, setDeleted] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return (data ?? [])
      .filter((h) => !deleted.has(h.id))
      .filter((h) => (filter === "all" ? true : h.classification === filter))
      .filter((h) => h.title.toLowerCase().includes(q.toLowerCase()) || h.source.toLowerCase().includes(q.toLowerCase()));
  }, [data, q, filter, deleted]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-semibold">History</h1>
          <p className="text-sm text-muted-foreground">All past analyses.</p>
        </div>
        <Button variant="outline" onClick={() => toast.success("Exported CSV")}><Download className="mr-2 h-4 w-4" />Export</Button>
      </div>

      <Card className="glass border-0">
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or source…" className="bg-muted/40 pl-9" />
          </div>
          <Select value={filter} onValueChange={(v) => setFilter(v as Classification | "all")}>
            <SelectTrigger className="w-full md:w-48 bg-muted/40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All classifications</SelectItem>
              <SelectItem value="real">Real</SelectItem>
              <SelectItem value="fake">Fake</SelectItem>
              <SelectItem value="misleading">Misleading</SelectItem>
              <SelectItem value="mixed">Mixed</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {isLoading && Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
        {filtered.map((h) => (
          <Card key={h.id} className="glass border-0 transition hover:-translate-y-0.5">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <div className="truncate font-medium">{h.title}</div>
                <div className="text-xs text-muted-foreground">{h.source} · {h.date}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="font-display text-xl font-semibold">{h.credibility}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">score</div>
                </div>
                <ClassificationBadge value={h.classification} />
                <Button variant="ghost" size="icon" onClick={() => { setDeleted((s) => new Set(s).add(h.id)); toast.success("Deleted"); }}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {!isLoading && filtered.length === 0 && (
          <div className="glass rounded-2xl p-10 text-center text-sm text-muted-foreground">No results.</div>
        )}
      </div>
    </div>
  );
}
