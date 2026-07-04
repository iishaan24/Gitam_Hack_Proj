import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — Veritas" }, { name: "description", content: "Reset your Veritas password." }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell
      title="Reset password"
      subtitle={sent ? "Check your inbox for a reset link." : "We'll email you a link to reset your password."}
      footer={<Link to="/login" className="text-accent hover:underline">Back to sign in</Link>}
    >
      {!sent && (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); toast.success("Reset link sent"); }} className="space-y-4">
          <div className="space-y-2"><Label>Email</Label><Input type="email" required placeholder="you@example.com" /></div>
          <Button type="submit" className="bg-gradient-primary shadow-glow w-full">Send reset link</Button>
        </form>
      )}
    </AuthShell>
  );
}
