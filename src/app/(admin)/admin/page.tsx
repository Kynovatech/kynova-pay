import { ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <DemoBanner context="Admin Console Foundation — Backend RBAC, MFA step-up, and immutable audit logging are mandatory before production access." />
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <ShieldAlert className="h-6 w-6 text-brand-purple" />
              Kynova Pay Administration
            </CardTitle>
            <Badge variant="warning">RBAC Backend Required</Badge>
          </div>
          <CardDescription>
            Operations, compliance, merchant oversight, campus provisioning, and audit log review.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          All administrative actions in production are enforced server-side via role-based access
          control and recorded in an append-only audit trail.
        </CardContent>
      </Card>
    </div>
  );
}
