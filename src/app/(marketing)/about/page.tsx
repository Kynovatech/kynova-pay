import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>Kynova Technologies Enterprise</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        About Kynova Pay
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Kynova Pay is a Nigeria-first financial and digital services ecosystem built by Kynova
        Technologies Enterprise. Our mission is to combine premium financial technology with
        accessible everyday services for individuals, students, merchants, and institutions.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Our Tagline</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Beyond Payments. Powering Possibilities.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Our Slogan</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Innovation Beyond Boundaries — Innovate • Build • Grow.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
