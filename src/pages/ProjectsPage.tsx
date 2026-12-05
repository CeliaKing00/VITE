import { Link } from 'react-router';
import { getMemberships } from '../api/projectsApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useResource } from '../hooks/useResource';

const DEMO_USER_ID = 1;

export function ProjectsPage() {
  useDocumentTitle('TaskFlow · Projets');
  const { data: memberships, loading, error, reload } = useResource(
    getMemberships,
    DEMO_USER_ID,
  );

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h2 className="text-2xl font-bold">Mes projets</h2>

      {loading && <p className="mt-4 text-gray-500">Chargement…</p>}

      {error && (
        <div role="alert" className="mt-4 rounded bg-red-100 p-4 text-red-700">
          <p>Impossible de charger les projets : {error.message}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-2 rounded bg-red-600 px-3 py-1 text-white"
          >
            Réessayer
          </button>
        </div>
      )}

      {memberships && memberships.length === 0 && (
        <p className="mt-4 text-gray-500">Vous n'êtes membre d'aucun projet.</p>
      )}

      {memberships && memberships.length > 0 && (
        <ul className="mt-4 space-y-3">
          {memberships.map((m) => (
            <li key={m.id}>
              <Link
                to={`/projects/${m.projectId}`}
                className="block rounded-lg bg-white p-4 shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{m.project.name}</h3>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">
                    {m.role === 'OWNER' ? 'Propriétaire' : 'Membre'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600">{m.project.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
