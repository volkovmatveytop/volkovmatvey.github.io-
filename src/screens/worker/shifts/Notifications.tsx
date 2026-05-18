// W-08 · Уведомления · P1
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft, Bell, AlertTriangle, BookOpen, ClipboardList, CheckCheck, Trash2, Loader, RefreshCw } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';
import {
  getNotifications,
  markAllRead as apiMarkAllRead,
  deleteNotification,
  type Notification,
  type NotificationType,
} from '../../../api/notifications';

// ── Маппинг типов уведомлений → UI ────────────────────────
const TYPE_CONFIG: Record<NotificationType, { icon: React.ElementType; color: string; bg: string }> = {
  SHIFT_START:    { icon: Bell,          color: '#1D9E75', bg: 'rgba(29,158,117,0.12)'  },
  SHIFT_END:      { icon: Bell,          color: '#8B8FA8', bg: 'rgba(139,143,168,0.12)' },
  TASK_ASSIGNED:  { icon: ClipboardList, color: '#378ADD', bg: 'rgba(55,138,221,0.12)'  },
  TASK_OVERDUE:   { icon: AlertTriangle, color: '#E24B4A', bg: 'rgba(226,75,74,0.12)'   },
  RATING_UPDATE:  { icon: Bell,          color: '#F97316', bg: 'rgba(249,115,22,0.12)'  },
  COIN_EARNED:    { icon: Bell,          color: '#EF9F27', bg: 'rgba(239,159,39,0.12)'  },
  COURSE_ASSIGNED:{ icon: BookOpen,      color: '#1D9E75', bg: 'rgba(29,158,117,0.12)'  },
  SYSTEM:         { icon: Bell,          color: '#8B8FA8', bg: 'rgba(139,143,168,0.12)' },
};

// ── Форматирование времени ─────────────────────────────────
const formatTime = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
};

const isToday = (iso: string): boolean => {
  const d = new Date(iso);
  const now = new Date();
  return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
};

const isYesterday = (iso: string): boolean => {
  const d = new Date(iso);
  const yest = new Date();
  yest.setDate(yest.getDate() - 1);
  return d.getDate() === yest.getDate() && d.getMonth() === yest.getMonth() && d.getFullYear() === yest.getFullYear();
};

// ── Swipeable card ─────────────────────────────────────────
interface SwipeCardProps {
  key?: React.Key; // React 19: key нужно явно объявлять
  notif: Notification;
  onDismiss: (id: string) => void;
}

const SWIPE_THRESHOLD = 80;

const SwipeCard = ({ notif: n, onDismiss }: SwipeCardProps) => {
  const tc = TYPE_CONFIG[n.type] ?? TYPE_CONFIG['SYSTEM'];
  const Icon = tc.icon;

  const [offsetX, setOffsetX]       = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);
  const touchStartX   = useRef(0);
  const touchStartY   = useRef(0);
  const isHorizontal  = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
    isHorizontal.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;

    if (!isHorizontal.current && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
      isHorizontal.current = Math.abs(dx) > Math.abs(dy);
    }
    if (!isHorizontal.current) return;
    if (dx < 0) {
      e.preventDefault();
      setOffsetX(Math.max(dx, -150));
    }
  };

  const handleTouchEnd = () => {
    if (!isHorizontal.current) return;
    if (offsetX < -SWIPE_THRESHOLD) {
      setIsDismissed(true);
      setTimeout(() => onDismiss(n.id), 280);
    } else {
      setOffsetX(0);
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl mb-2"
      style={{ height: isDismissed ? 0 : undefined, transition: isDismissed ? 'height 0.28s ease' : undefined }}
    >
      {/* Подложка удаления */}
      <div
        className="absolute inset-y-0 right-0 flex items-center justify-center px-6 rounded-2xl"
        style={{ background: 'rgba(226,75,74,0.15)', minWidth: 80 }}
      >
        <Trash2 size={20} color="#E24B4A" />
      </div>

      {/* Карточка */}
      <div
        className="relative flex items-start gap-3 rounded-2xl p-4"
        style={{
          background: n.isRead ? '#1A1D26' : '#1E2030',
          border: `1px solid ${n.isRead ? '#232638' : 'rgba(249,115,22,0.2)'}`,
          transform: `translateX(${isDismissed ? -120 : offsetX}px)`,
          transition: offsetX === 0 || isDismissed ? 'transform 0.25s ease' : undefined,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: tc.bg }}>
          <Icon size={18} color={tc.color} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="flex-1 truncate"
              style={{ fontSize: 14, fontWeight: n.isRead ? 500 : 700, color: '#FFFFFF' }}>
              {n.title}
            </p>
            {!n.isRead && (
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#F97316' }} />
            )}
          </div>
          <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.4 }}>{n.body}</p>
          <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 4 }}>
            {formatTime(n.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

// ── Главный компонент ──────────────────────────────────────

interface NotificationsProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const Notifications = ({ onBack, onNavigate }: NotificationsProps) => {
  const [notifs, setNotifs]   = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getNotifications();
      setNotifs(res.notifications);
    } catch {
      setError('Не удалось загрузить уведомления');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const handleMarkAllRead = async () => {
    try {
      await apiMarkAllRead();
      setNotifs(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch {
      // Оптимистично обновляем UI даже при ошибке API
      setNotifs(prev => prev.map(n => ({ ...n, isRead: true })));
    }
  };

  const handleDismiss = async (id: string) => {
    // Оптимистичное удаление
    setNotifs(prev => prev.filter(n => n.id !== id));
    try {
      await deleteNotification(id);
    } catch {
      // Если API ошибка — уже убрали из UI, не восстанавливаем
    }
  };

  const unread    = notifs.filter(n => !n.isRead).length;
  const today     = notifs.filter(n => isToday(n.createdAt));
  const yesterday = notifs.filter(n => isYesterday(n.createdAt));
  const older     = notifs.filter(n => !isToday(n.createdAt) && !isYesterday(n.createdAt));

  const renderGroup = (label: string, items: Notification[]) =>
    items.length === 0 ? null : (
      <div className="mb-4">
        <p style={{ fontSize: 11, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10, paddingLeft: 4 }}>
          {label}
        </p>
        {items.map(n => (
          <SwipeCard key={n.id} notif={n} onDismiss={handleDismiss} />
        ))}
      </div>
    );

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center justify-between px-5 pt-14 pb-5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <ArrowLeft size={20} color="#E2E4EC" />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Уведомления</h1>
            {unread > 0 && (
              <p style={{ fontSize: 12, color: '#F97316' }}>{unread} непрочитанных</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => void load()}
            className="w-10 h-10 flex items-center justify-center rounded-2xl"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <RefreshCw size={15} color={loading ? '#F97316' : '#8B8FA8'}
              style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
          </button>
          {unread > 0 && (
            <button onClick={() => void handleMarkAllRead()}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl"
              style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.3)', fontSize: 12, fontWeight: 600, color: '#1D9E75', cursor: 'pointer' }}>
              <CheckCheck size={14} />
              Все прочитаны
            </button>
          )}
        </div>
      </div>

      {/* Подсказка */}
      {!loading && notifs.length > 0 && (
        <p className="px-5 mb-4" style={{ fontSize: 12, color: '#4B4F63' }}>
          ← Свайп влево чтобы удалить
        </p>
      )}

      <div className="px-5">
        {loading && (
          <div className="flex flex-col items-center py-16 gap-3">
            <Loader size={32} color="#F97316" className="animate-spin" />
            <p style={{ fontSize: 14, color: '#4B4F63' }}>Загружаем уведомления…</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl p-5 text-center mb-4"
            style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}>
            <p style={{ fontSize: 14, color: '#E24B4A', marginBottom: 12 }}>{error}</p>
            <button onClick={() => void load()}
              className="px-5 py-2 rounded-xl"
              style={{ background: '#F97316', border: 'none', fontSize: 13, fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}>
              Повторить
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {renderGroup('Сегодня', today)}
            {renderGroup('Вчера', yesterday)}
            {renderGroup('Ранее', older)}
            {notifs.length === 0 && (
              <div className="text-center py-20">
                <Bell size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
                <p style={{ fontSize: 14, color: '#4B4F63' }}>Нет уведомлений</p>
              </div>
            )}
          </>
        )}
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default Notifications;
