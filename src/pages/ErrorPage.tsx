import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

export function ErrorPage() {
  const error = useRouteError();

  let message = 'Une erreur inattendue est survenue.';
  if (isRouteErrorResponse(error)) {
    message = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div role="alert" className="m-8 rounded bg-red-100 p-6 text-red-700">
      <h2 className="text-xl font-bold">Oups, quelque chose s'est mal passé</h2>
      <p className="mt-2">{message}</p>
      <Link to="/projects" className="mt-4 inline-block underline">
        Retour aux projets
      </Link>
    </div>
  );
}
