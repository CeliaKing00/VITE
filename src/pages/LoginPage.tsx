import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import type { FormEvent } from 'react';
import { useAuth } from '../features/auth/useAuth';

interface ReturnLocationState {
  from?: { pathname?: string; search?: string; hash?: string };
}

export function LoginPage() {
  const { state, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('celia@taskflow.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email, password });
      const from = (location.state as ReturnLocationState | null)?.from;
      navigate(from ? `${from.pathname ?? '/projects/1'}${from.search ?? ''}${from.hash ?? ''}` : '/projects/1', { replace: true });
    } catch {
      setError('Adresse e-mail ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (state.status === 'authenticated') navigate('/projects/1', { replace: true });
  }, [navigate, state.status]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 shadow">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">TaskFlow Teams</h1>
          <p className="mt-1 text-sm text-gray-600">Connecte-toi pour ouvrir ton tableau.</p>
        </div>
        {error && <p role="alert" className="rounded bg-red-100 p-3 text-sm text-red-700">{error}</p>}
        <label className="block text-sm font-medium text-gray-700">
          Adresse e-mail
          <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Mot de passe
          <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
        </label>
        <button type="submit" disabled={loading} className="w-full rounded bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700 disabled:opacity-60">
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </main>
  );
}
