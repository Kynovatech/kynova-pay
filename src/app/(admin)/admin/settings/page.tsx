import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Platform Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="System configuration pending backend"
            description="Feature flags, fee schedules, and compliance limits are managed via backend configuration."
          />
        </CardContent>
      </Card>
    </div>
  );
}
