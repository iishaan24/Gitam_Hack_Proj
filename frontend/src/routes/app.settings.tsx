import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Copy, Eye, EyeOff } from "lucide-react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — Veritas" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [dark, setDark] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const apiKey = "vk_live_a1b2c3d4e5f6g7h8i9j0k1l2";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile, preferences, and API keys.</p>
      </div>

      <Card className="glass border-0">
        <CardHeader><CardTitle className="font-display">Profile</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16"><AvatarFallback className="bg-gradient-primary text-primary-foreground text-lg">JD</AvatarFallback></Avatar>
            <Button variant="outline" size="sm">Change avatar</Button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label>Full name</Label><Input defaultValue="Jane Doe" className="bg-muted/40" /></div>
            <div className="space-y-2"><Label>Email</Label><Input defaultValue="jane@veritas.ai" className="bg-muted/40" /></div>
          </div>
          <Button className="bg-gradient-primary shadow-glow" onClick={() => toast.success("Profile saved")}>Save changes</Button>
        </CardContent>
      </Card>

      <Card className="glass border-0">
        <CardHeader><CardTitle className="font-display">Preferences</CardTitle></CardHeader>
        <CardContent className="divide-border/50 divide-y">
          <Row label="Dark mode" hint="Optimized futuristic dark theme." value={dark} onChange={setDark} />
          <Row label="Email alerts" hint="Get notified when saved sources publish flagged content." value={emailAlerts} onChange={setEmailAlerts} />
          <Row label="Reduced motion" hint="Minimize animations across the app." value={reducedMotion} onChange={setReducedMotion} />
        </CardContent>
      </Card>

      <Card className="glass border-0">
        <CardHeader><CardTitle className="font-display">API Keys</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Live key</Label>
            <div className="mt-2 flex gap-2">
              <Input readOnly value={showKey ? apiKey : apiKey.replace(/./g, "•")} className="font-mono bg-muted/40" />
              <Button variant="outline" size="icon" onClick={() => setShowKey((s) => !s)}>{showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
              <Button variant="outline" size="icon" onClick={() => { navigator.clipboard?.writeText(apiKey); toast.success("Copied"); }}><Copy className="h-4 w-4" /></Button>
            </div>
          </div>
          <Button variant="outline" onClick={() => toast.success("New key generated")}>Rotate key</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, hint, value, onChange }: { label: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-4">
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{hint}</div>
      </div>
      <Switch checked={value} onCheckedChange={onChange} />
    </div>
  );
}
