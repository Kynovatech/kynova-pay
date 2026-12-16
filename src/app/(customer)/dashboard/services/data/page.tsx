import { ServicePurchaseView } from "@/components/dashboard/service-purchase-view";

export default function DataBundlesPage() {
  return (
    <ServicePurchaseView
      title="Mobile Data Bundles"
      description="Purchase daily, weekly, and monthly data plans with instant delivery."
      targetLabel="Recipient Phone Number"
      targetPlaceholder="e.g. 0803 123 4567"
      providers={["MTN Data", "Airtel Data", "Glo Data", "9mobile Data"]}
      presets={[
        { label: "1.5GB • ₦1,000", amountNaira: 1000 },
        { label: "4.5GB • ₦2,500", amountNaira: 2500 },
        { label: "10GB • ₦4,500", amountNaira: 4500 },
        { label: "25GB • ₦9,000", amountNaira: 9000 },
      ]}
    />
  );
}
