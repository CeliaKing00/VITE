import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

export function RouteErrorPage() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Une erreur inattendue est survenue.';

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Une erreur est survenue</h1>
      <p role="alert" className="mt-2 text-gray-700">{message}</p>
      <Link to="/projects" className="mt-4 inline-block text-blue-700 underline">Retour aux projets</Link>
    </main>
  );
}
