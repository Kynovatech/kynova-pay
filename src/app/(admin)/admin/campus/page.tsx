import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminCampusPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Institutional Campus Management</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="Institution & RADIUS provisioning managed server-side"
            description="Router credentials and RADIUS shared secrets remain strictly on the backend."
          />
        </CardContent>
      </Card>
    </div>
  );
}
