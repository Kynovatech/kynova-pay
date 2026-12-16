import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Customer Directory & KYC Oversight</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="Customer directory requires live admin API"
            description="Customer PII and KYC tier records are restricted to authenticated Admin/Compliance roles on the NestJS backend."
          />
        </CardContent>
      </Card>
    </div>
  );
}
