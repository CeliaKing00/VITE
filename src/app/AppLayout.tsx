import { NavLink, Outlet } from 'react-router';
import { useAuth } from '../features/auth/useAuth';
import { useTheme } from '../features/theme/useTheme';

export function AppLayout() {
  const { state, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 text-sm font-medium ${isActive ? 'bg-slate-700 text-white' : 'text-slate-200 hover:bg-slate-800'}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-slate-900 px-4 py-4 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <NavLink to="/projects/1" className="text-2xl font-bold">TaskFlow Teams</NavLink>
          <div className="flex flex-wrap items-center gap-2">
            <nav aria-label="Navigation principale" className="flex gap-2">
              <NavLink to="/projects/1" className={linkClass}>Tableau</NavLink>
              <NavLink to="/about" className={linkClass}>À propos</NavLink>
            </nav>
            {state.status === 'authenticated' && <span className="hidden text-sm text-slate-300 sm:inline">{state.session.user.name}</span>}
            <button type="button" onClick={toggleTheme} className="rounded border border-slate-600 px-3 py-2 text-sm hover:bg-slate-800" aria-label="Changer le thème">
              {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
            </button>
            <button type="button" onClick={logout} className="rounded bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200">Déconnexion</button>
          </div>
        </div>
      </header>
      <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl py-4"><Outlet /></main>
    </div>
  );
}
