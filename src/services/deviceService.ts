import {apiClient} from './apiClient';

export interface DevicePayload {
  imei: string;
  simNo?: string;
  operator?: string;
  secondarySimNumber?: string;
  secondarySimOperator?: string;
  deviceType?: string;
  password?: string;
  isVideoDevice?: boolean;
  videoImei?: string;
  videoDeviceType?: string;
  videoDeviceUsername?: string;
  videoDevicePassword?: string;
  attendance?: boolean;
  attendanceType?: string;
  timezoneSetting?: boolean;
  timezoneSign?: string;
  timezoneHours?: string;
  timezoneMinutes?: string;
  active?: boolean;
  ignitionWirePositive?: boolean;
  ignWireNotConnected?: boolean;
  acWire?: boolean;
}

export const deviceService = {
  async createDevice(payload: DevicePayload): Promise<any> {
    const response = await apiClient('/api/v1/devices', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return response;
  },

  async updateDevice(id: string, payload: Partial<DevicePayload>): Promise<any> {
    const response = await apiClient(`/api/v1/devices/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return response;
  },

  async fetchUnassignedDevices(): Promise<string[]> {
    const response = await apiClient('/api/v1/devices?unassigned=true');
    const data = response?.data;
    if (Array.isArray(data)) {
      return data.map((d: {id: string; imei: string}) => d.imei).filter(Boolean);
    }
    return [];
  },

  async fetchDevices(params: {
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
    const response = await apiClient(`/api/v1/devices${qs ? `?${qs}` : ''}`);
    return response;
  },
};
