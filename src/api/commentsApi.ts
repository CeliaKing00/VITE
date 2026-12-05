import { http } from './http';
import type { TaskComment } from './types';

export function getTaskComments(
  taskId: number,
  signal?: AbortSignal,
): Promise<TaskComment[]> {
  return http<TaskComment[]>(
    `/comments?taskId=${taskId}&_expand=user&_sort=createdAt&_order=asc`,
    { signal },
  );
}
