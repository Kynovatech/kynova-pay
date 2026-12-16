import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function ProductDetailTemplate({
  badge,
  title,
  summary,
  demoHref,
}: {
  badge: string;
  title: string;
  summary: string;
  demoHref: string;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>{badge}</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">{summary}</p>
      <div className="mt-8 flex gap-3">
        <Link href={demoHref}>
          <Button>Preview in Demo Workspace</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">All Products</Button>
        </Link>
      </div>
    </div>
  );
}

export default function WalletProductPage() {
  return (
    <ProductDetailTemplate
      badge="Kynova Wallet"
      title="Clear, ledger-backed personal accounts"
      summary="Track available and pending balances separately, review every transaction reference, and manage your funds with transparency."
      demoHref="/dashboard/wallet"
    />
  );
}
