import { Outlet, useParams } from 'react-router';
import { HttpError } from '../api/http';
import { getMemberships, getProject } from '../api/projectsApi';
import { useAuth } from '../features/auth/useAuth';
import { Board } from '../features/tasks/Board';
import { useResource } from '../hooks/useResource';
import { NotFoundPage } from './NotFoundPage';

function parseId(value: string | undefined): number | null {
  if (value === undefined || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

export function ProjectBoardPage() {
  const { state } = useAuth();
  const { projectId } = useParams();
  const id = parseId(projectId);
  if (id === null) return <NotFoundPage />;
  if (state.status === 'anonymous') return <NotFoundPage />;
  return <ProjectBoard projectId={id} userId={state.session.user.id} />;
}

function ProjectBoard({ projectId, userId }: { projectId: number; userId: number }) {
  const projectResult = useResource(getProject, projectId);
  const membershipsResult = useResource(getMemberships, userId);
  const membership = membershipsResult.data?.find((item) => item.projectId === projectId);
  if (projectResult.error instanceof HttpError && projectResult.error.status === 404) {
    return <NotFoundPage />;
  }
  if (projectResult.error) {
    return (
      <div role="alert" className="m-4 rounded bg-red-100 p-4 text-red-700">
        <p>Impossible de charger le projet : {projectResult.error.message}</p>
        <button type="button" onClick={projectResult.reload} className="mt-2 underline">Réessayer</button>
      </div>
    );
  }
  if (projectResult.loading || membershipsResult.loading || !projectResult.data) {
    return <p role="status" className="p-4 text-gray-600">Chargement du projet…</p>;
  }

  if (membershipsResult.error) {
    return (
      <div role="alert" className="m-4 rounded bg-red-100 p-4 text-red-700">
        Impossible de vérifier l'accès au projet : {membershipsResult.error.message}
      </div>
    );
  }
  if (!membership) return <NotFoundPage />;

  return (
    <div>
      <h2 className="px-4 pt-4 text-xl font-bold">{projectResult.data.name}</h2>
      <div className="flex flex-col lg:flex-row">
        <div className="min-w-0 flex-1">
          <Board projectId={projectId} canDelete={membership.role === 'OWNER'} />
        </div>
        <Outlet />
      </div>
    </div>
  );
}
