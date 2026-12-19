import { appConfig } from "@/config/env";
import { apiRequest } from "@/lib/api-client";
import { DEMO_DIGITAL_SERVICES, DEMO_WALLET } from "@/lib/demo-data";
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
    try {
      return await apiRequest<WalletAccount>("/wallet");
    } catch {
      return DEMO_WALLET;
    }
  },

  async getTransactions() {
    if (appConfig.isDemoMode) {
      return [];
    }
    try {
      return await apiRequest<TransactionRecord[]>("/transactions");
    } catch {
      return [];
    }
  },

  async getDigitalServices() {
    if (appConfig.isDemoMode) {
      return DEMO_DIGITAL_SERVICES;
    }
    try {
      return await apiRequest<DigitalServiceItem[]>("/services/catalog");
    } catch {
      return DEMO_DIGITAL_SERVICES;
    }
  },
};
