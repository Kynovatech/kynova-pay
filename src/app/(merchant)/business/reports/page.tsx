import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function BusinessReportsPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Settlement & Revenue Reports</CardTitle>
          <CardDescription>Exportable CSV/PDF reconciliation statements.</CardDescription>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="Report generation activates with live ledger"
            description="Once the NestJS reporting and BullMQ export workers are connected, downloadable settlement reports will appear here."
          />
        </CardContent>
      </Card>
    </div>
  );
}
