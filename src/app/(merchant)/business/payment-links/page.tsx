import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { formatNairaFromKobo } from "@/lib/utils";
import { merchantService } from "@/services/merchant.service";

export default async function BusinessPaymentLinksPage() {
  const links = await merchantService.getPaymentLinks();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <h2 className="text-2xl font-bold text-brand-navy">Payment Links</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {links.map((link) => (
          <Card key={link.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{link.title}</CardTitle>
                <CardDescription className="font-mono text-xs">/pay/{link.slug}</CardDescription>
              </div>
              <Badge variant="success">{link.status}</Badge>
            </CardHeader>
            <CardContent className="font-mono text-lg font-bold text-brand-navy">
              {link.amountKobo ? formatNairaFromKobo(link.amountKobo) : "Flexible Amount"}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
