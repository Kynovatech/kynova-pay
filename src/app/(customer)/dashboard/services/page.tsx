import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { formatNairaFromKobo } from "@/lib/utils";
import { walletService } from "@/services/wallet.service";

export default async function ServicesPage() {
  const services = await walletService.getDigitalServices();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <div>
        <h2 className="text-2xl font-bold text-brand-navy">Kynova Digital Services</h2>
        <p className="text-sm text-slate-500">
          Airtime, mobile data, electricity, and approved utility services.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <Card key={service.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge>{service.category}</Badge>
                <Badge variant="success">Available</Badge>
              </div>
              <CardTitle className="mt-2">{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Min: <strong className="font-mono text-slate-900">{formatNairaFromKobo(service.minAmountKobo)}</strong>
              </span>
              <Button size="sm" variant="outline" disabled title="Live service vend requires backend aggregator">
                Requires Live Backend
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
