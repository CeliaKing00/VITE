import { useCallback, useEffect, useReducer } from 'react';
import type { ReactNode } from 'react';
import { login as loginRequest } from '../../api/authApi';
import type { LoginCredentials } from '../../api/types';
import { clearAuthSession, readAuthSession, saveAuthSession, UNAUTHORIZED_EVENT } from '../../app/authStorage';
import { authReducer } from './authReducer';
import type { AuthState } from './authReducer';
import { AuthContext } from './useAuth';

function initialAuthState(): AuthState {
  const session = readAuthSession();
  return session ? { status: 'authenticated', session } : { status: 'anonymous' };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initialAuthState);

  const logout = useCallback(() => {
    clearAuthSession();
    dispatch({ type: 'LOGOUT' });
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const session = await loginRequest(credentials);
    saveAuthSession(session);
    dispatch({ type: 'LOGIN_SUCCESS', session });
  }, []);

  useEffect(() => {
    window.addEventListener(UNAUTHORIZED_EVENT, logout);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, logout);
  }, [logout]);

  return <AuthContext value={{ state, login, logout }}>{children}</AuthContext>;
}
