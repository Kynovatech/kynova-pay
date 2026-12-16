import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function CampusProductPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge variant="gold">Kynova Campus</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        Institutional Wi-Fi & Digital Student Services
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Seamless campus connectivity plans, automated subscription management, and student-focused
        digital services engineered for Nigerian universities and colleges.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard/campus">
          <Button>Preview Campus Network</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">All Products</Button>
        </Link>
      </div>
    </div>
  );
}
