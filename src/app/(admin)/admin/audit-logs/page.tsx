import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminAuditLogsPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Immutable Audit Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="Audit log stream pending backend"
            description="Append-only security and financial audit events will stream from PostgreSQL audit_logs."
          />
        </CardContent>
      </Card>
    </div>
  );
}
