import type { Task } from '../../api/types';
import { isOverdue } from './taskUtils';

interface TaskStatsProps {
  tasks: Task[];
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'DONE').length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);
  const overdue = tasks.filter(isOverdue).length;

  const items = [
    { label: 'Total', value: total },
    { label: 'Terminées', value: done },
    { label: 'Avancement', value: `${progress} %` },
    { label: 'En retard', value: overdue },
  ];

  return (
    <section className="p-4 pb-0">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg bg-white p-3 shadow">
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="text-2xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full bg-green-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}