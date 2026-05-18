/**
 * РАБОТАЮ — Auth API
 * Соответствует роутам backend/src/routes/auth.ts
 */
import { api, tokenStore } from './client.js';

// ── Типы ответов ──────────────────────────────────────────

export interface SendOtpResponse {
  message: string;
  phone: string;
}

export interface VerifyOtpResponse {
  accessToken: string;
  refreshToken: string;
  isNewUser: boolean;
  user: {
    id: string;
    phone: string;
    role: 'WORKER' | 'MASTER' | 'HR' | 'ADMIN';
    workerId: string | null;
    needsEnterpriseBinding: boolean;
  };
}

export interface RefreshResponse {
  accessToken: string;
}

// ── API-функции ───────────────────────────────────────────

/**
 * A-02: Запросить SMS-код
 */
export async function sendOtp(phone: string): Promise<SendOtpResponse> {
  return api.post<SendOtpResponse>('/api/auth/send-otp', { phone }, { skipAuth: true });
}

/**
 * A-03: Подтвердить SMS-код → получить токены
 */
export async function verifyOtp(
  phone: string,
  code: string,
  deviceInfo?: string,
): Promise<VerifyOtpResponse> {
  const result = await api.post<VerifyOtpResponse>(
    '/api/auth/verify-otp',
    { phone, code, deviceInfo },
    { skipAuth: true },
  );

  // Сохраняем токены сразу
  tokenStore.setTokens(result.accessToken, result.refreshToken);

  return result;
}

/**
 * Выход — отзываем refresh token
 */
export async function logout(): Promise<void> {
  const rt = tokenStore.getRefresh();
  try {
    await api.post<void>('/api/auth/logout', { refreshToken: rt });
  } finally {
    tokenStore.clear();
  }
}

/**
 * Нормализует телефон к формату +7XXXXXXXXXX
 */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  // Поддержка форматов: 79001234567, 89001234567, 9001234567
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    return `+7${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `+7${digits}`;
  }
  return `+7${digits}`;
}
