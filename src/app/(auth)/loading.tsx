import { KynovaLoader } from "@/components/brand/kynova-loader";

export default function AuthLoading() {
  return (
    <KynovaLoader
      label="Preparing secure sign-in..."
      sublabel="Verifying session environment"
      size="lg"
    />
  );
}
