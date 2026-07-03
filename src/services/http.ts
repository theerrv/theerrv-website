/**
 * HTTP client (thin fetch wrapper).
 *
 * Purpose:
 *   A minimal, typed wrapper around `fetch` that centralises the API base URL
 *   and JSON handling. This is the seam a future phase extends with auth
 *   headers, retries, and error normalisation — features call `http.post(...)`
 *   and never touch `fetch` directly.
 *
 * Developer notes:
 *   - Base URL comes from `VITE_API_BASE_URL` (see .env.example).
 *   - Intentionally tiny; swap for axios/React Query later without changing
 *     call sites if the signature is preserved.
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export interface HttpError extends Error {
  status: number;
}

async function request<TResponse>(
  path: string,
  options: RequestInit,
): Promise<TResponse> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    const error = new Error(
      `Request failed with status ${response.status}`,
    ) as HttpError;
    error.status = response.status;
    throw error;
  }

  // 204 No Content → return undefined without parsing.
  if (response.status === 204) return undefined as TResponse;
  return (await response.json()) as TResponse;
}

export const http = {
  post: <TResponse, TBody>(path: string, body: TBody) =>
    request<TResponse>(path, { method: 'POST', body: JSON.stringify(body) }),
};
