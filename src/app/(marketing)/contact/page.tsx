import { Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>Get in Touch</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy">
        Contact Kynova Technologies Enterprise
      </h1>
      <p className="mt-3 text-base text-slate-600">
        For institutional partnerships, merchant onboarding inquiries, or platform questions.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <Mail className="h-5 w-5 text-brand-purple" />
            <CardTitle className="mt-2">General & Partnerships</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            contact@kynovapay.com (Placeholder domain for Milestone 1 preview)
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <MapPin className="h-5 w-5 text-brand-purple" />
            <CardTitle className="mt-2">Primary Market</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Nigeria (with planned pan-African expansion)
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
