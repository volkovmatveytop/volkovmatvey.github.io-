// SYS-02 · Ошибка · P1
// SYS-03 · Пустое состояние · P1
// SYS-04 · Skeleton-загрузка · P1
// Переиспользуемые компоненты для Worker PWA
import React from 'react';
import { AlertTriangle, MessageCircle, RefreshCw, BookOpen, CheckSquare, Star, Wallet, Bell } from 'lucide-react';
import { Screen } from '../../../types';

// ─── SYS-02 · Экран ошибки ────────────────────────────────────────────────────

interface ErrorScreenProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onSupport?: () => void;
}

export const ErrorScreen = ({
  title = 'Что-то пошло не так',
  message = 'Не удалось загрузить данные. Попробуйте ещё раз или напишите в поддержку.',
  onRetry,
  onSupport,
}: ErrorScreenProps) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 320,
      padding: '40px 24px',
      fontFamily: 'Inter, sans-serif',
      textAlign: 'center',
    }}
  >
    {/* Иллюстрация */}
    <div
      style={{
        width: 88,
        height: 88,
        borderRadius: '50%',
        background: 'rgba(226,75,74,0.08)',
        border: '2px solid rgba(226,75,74,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
      }}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Сломанный экран */}
        <rect x="4" y="8" width="40" height="28" rx="4" stroke="#E24B4A" strokeWidth="2.5" fill="none"/>
        <line x1="24" y1="8" x2="18" y2="36" stroke="#E24B4A" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
        <line x1="18" y1="20" x2="28" y2="20" stroke="#E24B4A" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
        <line x1="16" y1="40" x2="32" y2="40" stroke="#4B4F63" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="24" y1="36" x2="24" y2="40" stroke="#4B4F63" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="34" cy="16" r="3" fill="#E24B4A" opacity="0.6"/>
      </svg>
    </div>

    <h2 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>
      {title}
    </h2>
    <p style={{ color: '#8B8FA8', fontSize: 13, margin: '0 0 24px', lineHeight: 1.6, maxWidth: 280 }}>
      {message}
    </p>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 300 }}>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            height: 52,
            borderRadius: 14,
            background: '#F97316',
            border: 'none',
            color: '#fff',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <RefreshCw size={18} />
          Попробовать снова
        </button>
      )}
      {onSupport && (
        <button
          onClick={onSupport}
          style={{
            height: 52,
            borderRadius: 14,
            background: 'transparent',
            border: '1px solid #232638',
            color: '#8B8FA8',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <MessageCircle size={18} />
          Написать в поддержку
        </button>
      )}
    </div>
  </div>
);

// ─── SYS-03 · Пустые состояния ────────────────────────────────────────────────

interface EmptyStateWorkerProps {
  section: 'tasks' | 'courses' | 'rating' | 'notifications' | 'documents' | 'news' | 'chat';
  onAction?: () => void;
}

const EMPTY_CONFIGS = {
  tasks: {
    emoji: '✅',
    title: 'Задач пока нет — хороший знак!',
    subtitle: 'Мастер ещё не назначил задачи на сегодня. Используй время для обучения.',
    action: 'Перейти к курсам',
    bgColor: '#1D9E75',
  },
  courses: {
    emoji: '📚',
    title: 'Курсов ещё нет',
    subtitle: 'HR-менеджер пока не назначил курсы. Загляни в каталог и выбери сам.',
    action: 'Открыть каталог',
    bgColor: '#378ADD',
  },
  rating: {
    emoji: '⭐',
    title: 'Рейтинг формируется',
    subtitle: 'Данных пока недостаточно. Отработай несколько смен, и рейтинг появится.',
    action: null,
    bgColor: '#F97316',
  },
  notifications: {
    emoji: '🔔',
    title: 'Уведомлений нет',
    subtitle: 'Все прочитано. Сюда придут напоминания о сменах, задачах и документах.',
    action: null,
    bgColor: '#A78BFA',
  },
  documents: {
    emoji: '📄',
    title: 'Документов нет',
    subtitle: 'Документы на подпись появятся здесь. Сейчас всё чисто.',
    action: null,
    bgColor: '#EF9F27',
  },
  news: {
    emoji: '📰',
    title: 'Новостей пока нет',
    subtitle: 'HR-менеджер ещё не публиковал новости. Заходи позже.',
    action: null,
    bgColor: '#378ADD',
  },
  chat: {
    emoji: '💬',
    title: 'Сообщений нет',
    subtitle: 'Напиши первым или дождись ответа от HR или мастера.',
    action: 'Написать',
    bgColor: '#1D9E75',
  },
} as const;

export const EmptyStateWorker = ({ section, onAction }: EmptyStateWorkerProps) => {
  const cfg = EMPTY_CONFIGS[section];
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 32px',
        textAlign: 'center',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Эмодзи в круге */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: `${cfg.bgColor}15`,
          border: `2px solid ${cfg.bgColor}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 32,
          marginBottom: 16,
        }}
      >
        {cfg.emoji}
      </div>
      <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 700, margin: '0 0 8px' }}>
        {cfg.title}
      </h3>
      <p style={{ color: '#8B8FA8', fontSize: 13, margin: '0 0 20px', lineHeight: 1.6, maxWidth: 260 }}>
        {cfg.subtitle}
      </p>
      {cfg.action && onAction && (
        <button
          onClick={onAction}
          style={{
            height: 44,
            padding: '0 20px',
            borderRadius: 12,
            background: cfg.bgColor,
            border: 'none',
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {cfg.action}
        </button>
      )}
    </div>
  );
};

// ─── SYS-04 · Skeleton-загрузка ───────────────────────────────────────────────

// Shimmer-блок
const Shimmer = ({ w, h, r = 8 }: { w?: number | string; h: number; r?: number }) => (
  <div
    style={{
      width: w ?? '100%',
      height: h,
      borderRadius: r,
      background: 'linear-gradient(90deg, #1A1D26 25%, #232638 50%, #1A1D26 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmerPwa 1.4s ease-in-out infinite',
      flexShrink: 0,
    }}
  />
);

// Скелетон главного экрана (Dashboard)
export const DashboardSkeleton = () => (
  <div
    style={{
      padding: '56px 20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    {/* Шапка */}
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Shimmer w={100} h={12} />
        <Shimmer w={200} h={24} r={10} />
      </div>
      <Shimmer w={36} h={36} r={18} />
    </div>
    {/* Карточка смены */}
    <Shimmer h={120} r={16} />
    {/* Две карточки */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      <Shimmer h={80} r={14} />
      <Shimmer h={80} r={14} />
    </div>
    {/* Карточка монет */}
    <Shimmer h={72} r={14} />
    {/* Новости */}
    <Shimmer w={120} h={14} />
    <Shimmer h={90} r={14} />
    <Shimmer h={90} r={14} />
    <style>{`@keyframes shimmerPwa { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);

// Скелетон списка задач
export const TaskListSkeleton = () => (
  <div
    style={{
      padding: '56px 20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    <Shimmer w={180} h={22} r={10} />
    <Shimmer w={240} h={36} r={20} />
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        style={{
          background: '#1A1D26',
          borderRadius: 14,
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div style={{ width: 4, height: 52, borderRadius: 2, background: '#232638', flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Shimmer h={14} w="70%" />
          <Shimmer h={11} w="50%" />
        </div>
        <Shimmer w={60} h={28} r={14} />
      </div>
    ))}
    <style>{`@keyframes shimmerPwa { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);

// Скелетон рейтинга
export const RatingSkeleton = () => (
  <div
    style={{
      padding: '56px 20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    <Shimmer w={160} h={22} r={10} />
    {/* Большой круг рейтинга */}
    <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
      <Shimmer w={160} h={160} r={80} />
    </div>
    {/* 4 карточки категорий */}
    {[...Array(4)].map((_, i) => (
      <div
        key={i}
        style={{
          background: '#1A1D26',
          borderRadius: 14,
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Shimmer w="45%" h={13} />
          <Shimmer w={40} h={13} />
        </div>
        <Shimmer h={6} r={3} />
      </div>
    ))}
    <style>{`@keyframes shimmerPwa { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);

// Скелетон каталога курсов
export const CourseCatalogSkeleton = () => (
  <div
    style={{
      padding: '56px 20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    <Shimmer w={140} h={22} r={10} />
    <Shimmer h={44} r={12} />
    {[...Array(4)].map((_, i) => (
      <div
        key={i}
        style={{
          background: '#1A1D26',
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        <Shimmer h={120} r={0} />
        <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Shimmer h={16} w="80%" />
          <Shimmer h={11} w="55%" />
          <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
            <Shimmer w={80} h={28} r={14} />
            <Shimmer w={100} h={28} r={14} />
          </div>
        </div>
      </div>
    ))}
    <style>{`@keyframes shimmerPwa { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);
