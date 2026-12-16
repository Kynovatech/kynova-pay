import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PasswordInput } from "@/components/ui/password-input";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import VerifyPage from "@/app/(auth)/auth/verify/page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/auth/verify",
}));

describe("Stage 02 Authentication & Onboarding UI", () => {
  it("toggles password visibility and displays strength meter", () => {
    render(<PasswordInput placeholder="Password" showStrength valueForStrength="Kynova2026!" />);
    const input = screen.getByPlaceholderText("Password") as HTMLInputElement;
    expect(input.type).toBe("password");
    expect(screen.getByText("Strong")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input.type).toBe("text");
  });

  it("supports 6-digit OTP paste and auto-fills digits", () => {
    render(<VerifyPage />);
    const firstDigit = screen.getByLabelText("Digit 1") as HTMLInputElement;
    fireEvent.paste(firstDigit, {
      clipboardData: { getData: () => "123456" },
    });
    expect(firstDigit.value).toBe("1");
    expect((screen.getByLabelText("Digit 6") as HTMLInputElement).value).toBe("6");
  });

  it("navigates forward and backward across onboarding screens", async () => {
    render(<OnboardingFlow />);
    expect(screen.getByText("Welcome to Kynova Pay")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Next/i }));
    expect(await screen.findByText("Your Wallet")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Previous/i }));
    expect(await screen.findByText("Welcome to Kynova Pay")).toBeInTheDocument();
  });
});
