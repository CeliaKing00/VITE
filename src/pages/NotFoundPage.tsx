import { Link } from 'react-router';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('TaskFlow · Page introuvable');

  return (
    <section className="mx-4 rounded-lg bg-white p-8 text-center shadow">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Erreur 404</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Cette page est introuvable</h1>
      <p className="mt-2 text-gray-600">L’adresse demandée ne correspond à aucune page TaskFlow.</p>
      <Link to="/projects" className="mt-5 inline-block rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
        Retour aux projets
      </Link>
    </section>
  );
}
