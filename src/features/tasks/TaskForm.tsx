import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { NewTask, Priority } from '../../api/types';
import { PRIORITIES, todayISO } from './taskUtils';

interface TaskFormProps {
  onAddTask: (task: NewTask) => void;
}

interface FormValues {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
}

type FormErrors = Partial<Record<'title' | 'dueDate', string>>;

const INITIAL_VALUES: FormValues = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  dueDate: '',
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.title.trim().length < 3) {
    errors.title = 'Le titre doit contenir au moins 3 caractères';
}
  if (values.dueDate !== '' && values.dueDate < todayISO()) {
    errors.dueDate = "L'échéance ne peut pas être dans le passé";
  }
  return errors;
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handlePriorityChange(e: ChangeEvent<HTMLSelectElement>) {
    const priority = PRIORITIES.find((p) => p === e.target.value);
    if (priority) setValues((prev) => ({ ...prev, priority }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onAddTask({
      title: values.title.trim(),
      description: values.description.trim(),
      priority: values.priority,
      dueDate: values.dueDate === '' ? null : values.dueDate,
    });
    setValues(INITIAL_VALUES);
    titleRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="m-4 grid gap-3 rounded-lg bg-white p-4 shadow md:grid-cols-2"
    >
      <div>
        <label htmlFor="titleRef" className="block text-sm font-medium">
          Titre
        </label>
        <input
          id="title"
          name="title"
          ref={titleRef}
          value={values.title}
          onChange={handleChange}
          className="w-full rounded border px-2 py-1"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="priority" className="block text-sm font-medium">
          Priorité
        </label>
        <select
          id="priority"
          name="priority"
          value={values.priority}
          onChange={handlePriorityChange}
          className="w-full rounded border px-2 py-1"
        >
          <option value="LOW">Basse</option>
          <option value="MEDIUM">Moyenne</option>
          <option value="HIGH">Haute</option>
        </select>
      </div>

      <div className="md:col-span-2">
        <label htmlFor="description" className="block text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          rows={2}
          className="w-full rounded border px-2 py-1"
        />
      </div>

      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium">
          Échéance
        </label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={values.dueDate}
          onChange={handleChange}
          className="w-full rounded border px-2 py-1"
        />
        {errors.dueDate && (
          <p className="mt-1 text-sm text-red-600">{errors.dueDate}</p>
        )}
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
        >
          Ajouter la tâche
        </button>
      </div>
    </form>
  );
}