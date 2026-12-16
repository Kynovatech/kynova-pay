import { appConfig } from "@/config/env";
import { apiRequest } from "@/lib/api-client";
import { DEMO_DIGITAL_SERVICES, DEMO_TRANSACTIONS, DEMO_WALLET } from "@/lib/demo-data";
import type { DigitalServiceItem, TransactionRecord, WalletAccount } from "@/types/domain";

export interface WalletService {
  getWallet(): Promise<WalletAccount>;
  getTransactions(): Promise<TransactionRecord[]>;
  getDigitalServices(): Promise<DigitalServiceItem[]>;
}

export const walletService: WalletService = {
  async getWallet() {
    if (appConfig.isDemoMode) {
      return DEMO_WALLET;
    }
    return apiRequest<WalletAccount>("/wallet");
  },

  async getTransactions() {
    if (appConfig.isDemoMode) {
      return DEMO_TRANSACTIONS;
    }
    return apiRequest<TransactionRecord[]>("/transactions");
  },

  async getDigitalServices() {
    if (appConfig.isDemoMode) {
      return DEMO_DIGITAL_SERVICES;
    }
    return apiRequest<DigitalServiceItem[]>("/services/catalog");
  },
};
