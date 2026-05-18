/**
 * РАБОТАЮ — Shifts API
 * Соответствует роутам backend/src/routes/shifts.ts
 */
import { api } from './client.js';

// ── Типы ─────────────────────────────────────────────────

export type ShiftStatus = 'SCHEDULED' | 'ACTIVE' | 'COMPLETED' | 'MISSED' | 'CANCELLED';

export interface Shift {
  id: string;
  workerId: string;
  date: string;           // ISO date
  startTime: string;      // ISO datetime
  endTime: string;
  actualStart: string | null;
  actualEnd: string | null;
  status: ShiftStatus;
  lateMinutes: number;
  lateReason: string | null;
  departmentId: string | null;
  tasks?: ShiftTask[];
}

export interface ShiftTask {
  id: string;
  title: string;
  status: 'QUEUED' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED' | 'OVERDUE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface ShiftSummary {
  totalShifts: number;
  totalHours: number;
  missedShifts: number;
}

// ── API-функции ───────────────────────────────────────────

/** W-01/W-02: Смена сегодня (или null если нет) */
export async function getTodayShift(): Promise<{ shift: Shift | null }> {
  return api.get<{ shift: Shift | null }>('/api/shifts/today');
}

/** W-03: Начать смену через QR */
export async function scanQR(qrToken: string): Promise<{
  shift: Shift;
  lateMinutes: number;
  message: string;
}> {
  return api.post('/api/shifts/qr-scan', { qrToken });
}

/** W-04: Завершить активную смену */
export async function endShift(shiftId: string): Promise<{ shift: Shift }> {
  return api.post(`/api/shifts/${shiftId}/end`);
}

/** W-05: История смен */
export async function getShiftHistory(params?: {
  month?: number;
  year?: number;
}): Promise<{ shifts: Shift[]; summary: ShiftSummary }> {
  const qs = params
    ? `?${new URLSearchParams(Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)])
      )).toString()}`
    : '';
  return api.get(`/api/shifts/history${qs}`);
}

/** W-07: Отправить причину опоздания */
export async function reportLate(shiftId: string, reason?: string): Promise<{ message: string }> {
  return api.post(`/api/shifts/${shiftId}/late`, { reason });
}

// ── Утилиты ───────────────────────────────────────────────

/** Форматирует прошедшее время смены как «3ч 42м» */
export function formatElapsed(actualStart: string): string {
  const ms = Date.now() - new Date(actualStart).getTime();
  const totalMin = Math.floor(ms / 60_000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}ч ${String(m).padStart(2, '0')}м`;
}

/** Форматирует оставшееся время смены */
export function formatRemaining(endTime: string): string {
  const ms = new Date(endTime).getTime() - Date.now();
  if (ms <= 0) return '0ч 00м';
  const totalMin = Math.floor(ms / 60_000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}ч ${String(m).padStart(2, '0')}м`;
}
