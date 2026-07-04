import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RiskMeterProps {
  score: number; // 0-100 credibility
  size?: number;
}

export function RiskMeter({ score, size = 200 }: RiskMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 80;
  const circ = Math.PI * radius; // half circle
  const dash = (clamped / 100) * circ;
  const color =
    clamped >= 75 ? "var(--color-success)" : clamped >= 50 ? "var(--color-warning)" : "var(--color-destructive)";
  const label = clamped >= 75 ? "Trustworthy" : clamped >= 50 ? "Caution" : "High Risk";

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <svg viewBox="0 0 200 120" className="w-full">
        <defs>
          <linearGradient id="riskGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--color-destructive)" />
            <stop offset="50%" stopColor="var(--color-warning)" />
            <stop offset="100%" stopColor="var(--color-success)" />
          </linearGradient>
        </defs>
        <path d="M20,110 A80,80 0 0 1 180,110" fill="none" stroke="var(--color-muted)" strokeWidth="14" strokeLinecap="round" />
        <motion.path
          d="M20,110 A80,80 0 0 1 180,110"
          fill="none"
          stroke="url(#riskGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </svg>
      <div className="-mt-10 text-center">
        <div className="font-display text-4xl font-semibold" style={{ color }}>{clamped}</div>
        <div className={cn("text-xs uppercase tracking-widest text-muted-foreground")}>{label}</div>
      </div>
    </div>
  );
}
