const BASE_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

function getTokens() {
  if (typeof window === 'undefined') return { access: null, refresh: null };
  return {
    access: localStorage.getItem('accessToken'),
    refresh: localStorage.getItem('refreshToken'),
  };
}

function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}

export class ApiError extends Error {
  constructor(public status: number, public body: any) {
    super(`API Error ${status}`);
    this.name = 'ApiError';
  }
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {},
  isFormData = false,
): Promise<T> {
  const { access } = getTokens();
  const headers: Record<string, string> = {
    ...(access ? { Authorization: `Bearer ${access}` } : {}),
    ...(options.headers as Record<string, string> || {}),
  };
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const doFetch = (): Promise<Response> =>
    fetch(`${BASE_API_URL}${endpoint}`, { ...options, headers });

  let res = await doFetch();

  if (res.status === 401) {
    const { refresh } = getTokens();
    if (refresh) {
      const refreshRes = await fetch(`${BASE_API_URL}/api/auth/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh }),
      });
      if (refreshRes.ok) {
        const { access: newAccess } = await refreshRes.json();
        localStorage.setItem('accessToken', newAccess);
        headers['Authorization'] = `Bearer ${newAccess}`;
        res = await doFetch();
      } else {
        clearTokens();
        if (typeof window !== 'undefined') window.location.href = '/login';
        throw new ApiError(401, { detail: 'Session expired' });
      }
    } else {
      clearTokens();
      if (typeof window !== 'undefined') window.location.href = '/login';
      throw new ApiError(401, { detail: 'Not authenticated' });
    }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, body);
  }

  if (res.status === 204) return {} as T;
  return res.json();
}
