import { useCallback, useEffect, useState } from 'react';
import { isAbortError, toError } from '../api/errors';

interface Result<T> {
  key: string; // requête à laquelle ce résultat répond
  data: T | null;
  error: Error | null;
}

/**
 * Charge une ressource avec annulation (AbortController).
 * `load` doit être une fonction stable (définie au niveau du module) ;
 * `param` est une valeur simple (id, etc.).
 */
export function useResource<P extends string | number, T>(
  load: (param: P, signal: AbortSignal) => Promise<T>,
  param: P,
) {
  const [result, setResult] = useState<Result<T>>({ key: '', data: null, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  const requestKey = `${param}:${reloadKey}`;

  useEffect(() => {
    const controller = new AbortController();

    load(param, controller.signal)
      .then((data) => setResult({ key: requestKey, data, error: null }))
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setResult({ key: requestKey, data: null, error: toError(err) });
      });

    return () => controller.abort();
  }, [load, param, requestKey]);

  // Un résultat qui ne correspond pas à la requête courante est ignoré
  const isCurrent = result.key === requestKey;
  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    loading: !isCurrent,
    reload,
  };
}
