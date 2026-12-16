import { Badge } from "@/components/ui/badge";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge variant="secondary">Legal</Badge>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy">
        Terms of Service (Draft Framework)
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        These draft terms govern preview access to the Kynova Pay web platform. Live financial
        services, wallet accounts, and payment processing will be governed by finalized terms
        reviewed by qualified legal counsel and subject to applicable Central Bank of Nigeria (CBN)
        and partner requirements.
      </p>
    </div>
  );
}
