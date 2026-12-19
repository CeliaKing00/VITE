import { http } from './http';
import type { AuthSession, LoginCredentials } from './types';

export function login(credentials: LoginCredentials): Promise<AuthSession> {
  return http<AuthSession>('/login', { method: 'POST', body: credentials, skipAuth: true });
}
