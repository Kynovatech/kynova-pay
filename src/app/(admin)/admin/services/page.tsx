import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Digital Services & Aggregator Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="Service catalog management pending backend"
            description="Configure airtime, data, and utility provider routing once backend services are deployed."
          />
        </CardContent>
      </Card>
    </div>
  );
}
