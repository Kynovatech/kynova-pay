import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { formatDateTime, formatNairaFromKobo } from "@/lib/utils";
import { merchantService } from "@/services/merchant.service";

export default async function BusinessInvoicesPage() {
  const invoices = await merchantService.getInvoices();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <h2 className="text-2xl font-bold text-brand-navy">Invoices</h2>
      <div className="grid gap-4">
        {invoices.map((inv) => (
          <Card key={inv.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base">
                {inv.invoiceNumber} — {inv.customerName}
              </CardTitle>
              <Badge variant={inv.status === "PAID" ? "success" : "warning"}>{inv.status}</Badge>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between text-sm text-slate-600">
              <span className="font-mono font-semibold text-brand-navy">
                {formatNairaFromKobo(inv.amountKobo)}
              </span>
              <span>Due: {formatDateTime(inv.dueDate)}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
