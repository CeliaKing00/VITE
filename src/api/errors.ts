export function toError(err: unknown): Error {
  return err instanceof Error ? err : new Error('Erreur inconnue');
}

export function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === 'AbortError';
}
