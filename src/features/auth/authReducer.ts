import type { AuthSession } from '../../api/types';

export type AuthState =
  | { status: 'anonymous' }
  | { status: 'authenticated'; session: AuthSession };

export type AuthAction =
  | { type: 'LOGIN_SUCCESS'; session: AuthSession }
  | { type: 'LOGOUT' };

export function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { 
        status: 'authenticated', 
        session: action.session 
      };
    case 'LOGOUT':
      return { 
        status: 'anonymous' 
      };
  }
}
