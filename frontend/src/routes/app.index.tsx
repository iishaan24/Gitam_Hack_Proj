import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FileText, AlertTriangle, ShieldCheck, Gauge, Activity, ArrowUpRight } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { ClassificationBadge } from "@/components/classification-badge";
import { analysisService } from "@/services/analysis";
import { historyItems } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — Veritas" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ["dashboard"], queryFn: () => analysisService.dashboard() });

  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
      </div>
    );
  }

  const { stats, weekly, breakdown } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Real-time overview of your fact-checking workspace.</p>
        </div>
        <Button asChild className="bg-gradient-primary shadow-glow"><Link to="/app/analyze">New analysis <ArrowUpRight className="ml-1 h-4 w-4" /></Link></Button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Total Articles" value={stats.total.toLocaleString()} icon={<FileText className="h-4 w-4" />} delta={`+${stats.weeklyDelta}% this week`} trend="up" index={0} />
        <StatCard label="Fake Articles" value={stats.fake.toLocaleString()} icon={<AlertTriangle className="h-4 w-4" />} accent="destructive" delta="+4.2% this week" trend="up" index={1} />
        <StatCard label="Real Articles" value={stats.real.toLocaleString()} icon={<ShieldCheck className="h-4 w-4" />} accent="success" delta="+6.8% this week" trend="up" index={2} />
        <StatCard label="Avg Credibility" value={`${stats.avgCredibility}%`} icon={<Gauge className="h-4 w-4" />} accent="accent" delta="Stable" index={3} />
        <StatCard label="Today's Analyses" value={stats.today} icon={<Activity className="h-4 w-4" />} accent="warning" delta="+12 vs yesterday" trend="up" index={4} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
          <Card className="glass border-0">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display">Weekly Analytics</CardTitle>
                <p className="text-xs text-muted-foreground">Analyses processed over the last 7 days</p>
              </div>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weekly}>
                  <defs>
                    <linearGradient id="colTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
                  <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="analyses" stroke="var(--color-primary)" fill="url(#colTotal)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle className="font-display">Classification</CardTitle>
              <p className="text-xs text-muted-foreground">All-time verdict breakdown</p>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={breakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={4}>
                    {breakdown.map((entry: { color: string }, i: number) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="glass border-0 lg:col-span-2">
          <CardHeader><CardTitle className="font-display">Fake vs Real (7d)</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weekly}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="real" stroke="var(--color-success)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="fake" stroke="var(--color-destructive)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardHeader>
            <CardTitle className="font-display">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {historyItems.slice(0, 5).map((h) => (
              <Link key={h.id} to="/app/analyze" className="glass flex items-start justify-between gap-3 rounded-xl p-3 transition hover:-translate-y-0.5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{h.title}</div>
                  <div className="text-xs text-muted-foreground">{h.source} · {h.date}</div>
                </div>
                <ClassificationBadge value={h.classification} />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
