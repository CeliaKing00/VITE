import { useState } from 'react';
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
}

export function Board({ projectId }: BoardProps) {
  const { tasks, loading, error, actionError, reload, addTask, changeStatus, removeTask } =
    useTasks(projectId);

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  // Dérivés : pas d'état supplémentaire
  const normalizedQuery = debouncedQuery.trim().toLowerCase();
  const visibleTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(normalizedQuery),
  );
  const todoCount = tasks.filter((t) => t.status === 'TODO').length;

  useDocumentTitle(`TaskFlow · ${todoCount} à faire`);

  const showColumns = !error && !(loading && tasks.length === 0);

  return (
    <>
      <TaskStats tasks={tasks} />
      <TaskForm onAddTask={addTask} />

      {actionError && (
        <p role="alert" className="mx-4 rounded bg-red-100 p-3 text-red-700">
          Action impossible : {actionError.message}
        </p>
      )}

      <div className="px-4">
        <label htmlFor="search" className="sr-only">
          Rechercher une tâche
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher par titre…"
          className="w-full rounded border bg-white px-3 py-2"
        />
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