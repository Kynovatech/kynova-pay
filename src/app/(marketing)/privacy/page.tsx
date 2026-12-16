import { Badge } from "@/components/ui/badge";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge variant="secondary">Legal & Data Protection</Badge>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy">
        Privacy Policy (Draft Framework)
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Kynova Technologies Enterprise is committed to protecting personal data in alignment with
        the Nigeria Data Protection Act (NDPA, 2023). This Milestone 1 placeholder outlines our
        data minimization and security principles; final legal text requires qualified Nigerian
        legal and compliance review prior to production launch.
      </p>
    </div>
  );
}
