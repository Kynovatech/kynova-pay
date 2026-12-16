import { ServicePurchaseView } from "@/components/dashboard/service-purchase-view";

export default function BillsPage() {
  return (
    <ServicePurchaseView
      title="Utility & Bill Payments"
      description="Pay prepaid electricity, postpaid meters, and approved cable TV bills."
      targetLabel="Meter / Smartcard Number"
      targetPlaceholder="e.g. 4512 9087 221"
      providers={["EKEDC", "IKEDC", "AEDC", "DStv / GOtv"]}
      presets={[
        { label: "₦2,500", amountNaira: 2500 },
        { label: "₦5,000", amountNaira: 5000 },
        { label: "₦10,000", amountNaira: 10000 },
        { label: "₦25,000", amountNaira: 25000 },
      ]}
    />
  );
}
