import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KynovaLoader } from "@/components/brand/kynova-loader";
import { KynovaMark } from "@/components/brand/kynova-mark";
import { WalletBalanceCard } from "@/components/dashboard/wallet-balance-card";
import { AnimatedTabs } from "@/components/ui/animated-tabs";
import { DemoBanner } from "@/components/ui/demo-banner";
import { DEMO_WALLET } from "@/lib/demo-data";

describe("Core UI Components", () => {
  it("keeps DemoBanner hidden in live presentation mode", () => {
    const { container } = render(<DemoBanner />);
    expect(container.firstChild).toBeNull();
  });

  it("renders WalletBalanceCard with live balance and Kynova Pay label", () => {
    render(<WalletBalanceCard wallet={DEMO_WALLET} />);
    expect(screen.getByText("Balance")).toBeInTheDocument();
    expect(screen.getByText("Kynova Pay")).toBeInTheDocument();
    expect(screen.getByText("₦0.00")).toBeInTheDocument();
  });

  it("switches AnimatedTabs content", () => {
    render(
      <AnimatedTabs
        tabs={[
          { id: "a", label: "Tab A", content: <div>Content A</div> },
          { id: "b", label: "Tab B", content: <div>Content B</div> },
        ]}
      />
    );
    expect(screen.getByText("Content A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Tab B" }));
    expect(screen.getByText("Content B")).toBeInTheDocument();
  });

  it("renders KynovaMark and KynovaLoader with accessible status", () => {
    const { container } = render(<KynovaMark mode="loading" size="lg" />);
    expect(container.querySelector("svg")).toBeInTheDocument();

    render(<KynovaLoader label="Loading Kynova..." sublabel="Please wait" />);
    expect(screen.getByRole("status", { name: "Loading Kynova..." })).toBeInTheDocument();
    expect(screen.getByText("Please wait")).toBeInTheDocument();
  });
});
