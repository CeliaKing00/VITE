import type { Task, TaskStatus } from '../../api/types';
import { Link, useLocation } from 'react-router';
import { PriorityBadge } from '../../components/PriorityBadge';
import { STATUS_OPTIONS, isOverdue } from './taskUtils';

interface TaskCardProps {
  task: Task;
  projectId: number;
  canDelete: boolean;
  onStatusChange: (id: number, status: TaskStatus) => void;
  onDelete: (id: number) => void;
}

export function TaskCard({ task, projectId, canDelete, onStatusChange, onDelete }: TaskCardProps) {
  const location = useLocation();

  function handleStatusChange(value: string) {
    const option = STATUS_OPTIONS.find((o) => o.value === value);
    if (option) onStatusChange(task.id, option.value);
  }

  function handleDelete() {
    if (window.confirm(`Supprimer la tâche « ${task.title} » ?`)) onDelete(task.id);
  }

  return (
    <article className="rounded-lg bg-white p-3 shadow">
      <h3 className="font-semibold">{task.title}</h3>
      <p className="mt-1 text-sm text-gray-600">{task.description}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <PriorityBadge priority={task.priority} />
        {task.dueDate !== null && (
          <span className="text-xs text-gray-500">
            Échéance : {new Date(task.dueDate).toLocaleDateString('fr-FR')}
          </span>
        )}
        {isOverdue(task) && (
          <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-medium text-white">
            En retard
          </span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <select
          value={task.status}
          onChange={(event) => handleStatusChange(event.target.value)}
          className="rounded border px-1 py-0.5 text-sm"
          aria-label={`Statut de ${task.title}`}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <div className="flex items-center gap-3">
          <Link
            to={`/projects/${projectId}/tasks/${task.id}${location.search}`}
            className="text-sm text-blue-700 hover:underline"
          >
            Détails
          </Link>
          {canDelete && (
            <button
              type="button"
              onClick={handleDelete}
              className="text-sm text-red-600 hover:underline"
            >
              Supprimer
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
