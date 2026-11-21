import type { ReactNode } from 'react';

interface ColumnProps {
  title: string;
  count: number;
  children: ReactNode;
}

export function Column({ title, count, children }: ColumnProps) {
  return (
    <section className="rounded-xl bg-gray-100 p-3">
      <h2 className="mb-3 flex items-center justify-between font-bold">
        {title}
        <span className="rounded-full bg-gray-300 px-2 text-sm">{count}</span>
      </h2>
      {children}
    </section>
  );
}