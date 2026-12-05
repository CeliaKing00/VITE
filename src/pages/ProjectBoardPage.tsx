import { Outlet, useParams } from 'react-router';
import { HttpError } from '../api/http';
import { getProject } from '../api/projectsApi';
import { useResource } from '../hooks/useResource';
import { Board } from '../features/tasks/Board';
import { NotFoundPage } from './NotFoundPage';

// Seuls les entiers positifs sont des identifiants valides
function parseId(value: string | undefined): number | null {
  if (value === undefined || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

export function ProjectBoardPage() {
  const { projectId } = useParams();
  const id = parseId(projectId);

  if (id === null) return <NotFoundPage />;
  return <ProjectBoard projectId={id} />;
}

function ProjectBoard({ projectId }: { projectId: number }) {
  const { data: project, error } = useResource(getProject, projectId);

  // Projet inexistant côté API : même page 404
  if (error instanceof HttpError && error.status === 404) return <NotFoundPage />;

  return (
    <div>
      <h2 className="px-4 pt-4 text-xl font-bold">{project?.name ?? 'Projet'}</h2>
      <div className="flex flex-col lg:flex-row">
        <div className="min-w-0 flex-1">
          <Board projectId={projectId} />
        </div>
        {/* Panneau de détail : route imbriquée tasks/:taskId */}
        <Outlet />
      </div>
    </div>
  );
}
