import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Classification } from "@/lib/mock-data";

const map: Record<Classification, { label: string; className: string }> = {
  real: { label: "Real", className: "bg-success/15 text-success border-success/30" },
  fake: { label: "Fake", className: "bg-destructive/15 text-destructive border-destructive/30" },
  misleading: { label: "Misleading", className: "bg-warning/15 text-warning border-warning/30" },
  mixed: { label: "Mixed", className: "bg-accent/15 text-accent border-accent/30" },
};

export function ClassificationBadge({ value, className }: { value: Classification; className?: string }) {
  const m = map[value];
  return <Badge variant="outline" className={cn("rounded-full px-3 py-1 font-medium", m.className, className)}>{m.label}</Badge>;
}
