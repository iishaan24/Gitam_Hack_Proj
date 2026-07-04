import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Veritas" }, { name: "description", content: "Sign in to your Veritas account." }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue analyzing news."
      footer={<>Don't have an account? <Link to="/register" className="text-accent hover:underline">Create one</Link></>}
    >
      <form onSubmit={(e) => { e.preventDefault(); setLoading(true); setTimeout(() => { toast.success("Signed in"); navigate({ to: "/app" }); }, 700); }} className="space-y-4">
        <div className="space-y-2"><Label>Email</Label><Input type="email" required placeholder="you@example.com" /></div>
        <div className="space-y-2">
          <div className="flex items-center justify-between"><Label>Password</Label><Link to="/forgot-password" className="text-xs text-muted-foreground hover:text-accent">Forgot?</Link></div>
          <Input type="password" required placeholder="••••••••" />
        </div>
        <Button type="submit" disabled={loading} className="bg-gradient-primary shadow-glow w-full">{loading ? "Signing in…" : "Sign in"}</Button>
      </form>
    </AuthShell>
  );
}
