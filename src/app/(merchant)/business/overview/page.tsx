import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { formatNairaFromKobo } from "@/lib/utils";

export default function BusinessOverviewPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <h2 className="text-2xl font-bold text-brand-navy">Merchant Overview</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">Cleared Collections</CardTitle>
          </CardHeader>
          <CardContent className="font-mono text-2xl font-bold text-brand-navy">
            {formatNairaFromKobo(420_000_00)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">Pending Settlement</CardTitle>
          </CardHeader>
          <CardContent className="font-mono text-2xl font-bold text-brand-gold">
            {formatNairaFromKobo(85_000_00)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">Active Payment Links</CardTitle>
          </CardHeader>
          <CardContent className="font-mono text-2xl font-bold text-brand-purple">2</CardContent>
        </Card>
      </div>
    </div>
  );
}
