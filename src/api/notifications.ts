/**
 * РАБОТАЮ — Notifications API
 */
import { api } from './client.js';

export type NotificationType =
  | 'SHIFT_START' | 'SHIFT_END'
  | 'TASK_ASSIGNED' | 'TASK_OVERDUE'
  | 'RATING_UPDATE' | 'COIN_EARNED'
  | 'COURSE_ASSIGNED' | 'SYSTEM';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  url: string | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export async function getNotifications(): Promise<{
  notifications: Notification[];
  unreadCount: number;
}> {
  return api.get('/api/notifications');
}

export async function markAllRead(): Promise<{ message: string }> {
  return api.post('/api/notifications/read-all');
}

export async function deleteNotification(id: string): Promise<void> {
  return api.delete(`/api/notifications/${id}`);
}
