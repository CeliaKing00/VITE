import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { getTaskComments } from '../api/commentsApi';
import { HttpError } from '../api/http';
import { getTask } from '../api/tasksApi';
import type { Task, TaskComment } from '../api/types';
import { PriorityBadge } from '../components/PriorityBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

function parsePositiveId(value: string | undefined): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function TaskDetailPage() {
  const { projectId: rawProjectId, taskId: rawTaskId } = useParams();
  const projectId = parsePositiveId(rawProjectId);
  const taskId = parsePositiveId(rawTaskId);
  const location = useLocation();
  const [result, setResult] = useState<{
    key: string;
    task: Task | null;
    comments: TaskComment[];
    error: Error | null;
  }>({ key: '', task: null, comments: [], error: null });
  const requestKey = `${projectId ?? 'invalid'}:${taskId ?? 'invalid'}`;
  const loading = projectId !== null && taskId !== null && result.key !== requestKey;
  const error = loading ? null : result.error;
  const task = result.task;
  const comments = result.comments;

  useDocumentTitle(task ? `TaskFlow · ${task.title}` : 'TaskFlow · Détail de tâche');

  useEffect(() => {
    if (projectId === null || taskId === null) return;
    const controller = new AbortController();

    Promise.all([
      getTask(taskId, controller.signal),
      getTaskComments(taskId, controller.signal),
    ])
      .then(([loadedTask, loadedComments]) => {
        if (loadedTask.projectId !== projectId) {
          setResult({
            key: requestKey,
            task: null,
            comments: [],
            error: new HttpError(404, 'Cette tâche ne fait pas partie de ce projet.'),
          });
          return;
        }
        if (!controller.signal.aborted) {
          setResult({ key: requestKey, task: loadedTask, comments: loadedComments, error: null });
        }
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            task: null,
            comments: [],
            error: reason instanceof Error ? reason : new Error('Erreur inconnue'),
          });
        }
      });

    return () => controller.abort();
  }, [projectId, taskId, requestKey]);

  if (projectId === null || taskId === null || (error instanceof HttpError && error.status === 404)) {
    return <NotFoundPage />;
  }

  return (
    <div className="fixed inset-0 z-10 flex justify-end bg-slate-950/40" role="presentation">
      <Link
        to={`/projects/${projectId}${location.search}`}
        aria-label="Fermer le détail"
        className="absolute inset-0 cursor-default"
      />
      <aside
        aria-labelledby="task-detail-title"
        className="relative z-20 h-full w-full max-w-xl overflow-y-auto bg-white p-5 shadow-2xl sm:p-7"
      >
        <Link
          to={`/projects/${projectId}${location.search}`}
          className="text-sm font-medium text-blue-700 hover:underline"
        >
          ← Retour au board
        </Link>

        {loading && <p role="status" className="mt-6 text-gray-600">Chargement du détail…</p>}
        {error && <p role="alert" className="mt-6 rounded bg-red-100 p-3 text-red-700">Impossible de charger le détail : {error.message}</p>}

        {!loading && !error && task && (
          <>
            <h1 id="task-detail-title" className="mt-5 text-2xl font-bold text-slate-900">{task.title}</h1>
            <p className="mt-3 whitespace-pre-wrap text-gray-700">{task.description || 'Aucune description.'}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <PriorityBadge priority={task.priority} />
              <span className="rounded bg-slate-100 px-2 py-1">Statut : {task.status}</span>
              {task.dueDate && <span className="text-gray-600">Échéance : {new Date(task.dueDate).toLocaleDateString('fr-FR')}</span>}
            </div>

            <section className="mt-8 border-t pt-5">
              <h2 className="text-lg font-semibold text-slate-900">Commentaires</h2>
              {comments.length === 0 ? (
                <p className="mt-3 text-sm text-gray-600">Aucun commentaire pour cette tâche.</p>
              ) : (
                <ol className="mt-3 space-y-3">
                  {comments.map((comment) => (
                    <li key={comment.id} className="rounded-lg bg-gray-50 p-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-medium text-slate-900">{comment.user.name}</p>
                        <time className="text-xs text-gray-500" dateTime={comment.createdAt}>
                          {new Date(comment.createdAt).toLocaleString('fr-FR')}
                        </time>
                      </div>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-gray-700">{comment.body}</p>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </>
        )}
      </aside>
    </div>
  );
}
