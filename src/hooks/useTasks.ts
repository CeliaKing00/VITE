import { useCallback, useState } from 'react';
import { toError } from '../api/errors';
import { createTask, deleteTask, getTasks, updateTaskStatus } from '../api/tasksApi';
import type { NewTask, Task, TaskStatus } from '../api/types';
import { useResource } from './useResource';

export function useTasks(projectId: number) {
  const {
    data,
    loading,
    error,
    reload,
  } = useResource(getTasks, projectId);
  const tasks: Task[] = data ?? [];
  const [actionError, setActionError] = useState<Error | null>(null);

  const run = useCallback(
    async (action: () => Promise<unknown>) => {
      setActionError(null);
      try {
        await action();
        reload();
      } catch (reason) {
        setActionError(toError(reason));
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
