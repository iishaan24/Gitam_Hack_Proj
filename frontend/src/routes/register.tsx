import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Veritas" }, { name: "description", content: "Create your Veritas account." }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell
      title="Create account"
      subtitle="Start analyzing articles in seconds."
      footer={<>Already have an account? <Link to="/login" className="text-accent hover:underline">Sign in</Link></>}
    >
      <form onSubmit={(e) => { e.preventDefault(); setLoading(true); setTimeout(() => { toast.success("Account created"); navigate({ to: "/app" }); }, 800); }} className="space-y-4">
        <div className="space-y-2"><Label>Full name</Label><Input required placeholder="Jane Doe" /></div>
        <div className="space-y-2"><Label>Email</Label><Input type="email" required placeholder="you@example.com" /></div>
        <div className="space-y-2"><Label>Password</Label><Input type="password" required placeholder="Min. 8 characters" /></div>
        <Button type="submit" disabled={loading} className="bg-gradient-primary shadow-glow w-full">{loading ? "Creating…" : "Create account"}</Button>
      </form>
    </AuthShell>
  );
}
