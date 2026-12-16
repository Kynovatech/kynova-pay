import { KynovaLoader } from "@/components/brand/kynova-loader";

export default function RootLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0F0A1F] via-[#170E33] to-brand-navy px-4 text-white">
      <KynovaLoader
        label="Loading Kynova Pay..."
        sublabel="Beyond Payments. Powering Possibilities."
        size="xl"
        className="[&_p:first-child]:text-white [&_p:last-child]:text-slate-300"
      />
    </div>
  );
}
