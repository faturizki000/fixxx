import type { ApiResponse } from '@karyo-os/types';

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

async function parseResponse<T>(res: Response): Promise<ApiResponse<T>> {
  const data = await res.json();
  if (!res.ok) {
    return { error: true, message: data?.message ?? 'Request failed' };
  }
  return { data };
}

export async function apiGet<T>(path: string): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    credentials: 'include',
    headers: DEFAULT_HEADERS,
  });

  return parseResponse<T>(res);
}

export async function apiPost<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    method: 'POST',
    credentials: 'include',
    headers: DEFAULT_HEADERS,
    body: JSON.stringify(body),
  });

  return parseResponse<T>(res);
}

export async function apiPatch<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    method: 'PATCH',
    credentials: 'include',
    headers: DEFAULT_HEADERS,
    body: JSON.stringify(body),
  });

  return parseResponse<T>(res);
}

export async function apiDelete<T>(path: string): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    method: 'DELETE',
    credentials: 'include',
    headers: DEFAULT_HEADERS,
  });

  return parseResponse<T>(res);
}
