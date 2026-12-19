import { useSearchParams } from 'react-router';
import type { Priority } from '../../api/types';
import { useDebounce } from '../../hooks/useDebounce';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useTasks } from '../../hooks/useTasks';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskStats } from './TaskStats';
import { STATUS_OPTIONS } from './taskUtils';

interface BoardProps {
  projectId: number;
  canDelete: boolean;
}

const PRIORITY_ORDER: Record<Priority, number> = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};

export function Board({ projectId, canDelete }: BoardProps) {
  const { tasks, loading, error, actionError, reload, addTask, changeStatus, removeTask } =
    useTasks(projectId);

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const requestedStatus = searchParams.get('status');
  const selectedStatus = STATUS_OPTIONS.find(({ value }) => value === requestedStatus)?.value ?? '';
  const debouncedQuery = useDebounce(query, 300);

  // Dérivés : pas d'état supplémentaire
  const normalizedQuery = debouncedQuery.trim().toLowerCase();
  const visibleTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(normalizedQuery) &&
      (selectedStatus === '' || task.status === selectedStatus),
    )
    .sort((first, second) =>
      PRIORITY_ORDER[first.priority] - PRIORITY_ORDER[second.priority] ||
      second.createdAt.localeCompare(first.createdAt),
    );
  const todoCount = tasks.filter((t) => t.status === 'TODO').length;

  useDocumentTitle(`TaskFlow · ${todoCount} à faire`);

  const showColumns = !error && !(loading && tasks.length === 0);

  function updateFilter(name: 'q' | 'status', value: string, replace = false) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value === '') next.delete(name);
      else next.set(name, value);
      return next;
    }, { replace });
  }

  return (
    <>
      <TaskStats tasks={tasks} />
      <TaskForm onAddTask={addTask} />

      {actionError && (
        <p role="alert" className="mx-4 rounded bg-red-100 p-3 text-red-700">
          Action impossible : {actionError.message}
        </p>
      )}

      <div className="grid gap-3 px-4 sm:grid-cols-2">
        <div>
          <label htmlFor="search" className="mb-1 block text-sm font-medium text-gray-700">
            Rechercher par titre
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(event) => updateFilter('q', event.target.value, true)}
            placeholder="Rechercher une tâche…"
            className="w-full rounded border bg-white px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="status-filter" className="mb-1 block text-sm font-medium text-gray-700">
            Filtrer par statut
          </label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(event) => updateFilter('status', event.target.value)}
            className="w-full rounded border bg-white px-3 py-2"
          >
            <option value="">Tous les statuts</option>
            {STATUS_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p className="p-4 text-gray-500">Chargement…</p>}

      {error && (
        <div role="alert" className="m-4 rounded bg-red-100 p-4 text-red-700">
          <p>Impossible de charger les tâches : {error.message}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-2 rounded bg-red-600 px-3 py-1 text-white"
          >
            Réessayer
          </button>
        </div>
      )}

      {showColumns && (
        <div className="grid gap-4 p-4 md:grid-cols-3">
          {STATUS_OPTIONS.map(({ value, label }) => {
            const columnTasks = visibleTasks.filter((t) => t.status === value);
            return (
              <Column key={value} title={label} count={columnTasks.length}>
                {columnTasks.length === 0 ? (
                  <p className="text-gray-500">Aucune tâche</p>
                ) : (
                  <ul className="space-y-2">
                    {columnTasks.map((task) => (
                      <li key={task.id}>
                        <TaskCard
                          task={task}
                          projectId={projectId}
                          canDelete={canDelete}
                          onStatusChange={changeStatus}
                          onDelete={removeTask}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </Column>
            );
          })}
        </div>
      )}
    </>
  );
}


