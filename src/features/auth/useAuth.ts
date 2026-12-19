import { createContext, use } from 'react';
import type { LoginCredentials } from '../../api/types';
import type { AuthState } from './authReducer';

interface AuthContextValue {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = use(AuthContext);
  if (context === null) throw new Error('useAuth doit être utilisé dans AuthProvider.');
  return context;
}
