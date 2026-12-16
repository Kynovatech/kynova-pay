import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminMerchantsPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Merchant Approvals & Risk</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="Merchant onboarding queue pending backend"
            description="Merchant KYB review and settlement controls will connect to the NestJS MerchantsModule."
          />
        </CardContent>
      </Card>
    </div>
  );
}
