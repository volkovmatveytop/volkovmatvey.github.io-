/**
 * РАБОТАЮ — Workers API
 * Соответствует роутам backend/src/routes/workers.ts
 */
import { api } from './client.js';

// ── Типы ─────────────────────────────────────────────────

export type RatingLevel = 'A' | 'B' | 'C' | 'D';

export interface WorkerProfile {
  id: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  position: string;
  employeeNumber: string | null;
  avatarUrl: string | null;
  currentLevel: RatingLevel;
  currentScore: number;
  coinBalance: number;
  hiredAt: string;
  enterprise: { id: string; name: string; logoUrl: string | null };
  department: { id: string; name: string } | null;
}

export interface Rating {
  id: string;
  year: number;
  month: number;
  totalScore: number;
  level: RatingLevel;
  tasksScore: number;
  presenceScore: number;
  learningScore: number;
  initiativeScore: number;
  prevTotalScore: number | null;
}

export interface CoinTransaction {
  id: string;
  amount: number;
  type: string;
  description: string | null;
  createdAt: string;
}

// ── API-функции ───────────────────────────────────────────

/** P-01: Профиль текущего рабочего */
export async function getMyProfile(): Promise<{ worker: WorkerProfile }> {
  return api.get('/api/workers/me');
}

/** A-05: Привязать к предприятию */
export async function bindEnterprise(enterpriseCode: string): Promise<{
  enterprise: { id: string; name: string };
}> {
  return api.post('/api/workers/me/bind', { enterpriseCode });
}

/** R-01: Текущий рейтинг */
export async function getMyRating(): Promise<{ rating: Rating | null }> {
  return api.get('/api/workers/me/rating');
}

/** G-01: Баланс монет и история */
export async function getMyCoins(): Promise<{
  balance: number;
  transactions: CoinTransaction[];
}> {
  return api.get('/api/workers/me/coins');
}

/** R-01: История рейтинга (для графика) */
export async function getRatingHistory(limit = 6): Promise<{
  history: Array<{ year: number; month: number; score: number; level: RatingLevel }>;
}> {
  return api.get(`/api/workers/me/rating-history?limit=${limit}`);
}

// ── Утилиты ───────────────────────────────────────────────

export const RATING_LEVEL_COLOR: Record<RatingLevel, string> = {
  A: '#22C55E',
  B: '#3B82F6',
  C: '#F97316',
  D: '#EF4444',
};

export function getRatingDelta(current: number, prev: number | null): string {
  if (prev === null) return '';
  const delta = current - prev;
  if (delta > 0) return `+${delta.toFixed(1)}`;
  if (delta < 0) return delta.toFixed(1);
  return '±0';
}
