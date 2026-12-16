import { z } from "zod";

export const fundWalletSchema = z.object({
  amountNaira: z
    .number({ error: "Enter a valid amount." })
    .min(100, "Minimum funding amount is ₦100.")
    .max(5_000_000, "Single transaction limit is ₦5,000,000."),
  channel: z.enum(["BANK_TRANSFER", "CARD", "USSD"]),
});

export const sendPaymentSchema = z.object({
  recipient: z.string().min(3, "Enter a valid recipient tag, email, or account reference."),
  amountNaira: z
    .number({ error: "Enter a valid amount." })
    .min(50, "Minimum payment amount is ₦50.")
    .max(5_000_000, "Single transaction limit is ₦5,000,000."),
  narration: z.string().max(120, "Narration cannot exceed 120 characters.").optional(),
});

export type FundWalletFormValues = z.infer<typeof fundWalletSchema>;
export type SendPaymentFormValues = z.infer<typeof sendPaymentSchema>;
