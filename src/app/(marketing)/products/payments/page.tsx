import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function PaymentsProductPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>Kynova Payments</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        QR, Transfer & Merchant Payment Collection
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Built with idempotent request handling and verified payment partner webhooks to ensure
        every collection is accurately reconciled.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard/payments">
          <Button>Preview Payments</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">All Products</Button>
        </Link>
      </div>
    </div>
  );
}
