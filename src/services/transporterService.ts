import {apiClient} from './apiClient';

export interface TransporterPayload {
  username: string;
  password: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  companyName?: string;
  timezone?: string;
  inactiveTime?: string | number;
  language?: string;
  subscriptionStartDate?: string;
  subscriptionDueDate?: string;
  subscriptionExtendDate?: string;
  subscriptionExpiryCount?: string | number;
  maxRadiusPOI?: string | number;
  minDistanceAddress?: string | number;
  dataRestriction?: string | number;
  active?: boolean;
  overwriteSubscription?: boolean;
  inactiveAfterExpiry?: boolean;
  isOrgAdmin?: boolean;
}

export const transporterService = {
  async createTransporter(payload: TransporterPayload): Promise<any> {
    const response = await apiClient('/api/v1/users', {
      method: 'POST',
      body: JSON.stringify({...payload, isOrgAdmin: true}),
    });
    return response;
  },

  async updateTransporterAccess(
    userId: string,
    access: Record<string, boolean>,
  ): Promise<any> {
    const response = await apiClient(`/api/v1/users/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({access}),
    });
    return response;
  },

  async fetchTransporters(): Promise<any[]> {
    const response = await apiClient('/api/v1/users?isOrgAdmin=true');
    return Array.isArray(response) ? response : response?.data || [];
  },

  async fetchTransportersByAdmin(): Promise<any[]> {
    const response = await apiClient('/api/v1/users/by-admin');
    return Array.isArray(response) ? response : response?.data || [];
  },
};
