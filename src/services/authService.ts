import {LoginResponse} from '../types/user';
import {apiClient} from './apiClient';

const BASE_URL = 'https://gt-gateway-6ch21e1u.uc.gateway.dev';

export const authService = {
  async login(
    identifier: string,
    password: string,
  ): Promise<LoginResponse> {
    const response = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({identifier, password}),
    });

    const data = await response.json();

    if (!response.ok) {
      const msg =
        data?.error?.message ||
        data?.message ||
        (typeof data === 'string' ? data : 'Invalid credentials');
      throw new Error(msg);
    }

    return data as LoginResponse;
  },

  async logout(refreshToken: string): Promise<void> {
    try {
      await apiClient('/api/v1/auth/logout', {
        method: 'POST',
        body: JSON.stringify({refreshToken}),
      });
    } catch {
      // Ignore logout errors - clear local state regardless
    }
  },

  async refreshToken(refreshToken: string): Promise<LoginResponse> {
    const data = await apiClient('/api/v1/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({refreshToken}),
    });
    return data as LoginResponse;
  },
};
