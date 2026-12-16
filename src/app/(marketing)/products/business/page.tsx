import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function BusinessProductPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>Kynova Business</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        Merchant Collection, Payment Links & Invoicing
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Equip your business with shareable payment links, structured invoicing, and clear
        settlement reporting.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/business">
          <Button>Preview Merchant Portal</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">All Products</Button>
        </Link>
      </div>
    </div>
  );
}
