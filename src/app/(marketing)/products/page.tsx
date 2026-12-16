import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const products = [
  { name: "Kynova Wallet", href: "/products/wallet", desc: "Personal financial account with available/pending balance clarity." },
  { name: "Kynova Payments", href: "/products/payments", desc: "QR payments, checkout links, and verified settlement." },
  { name: "Kynova Campus", href: "/products/campus", desc: "Institutional Wi-Fi subscriptions and digital student services." },
  { name: "Kynova Services", href: "/products/services", desc: "Airtime, mobile data, electricity, and utility bill payments." },
  { name: "Kynova Business", href: "/products/business", desc: "Merchant tools, invoicing, payment links, and reporting." },
];

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>Product Ecosystem</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        Kynova Pay Products
      </h1>
      <p className="mt-3 max-w-2xl text-base text-slate-600">
        Explore the interconnected modules that make up the Kynova Pay ecosystem.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Card key={p.href}>
            <CardHeader>
              <CardTitle>{p.name}</CardTitle>
              <CardDescription>{p.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href={p.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple hover:underline"
              >
                View details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
