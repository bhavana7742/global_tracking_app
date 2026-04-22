import {apiClient} from './apiClient';

export interface VehiclePayload {
  vehicleNo: string;
  vehicleType?: string;
  mileage?: string | number;
  overspeed?: string | number;
  idleTimeHours?: string | number;
  idleTimeMinutes?: string | number;
  deviceId?: string;
  transporterId?: string;
  subscriptionStartDate?: string;
  subscriptionDueDate?: string;
  currentOdometerReading?: string | number;
  vehicleNickname?: string;
  remark?: string;
  durationOdometer?: string | number;
  chassisNumber?: string;
  motorNumber?: string;
  parkingViolationAlarm?: boolean;
  autoRenewal?: boolean;
  // Payment fields
  paymentType?: string;
  sellingPrice?: string | number;
  paymentTerm?: string;
  installationDate?: string;
  rentalDueDate?: string;
  technicianName?: string;
  rental?: string | number;
  paymentRemark?: string;
  // Vehicle detail fields
  ownerName?: string;
  ownedBy?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  vehicleBody?: string;
  capacity?: string | number;
  manufactureDate?: string;
  purchaseDate?: string;
}

export const vehicleApiService = {
  async createVehicle(payload: VehiclePayload): Promise<any> {
    const response = await apiClient('/api/v1/vehicles', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return response;
  },

  async updateVehicle(id: string, payload: Partial<VehiclePayload>): Promise<any> {
    const response = await apiClient(`/api/v1/vehicles/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return response;
  },

  async fetchVehicles(params: {
    page?: number;
    limit?: number;
    search?: string;
  } = {}): Promise<any> {
    const query = new URLSearchParams();
    if (params.page) {
      query.set('page', String(params.page));
    }
    if (params.limit) {
      query.set('limit', String(params.limit));
    }
    if (params.search) {
      query.set('search', params.search);
    }
    const qs = query.toString();
    const response = await apiClient(`/api/v1/vehicles${qs ? `?${qs}` : ''}`);
    const raw = response?.data;
    const list = Array.isArray(raw) ? raw : raw?.vehicles || [];
    return {vehicles: list, total: raw?.meta?.total ?? list.length};
  },
};
