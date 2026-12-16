import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ngPhoneRegex = /^(\+234|0)[789][01]\d{8}$/;
const intlPhoneRegex = /^\+[1-9]\d{7,14}$/;

export function isValidPhone(value: string): boolean {
  const cleaned = value.replace(/\s+/g, "");
  return ngPhoneRegex.test(cleaned) || intlPhoneRegex.test(cleaned);
}

export function isValidIdentifier(value: string): boolean {
  const trimmed = value.trim();
  return emailRegex.test(trimmed) || isValidPhone(trimmed);
}

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(3, "Enter your email address or phone number.")
    .refine(isValidIdentifier, "Enter a valid email address or phone number."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  rememberDevice: z.boolean().optional(),
});

export const registerSchema = z
  .object({
    firstName: z.string().min(2, "First name must be at least 2 characters."),
    lastName: z.string().min(2, "Last name must be at least 2 characters."),
    email: z.string().email("Enter a valid email address."),
    phone: z
      .string()
      .refine(isValidPhone, "Enter a valid Nigerian (e.g. 08012345678) or international (+...) phone number."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Z]/, "Include at least one uppercase letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "You must accept the Terms of Service and Privacy Policy.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  identifier: z
    .string()
    .min(3, "Enter your email address or phone number.")
    .refine(isValidIdentifier, "Enter a valid email address or phone number."),
});

export const verifyOtpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter the 6-digit verification code."),
});

export const resetPasswordSchema = z
  .object({
    code: z.string().regex(/^\d{6}$/, "Enter the 6-digit recovery code."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Z]/, "Include at least one uppercase letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
