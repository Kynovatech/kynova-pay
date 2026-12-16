import { appConfig } from "@/config/env";
import { apiRequest } from "@/lib/api-client";
import { DEMO_INVOICES, DEMO_PAYMENT_LINKS } from "@/lib/demo-data";
import type { InvoiceItem, PaymentLinkItem } from "@/types/domain";

export interface MerchantService {
  getPaymentLinks(): Promise<PaymentLinkItem[]>;
  getInvoices(): Promise<InvoiceItem[]>;
}

export const merchantService: MerchantService = {
  async getPaymentLinks() {
    if (appConfig.isDemoMode) {
      return DEMO_PAYMENT_LINKS;
    }
    return apiRequest<PaymentLinkItem[]>("/merchants/payment-links");
  },

  async getInvoices() {
    if (appConfig.isDemoMode) {
      return DEMO_INVOICES;
    }
    return apiRequest<InvoiceItem[]>("/merchants/invoices");
  },
};
