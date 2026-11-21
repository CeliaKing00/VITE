import { useState } from 'react';
import type { Task, TaskStatus } from '../../api/types';
import { mockTasks } from '../../data/mockTasks';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import type { NewTask } from './TaskForm';
import { TaskStats } from './TaskStats';
import { STATUS_OPTIONS } from './taskUtils';

export function Board() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [query, setQuery] = useState('');

  // Liste filtrée : DÉRIVÉE, pas d'état supplémentaire
  const normalizedQuery = query.trim().toLowerCase();
  const visibleTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(normalizedQuery),
  );

  function handleAddTask(newTask: NewTask) {
    setTasks((prev) => {
      const nextId = Math.max(0, ...prev.map((t) => t.id)) + 1;
      const task: Task = {
        id: nextId,
        projectId: 1,
        ...newTask,
        status: 'TODO',
        assigneeId: null,
        createdAt: new Date().toISOString(),
      };
      return [...prev, task];
    });
  }

  function handleStatusChange(id: number, status: TaskStatus) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function handleDeleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <>
      <TaskStats tasks={tasks} />
      <TaskForm onAddTask={handleAddTask} />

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
                        onStatusChange={handleStatusChange}
                        onDelete={handleDeleteTask}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </Column>
          );
        })}
      </div>
    </>
  );
}
