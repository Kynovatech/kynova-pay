import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { formatDateTime } from "@/lib/utils";
import { campusService } from "@/services/campus.service";

export default async function CampusSubscriptionsPage() {
  const subscriptions = await campusService.getSubscriptions();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-brand-navy">Campus Subscriptions</h2>
        <Link href="/dashboard/campus">
          <Button variant="outline" size="sm">
            Browse Plans
          </Button>
        </Link>
      </div>
      <div className="grid gap-4">
        {subscriptions.map((sub) => (
          <Card key={sub.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{sub.planName}</CardTitle>
                <CardDescription>{sub.institutionName}</CardDescription>
              </div>
              <Badge variant="success">{sub.status}</Badge>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-6 text-sm text-slate-600">
              <span>
                Access Code: <strong className="font-mono text-slate-900">{sub.accessCodePreview}</strong>
              </span>
              <span>Expires: {formatDateTime(sub.expiresAt)}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
