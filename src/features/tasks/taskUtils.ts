import type { Priority, Task, TaskStatus } from '../../api/types';

export const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'TODO', label: 'À faire' },
  { value: 'DOING', label: 'En cours' },
  { value: 'DONE', label: 'Terminé' },
];

export const PRIORITIES: Priority[] = ['LOW', 'MEDIUM', 'HIGH'];

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10); // "2026-11-20"
}

export function isOverdue(task: Task): boolean {
  if (task.dueDate === null || task.status === 'DONE') return false;
  return task.dueDate < todayISO();
}