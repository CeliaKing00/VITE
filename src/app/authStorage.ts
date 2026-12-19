import type { AuthSession } from '../api/types';

const STORAGE_KEY = 'taskflow.auth.session';
export const UNAUTHORIZED_EVENT = 'taskflow:unauthorized';

export function readAuthSession(): AuthSession | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearAuthSession() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getAccessToken(): string | null {
  return readAuthSession()?.accessToken ?? null;
}
