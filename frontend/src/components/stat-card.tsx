import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  accent?: "primary" | "success" | "destructive" | "warning" | "accent";
  index?: number;
}

const accentMap = {
  primary: "from-primary/25 to-primary/0 text-primary",
  success: "from-success/25 to-success/0 text-success",
  destructive: "from-destructive/25 to-destructive/0 text-destructive",
  warning: "from-warning/25 to-warning/0 text-warning",
  accent: "from-accent/25 to-accent/0 text-accent",
};

export function StatCard({ label, value, icon, delta, trend = "neutral", accent = "primary", index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      className="glass relative overflow-hidden rounded-2xl p-5"
    >
      <div className={cn("pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br blur-2xl opacity-70", accentMap[accent])} />
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 font-display text-3xl font-semibold">{value}</div>
        </div>
        {icon && <div className={cn("rounded-xl bg-muted/60 p-2", accentMap[accent].split(" ").pop())}>{icon}</div>}
      </div>
      {delta && (
        <div className={cn("mt-3 text-xs", trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground")}>
          {delta}
        </div>
      )}
    </motion.div>
  );
}
