import { describe, expect, it } from "vitest";
import { formatNairaFromKobo } from "@/lib/utils";
import { loginSchema, registerSchema, resetPasswordSchema } from "@/schemas/auth";
import { fundWalletSchema } from "@/schemas/wallet";

describe("formatNairaFromKobo", () => {
  it("formats integer kobo values into NGN currency", () => {
    expect(formatNairaFromKobo(148_500_00)).toContain("148,500.00");
    expect(formatNairaFromKobo(0)).toContain("0.00");
  });
});

describe("validation schemas", () => {
  it("validates login credentials with email or Nigerian phone", () => {
    expect(loginSchema.safeParse({ identifier: "user@kynovapay.com", password: "Password123" }).success).toBe(true);
    expect(loginSchema.safeParse({ identifier: "08012345678", password: "Password123" }).success).toBe(true);
    expect(loginSchema.safeParse({ identifier: "bad", password: "123" }).success).toBe(false);
  });

  it("validates registration with Nigerian and international phone formats", () => {
    const base = {
      firstName: "Amina",
      lastName: "Bello",
      email: "amina@example.com",
      password: "Password123",
      confirmPassword: "Password123",
      acceptTerms: true,
    };
    expect(registerSchema.safeParse({ ...base, phone: "08012345678" }).success).toBe(true);
    expect(registerSchema.safeParse({ ...base, phone: "+447911123456" }).success).toBe(true);
    expect(registerSchema.safeParse({ ...base, phone: "12345" }).success).toBe(false);
  });

  it("validates password reset schema", () => {
    expect(
      resetPasswordSchema.safeParse({
        code: "123456",
        password: "Password123",
        confirmPassword: "Password123",
      }).success
    ).toBe(true);
  });

  it("enforces minimum funding amount", () => {
    expect(fundWalletSchema.safeParse({ amountNaira: 50, channel: "BANK_TRANSFER" }).success).toBe(false);
    expect(fundWalletSchema.safeParse({ amountNaira: 5000, channel: "BANK_TRANSFER" }).success).toBe(true);
  });
});
