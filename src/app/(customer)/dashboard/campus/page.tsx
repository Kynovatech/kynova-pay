import Link from "next/link";
import { Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { formatNairaFromKobo } from "@/lib/utils";
import { campusService } from "@/services/campus.service";

export default async function CampusPage() {
  const [plans, subscriptions] = await Promise.all([
    campusService.getPlans(),
    campusService.getSubscriptions(),
  ]);

  return (
    <div className="space-y-6">
      <DemoBanner />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Kynova Campus Network</h2>
          <p className="text-sm text-slate-500">
            Institutional Wi-Fi plans and digital student connectivity.
          </p>
        </div>
        <Link href="/dashboard/campus/subscriptions">
          <Button variant="outline" size="sm">
            My Subscriptions ({subscriptions.length})
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.id} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Wifi className="h-5 w-5 text-brand-purple" />
                <Badge variant="gold">{plan.durationLabel}</Badge>
              </div>
              <CardTitle className="mt-3">{plan.planName}</CardTitle>
              <CardDescription>{plan.institutionName}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-xs text-slate-600">Speed: {plan.bandwidthLabel}</div>
              <div className="font-mono text-2xl font-bold text-brand-navy">
                {formatNairaFromKobo(plan.priceKobo)}
              </div>
              <Button className="w-full" variant="outline" disabled>
                Provisioning via Backend
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
