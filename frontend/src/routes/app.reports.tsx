import { createFileRoute } from "@tanstack/react-router";
import { Bookmark } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ClassificationBadge } from "@/components/classification-badge";
import { historyItems } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/app/reports")({
  head: () => ({ meta: [{ title: "Saved Reports — Veritas" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  const saved = historyItems.slice(0, 6);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Saved Reports</h1>
        <p className="text-sm text-muted-foreground">Bookmarked analyses ready to share or export.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {saved.map((h) => (
          <Card key={h.id} className="glass border-0 transition hover:-translate-y-1 hover:shadow-glow">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-start justify-between">
                <ClassificationBadge value={h.classification} />
                <Bookmark className="h-4 w-4 fill-accent text-accent" />
              </div>
              <div className="font-display text-lg font-semibold leading-snug">{h.title}</div>
              <div className="text-xs text-muted-foreground">{h.source} · {h.date}</div>
              <div className="flex items-center justify-between pt-2">
                <div>
                  <div className="font-display text-2xl font-semibold">{h.credibility}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">credibility</div>
                </div>
                <Button size="sm" variant="outline" onClick={() => toast.success("Report opened")}>View</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
