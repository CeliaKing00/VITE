import { http } from './http';
import type { Task, TaskStatus } from './types';

export function getTasks(projectId: number, signal?: AbortSignal): Promise<Task[]> {
  return http<Task[]>(
    `/tasks?projectId=${projectId}&_sort=createdAt&_order=desc`,
    { signal },
  );
}

export function getTask(id: number, signal?: AbortSignal): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { signal });
}

export function createTask(task: Omit<Task, 'id'>): Promise<Task> {
  return http<Task>('/tasks', { method: 'POST', body: task });
}

export function updateTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { method: 'PATCH', body: { status } });
}

export function deleteTask(id: number): Promise<unknown> {
  return http<unknown>(`/tasks/${id}`, { method: 'DELETE' });
}
