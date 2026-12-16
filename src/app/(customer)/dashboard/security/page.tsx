import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-purple" />
            Security & Session Controls
          </CardTitle>
          <CardDescription>
            Manage two-factor authentication, transaction PINs, and active sessions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div>
              <p className="font-semibold text-slate-900">Multi-Factor Authentication (MFA)</p>
              <p className="text-xs text-slate-500">Required for high-value transfers once live.</p>
            </div>
            <Badge variant="secondary">Planned (Milestone 2)</Badge>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div>
              <p className="font-semibold text-slate-900">Session Management</p>
              <p className="text-xs text-slate-500">HttpOnly rotating refresh tokens backed by Redis.</p>
            </div>
            <Badge variant="secondary">Backend Ready</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
