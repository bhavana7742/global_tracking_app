import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://gt-gateway-6ch21e1u.uc.gateway.dev';

let unauthorizedHandler: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: () => void): void => {
  unauthorizedHandler = handler;
};

export const apiClient = async (
  endpoint: string,
  options: RequestInit = {},
): Promise<any> => {
  const token = await AsyncStorage.getItem('auth_token');

  const headers: Record<string, string> = {
    ...(options.body ? {'Content-Type': 'application/json'} : {}),
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    unauthorizedHandler?.();
    throw new Error('Session expired. Please log in again.');
  }

  let data: any = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  } else {
    const text = await response.text().catch(() => '');
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text || null;
    }
  }

  if (!response.ok) {
    const msg =
      data?.error?.message ||
      data?.message ||
      (typeof data === 'string' && data) ||
      `Request failed (${response.status})`;
    throw new Error(msg);
  }

  return data;
};
