import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ServicesProductPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>Kynova Services</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        Airtime, Data & Utility Bill Payments
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Fast, transparent everyday digital services—airtime, mobile data, electricity tokens, and
        cable renewals—with clear fee breakdowns.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard/services">
          <Button>Preview Digital Services</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">All Products</Button>
        </Link>
      </div>
    </div>
  );
}
