/**
 * Centralized frontend API client.
 *
 * Uses relative `/api/...` routes in local demo mode and can point to an
 * external backend later by setting `NEXT_PUBLIC_API_URL`.
 */

const PUBLIC_API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/$/, '');

export function buildApiUrl(path: string, origin?: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (origin) return `${origin.replace(/\/$/, '')}${normalizedPath}`;
  return `${PUBLIC_API_BASE_URL}${normalizedPath}`;
}

export interface ApiResponse<T> {
  ok: boolean;
  status: number;
  data: T | null;
}

export async function apiRequest<T>(
  path: string,
  options: Omit<RequestInit, 'body'> & { body?: unknown; origin?: string } = {},
): Promise<ApiResponse<T>> {
  const { body, headers, origin, ...rest } = options;
  const response = await fetch(buildApiUrl(path, origin), {
    ...rest,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data: T | null = null;
  try {
    data = (await response.json()) as T;
  } catch {
    data = null;
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}
