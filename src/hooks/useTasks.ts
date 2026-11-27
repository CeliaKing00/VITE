import { useCallback, useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, updateTaskStatus } from '../api/tasksApi';
import type { NewTask, Task, TaskStatus } from '../api/types';

function toError(err: unknown): Error {
  return err instanceof Error ? err : new Error('Erreur inconnue');
}

export function useTasks(projectId: number) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [actionError, setActionError] = useState<Error | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getTasks(projectId, controller.signal)
      .then(setTasks)
      .catch((err: unknown) => {
        console.log(err)
        // Requête annulée volontairement : ce n'est pas une erreur
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(toError(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Nettoyage 
    return () => controller.abort();
  }, [projectId, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  const run = useCallback(
    async (action: () => Promise<unknown>) => {
      setActionError(null);
      try {
        await action();
        reload();
      } catch (err) {
        setActionError(toError(err));
      }
    },
    [reload],
  );

  const addTask = useCallback(
    (newTask: NewTask) =>
      run(() =>
        createTask({
          ...newTask,
          projectId,
          status: 'TODO',
          assigneeId: null,
          createdAt: new Date().toISOString(),
        }),
      ),
    [run, projectId],
  );

  const changeStatus = useCallback(
    (id: number, status: TaskStatus) => run(() => updateTaskStatus(id, status)),
    [run],
  );

  const removeTask = useCallback(
    (id: number) => run(() => deleteTask(id)),
    [run],
  );

  return { tasks, loading, error, actionError, reload, addTask, changeStatus, removeTask };
}