// W-08 · Уведомления · P1
import React, { useState } from 'react';
import { ArrowLeft, Bell, CheckCircle2, AlertTriangle, BookOpen, Coins, ClipboardList, CheckCheck, X } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
type NotifType = 'task' | 'alert' | 'learning' | 'coins' | 'system';

interface Notif {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  group: 'today' | 'yesterday';
  read: boolean;
}

const INITIAL: Notif[] = [
  { id: '1', type: 'alert',    title: 'Опоздание зафиксировано',      body: 'СКУД зафиксировал опоздание на 22 минуты.',           time: '08:22', group: 'today',     read: false },
  { id: '2', type: 'task',     title: 'Новая задача назначена',        body: 'Мастер назначил задачу «Проверка вентиляции».',       time: '09:15', group: 'today',     read: false },
  { id: '3', type: 'learning', title: 'Курс скоро истекает',           body: 'Курс «Охрана труда» нужно пройти до 10 мая.',        time: '10:00', group: 'today',     read: true  },
  { id: '4', type: 'coins',    title: 'Начислено +150 ISN',            body: 'За завершение курса «ЧПУ Базовый».',                 time: '11:30', group: 'today',     read: true  },
  { id: '5', type: 'task',     title: 'Задача выполнена',              body: '«Приёмка оборудования» подтверждена мастером.',      time: '14:00', group: 'today',     read: true  },
  { id: '6', type: 'system',   title: 'Расписание на неделю',          body: 'Новое расписание смен на 6–12 мая опубликовано.',    time: '18:45', group: 'yesterday', read: true  },
  { id: '7', type: 'coins',    title: 'Рента начислена',               body: '+850 ISN аренды за апрель начислены на счёт.',       time: '09:00', group: 'yesterday', read: true  },
  { id: '8', type: 'alert',    title: 'Инициатива одобрена',           body: 'Ваша инициатива «QR-коды на станках» одобрена. +200 ISN.', time: '15:00', group: 'yesterday', read: true },
];

const TYPE_CONFIG: Record<NotifType, { icon: React.ElementType; color: string; bg: string }> = {
  task:     { icon: ClipboardList, color: '#378ADD', bg: 'rgba(55,138,221,0.12)'  },
  alert:    { icon: AlertTriangle, color: '#EF9F27', bg: 'rgba(239,159,39,0.12)' },
  learning: { icon: BookOpen,      color: '#1D9E75', bg: 'rgba(29,158,117,0.12)' },
  coins:    { icon: Coins,         color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  system:   { icon: Bell,          color: '#8B8FA8', bg: 'rgba(139,143,168,0.12)'},
};

interface NotificationsProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const Notifications = ({ onBack, onNavigate }: NotificationsProps) => {
  const [notifs, setNotifs] = useState<Notif[]>(INITIAL);

  const markAllRead = () =>
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));

  const dismiss = (id: string) =>
    setNotifs(prev => prev.filter(n => n.id !== id));

  const unread = notifs.filter(n => !n.read).length;

  const today     = notifs.filter(n => n.group === 'today');
  const yesterday = notifs.filter(n => n.group === 'yesterday');

  const renderGroup = (label: string, items: Notif[]) =>
    items.length === 0 ? null : (
      <div className="mb-4">
        <p style={{ fontSize: 11, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10, paddingLeft: 4 }}>
          {label}
        </p>
        <div className="space-y-2">
          {items.map(n => {
            const tc = TYPE_CONFIG[n.type];
            const Icon = tc.icon;
            return (
              <div key={n.id} className="flex items-start gap-3 rounded-2xl p-4"
                style={{ background: n.read ? '#1A1D26' : '#1E2030', border: `1px solid ${n.read ? '#232638' : 'rgba(249,115,22,0.2)'}` }}>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: tc.bg }}>
                  <Icon size={18} color={tc.color} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p style={{ fontSize: 14, fontWeight: n.read ? 500 : 700, color: '#FFFFFF' }}>{n.title}</p>
                    <div className="flex items-center gap-2">
                      {!n.read && (
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#F97316' }} />
                      )}
                      <button onClick={() => dismiss(n.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                        <X size={13} color="#4B4F63" />
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.4 }}>{n.body}</p>
                  <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 4 }}>{n.time}</p>
                </div>
              </div>
            );
          })}
        </div>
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
        {unread > 0 && (
          <button onClick={markAllRead}
            className="flex items-center gap-2 px-3 py-2 rounded-2xl"
            style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.3)', fontSize: 12, fontWeight: 600, color: '#1D9E75', cursor: 'pointer' }}>
            <CheckCheck size={14} />
            Все прочитаны
          </button>
        )}
      </div>

      <div className="px-5">
        {renderGroup('Сегодня', today)}
        {renderGroup('Вчера', yesterday)}
        {notifs.length === 0 && (
          <div className="text-center py-20">
            <Bell size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 14, color: '#4B4F63' }}>Нет уведомлений</p>
          </div>
        )}
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default Notifications;
