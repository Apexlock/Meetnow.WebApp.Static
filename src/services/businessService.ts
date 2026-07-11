import { delay } from "@/lib/delay";
import type { Business } from "@/types";
import businessesData from "@/mock/businesses.json";

const businesses = businessesData as Business[];

export const BusinessService = {
  async getBusinesses(): Promise<Business[]> {
    return delay(businesses);
  },

  async getBusinessById(id: string): Promise<Business | undefined> {
    return delay(businesses.find((business) => business.id === id));
  },

  async getFeaturedBusinesses(): Promise<Business[]> {
    return delay(businesses.slice(0, 8));
  },
};
