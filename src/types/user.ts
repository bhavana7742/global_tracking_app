export interface User {
  id: string;
  name: string;
  username?: string;
  email?: string;
  role?: string;
  /** accessToken stored here for backward compat with legacy code that checks user.token */
  token: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface LoginResponse {
  data: AuthTokens & {user: User};
}
