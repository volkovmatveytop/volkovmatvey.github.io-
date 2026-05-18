/**
 * РАБОТАЮ — API Client
 * Тонкая обёртка над fetch с:
 * - автоматической подстановкой Bearer-токена
 * - автообновлением access token через refresh
 * - типизированными ответами
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BASE_URL: string = (import.meta as any).env?.['VITE_API_URL'] ?? 'http://localhost:4000';

// ── Хранилище токенов (in-memory, сбрасывается при перезагрузке) ──
// TODO: заменить на API — при появлении PWA offline перенести в IndexedDB
let accessToken: string | null = null;
let refreshToken: string | null = null;

export const tokenStore = {
  setTokens(access: string, refresh: string) {
    accessToken = access;
    refreshToken = refresh;
    // Refresh token дольше живёт → можно в sessionStorage для PWA
    sessionStorage.setItem('rabotayu_refresh', refresh);
  },
  getAccess: () => accessToken,
  getRefresh: () => refreshToken ?? sessionStorage.getItem('rabotayu_refresh'),
  clear() {
    accessToken = null;
    refreshToken = null;
    sessionStorage.removeItem('rabotayu_refresh');
  },
};

// ── Типы ───────────────────────────────────────────────────

export interface ApiError {
  error: string;
  code?: string;
  retryAfterSeconds?: number;
  attemptsLeft?: number;
}

export class ApiException extends Error {
  constructor(
    public readonly status: number,
    public readonly body: ApiError,
  ) {
    super(body.error ?? 'API Error');
    this.name = 'ApiException';
  }
}

// ── Обновление access token ────────────────────────────────
let refreshPromise: Promise<string> | null = null;

async function doRefresh(): Promise<string> {
  const rt = tokenStore.getRefresh();
  if (!rt) throw new ApiException(401, { error: 'Нет refresh token', code: 'NO_REFRESH' });

  const res = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: rt }),
  });

  if (!res.ok) {
    tokenStore.clear();
    throw new ApiException(401, { error: 'Сессия истекла', code: 'SESSION_EXPIRED' });
  }

  const data = await res.json() as { accessToken: string };
  accessToken = data.accessToken;
  return data.accessToken;
}

// Singleton refresh — не дублируем запросы при параллельных вызовах
function refreshOnce(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = doRefresh().finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
}

// ── Основная функция запроса ───────────────────────────────

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  skipAuth?: boolean;
  retry?: boolean; // внутренний флаг — уже повторяем после refresh
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', body, skipAuth = false, retry = false } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (!skipAuth && accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // 401 + есть refresh → пробуем обновить токен один раз
  if (res.status === 401 && !skipAuth && !retry && tokenStore.getRefresh()) {
    try {
      await refreshOnce();
      return apiRequest<T>(path, { ...options, retry: true });
    } catch {
      // refresh не удался — токены сброшены внутри refreshOnce
      throw new ApiException(401, { error: 'Сессия истекла', code: 'SESSION_EXPIRED' });
    }
  }

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({ error: `HTTP ${res.status}` })) as ApiError;
    throw new ApiException(res.status, errBody);
  }

  // 204 No Content
  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}

// ── Хелперы ────────────────────────────────────────────────
export const api = {
  get: <T>(path: string, opts?: Omit<RequestOptions, 'method' | 'body'>) =>
    apiRequest<T>(path, { ...opts, method: 'GET' }),

  post: <T>(path: string, body?: unknown, opts?: Omit<RequestOptions, 'method'>) =>
    apiRequest<T>(path, { ...opts, method: 'POST', body }),

  put: <T>(path: string, body?: unknown, opts?: Omit<RequestOptions, 'method'>) =>
    apiRequest<T>(path, { ...opts, method: 'PUT', body }),

  delete: <T>(path: string, opts?: Omit<RequestOptions, 'method' | 'body'>) =>
    apiRequest<T>(path, { ...opts, method: 'DELETE' }),
};
