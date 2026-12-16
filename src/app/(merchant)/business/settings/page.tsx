import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function BusinessSettingsPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Business Settings</CardTitle>
          <CardDescription>Merchant profile, payout bank configuration, and team roles.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-sm">
          <span>Settlement Bank Verification</span>
          <Badge variant="secondary">Requires Live Backend</Badge>
        </CardContent>
      </Card>
    </div>
  );
}
