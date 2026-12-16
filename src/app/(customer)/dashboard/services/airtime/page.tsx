import { ServicePurchaseView } from "@/components/dashboard/service-purchase-view";

export default function AirtimePage() {
  return (
    <ServicePurchaseView
      title="Instant Airtime"
      description="Top up Nigerian mobile networks directly from your Kynova Wallet."
      targetLabel="Mobile Number"
      targetPlaceholder="e.g. 0803 123 4567"
      providers={["MTN", "Airtel", "Glo", "9mobile"]}
      presets={[
        { label: "₦500", amountNaira: 500 },
        { label: "₦1,000", amountNaira: 1000 },
        { label: "₦2,000", amountNaira: 2000 },
        { label: "₦5,000", amountNaira: 5000 },
      ]}
    />
  );
}
