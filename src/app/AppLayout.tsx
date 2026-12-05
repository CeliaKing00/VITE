import { NavLink, Outlet } from 'react-router';

export function AppLayout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 text-sm font-medium ${isActive ? 'bg-slate-700 text-white' : 'text-slate-200 hover:bg-slate-800'}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-slate-900 px-4 py-4 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <NavLink to="/projects" className="text-2xl font-bold">
            TaskFlow Teams
          </NavLink>
          <nav aria-label="Navigation principale" className="flex gap-2">
            <NavLink to="/projects" className={linkClass}>
              Projets
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              À propos
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl py-4">
        <Outlet />
      </main>
    </div>
  );
}
