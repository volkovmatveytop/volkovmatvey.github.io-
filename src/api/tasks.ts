/**
 * РАБОТАЮ — Tasks API
 * Соответствует роутам backend/src/routes/tasks.ts
 */
import { api } from './client.js';

// ── Типы ─────────────────────────────────────────────────

export type TaskStatus = 'QUEUED' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED' | 'OVERDUE';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  location: string | null;
  deadline: string | null;
  completedAt: string | null;
  workerComment: string | null;
  masterComment: string | null;
  shiftId: string | null;
}

export interface TaskStats {
  total: number;
  done: number;
  inProgress: number;
  queued: number;
}

// ── API-функции ───────────────────────────────────────────

/** T-01: Список задач рабочего */
export async function getTasks(params?: {
  status?: TaskStatus;
  shiftId?: string;
}): Promise<{ tasks: Task[]; stats: TaskStats }> {
  const qs = params
    ? `?${new URLSearchParams(Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)])
      )).toString()}`
    : '';
  return api.get(`/api/tasks${qs}`);
}

/** T-02: Детальная карточка задачи */
export async function getTask(taskId: string): Promise<{ task: Task }> {
  return api.get(`/api/tasks/${taskId}`);
}

/** T-02: Обновить статус */
export async function updateTaskStatus(
  taskId: string,
  status: 'IN_PROGRESS' | 'DONE',
): Promise<{ task: Task }> {
  return api.put(`/api/tasks/${taskId}/status`, { status });
}

/** T-02: Сохранить комментарий рабочего */
export async function addTaskComment(
  taskId: string,
  comment: string,
): Promise<{ task: Task }> {
  return api.put(`/api/tasks/${taskId}/comment`, { comment });
}

// ── Утилиты ───────────────────────────────────────────────

/** Локализованный статус → label для UI */
export const TASK_STATUS_LABEL: Record<TaskStatus, string> = {
  QUEUED:      'Новая',
  IN_PROGRESS: 'В работе',
  DONE:        'Выполнено',
  CANCELLED:   'Отменено',
  OVERDUE:     'Просрочена',
};

export const TASK_PRIORITY_LABEL: Record<TaskPriority, string> = {
  LOW:      'Низкий',
  MEDIUM:   'Средний',
  HIGH:     'Высокий',
  CRITICAL: 'Критический',
};

export const TASK_PRIORITY_COLOR: Record<TaskPriority, string> = {
  LOW:      '#1D9E75',
  MEDIUM:   '#EF9F27',
  HIGH:     '#E24B4A',
  CRITICAL: '#B91C1C',
};
