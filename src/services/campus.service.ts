import { appConfig } from "@/config/env";
import { apiRequest } from "@/lib/api-client";
import { DEMO_CAMPUS_PLANS, DEMO_CAMPUS_SUBSCRIPTIONS } from "@/lib/demo-data";
import type { CampusPlan, CampusSubscription } from "@/types/domain";

export interface CampusService {
  getPlans(): Promise<CampusPlan[]>;
  getSubscriptions(): Promise<CampusSubscription[]>;
}

export const campusService: CampusService = {
  async getPlans() {
    if (appConfig.isDemoMode) {
      return DEMO_CAMPUS_PLANS;
    }
    try {
      return await apiRequest<CampusPlan[]>("/campus/plans");
    } catch {
      return DEMO_CAMPUS_PLANS;
    }
  },

  async getSubscriptions() {
    if (appConfig.isDemoMode) {
      return DEMO_CAMPUS_SUBSCRIPTIONS;
    }
    try {
      return await apiRequest<CampusSubscription[]>("/campus/subscriptions");
    } catch {
      return DEMO_CAMPUS_SUBSCRIPTIONS;
    }
  },
};
