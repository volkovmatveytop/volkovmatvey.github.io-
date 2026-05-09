// M-13 · Системные состояния (веб) · P1
// Переиспользуемые компоненты: offline banner, loading skeletons, error banner
import React, { useEffect, useState } from 'react';
import { WifiOff, AlertCircle, RefreshCw, Loader2 } from 'lucide-react';

// ─── Offline Banner ────────────────────────────────────────────────────────────

export const OfflineBanner = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(239,159,39,0.12)',
        borderBottom: '1px solid rgba(239,159,39,0.3)',
        padding: '10px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <WifiOff size={16} color="#EF9F27" />
      <span style={{ color: '#EF9F27', fontSize: 13, fontWeight: 600 }}>
        Нет соединения
      </span>
      <span style={{ color: '#8B8FA8', fontSize: 13, marginLeft: 4 }}>
        · данные могут быть устаревшими
      </span>
    </div>
  );
};

// ─── Error Banner ──────────────────────────────────────────────────────────────

interface ErrorBannerProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorBanner = ({
  message = 'Не удалось загрузить данные',
  onRetry,
}: ErrorBannerProps) => (
  <div
    style={{
      background: 'rgba(226,75,74,0.08)',
      border: '1px solid rgba(226,75,74,0.25)',
      borderRadius: 12,
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    <AlertCircle size={18} color="#E24B4A" style={{ flexShrink: 0 }} />
    <span style={{ color: '#E2E4EC', fontSize: 13, flex: 1 }}>{message}</span>
    {onRetry && (
      <button
        onClick={onRetry}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(226,75,74,0.15)',
          border: '1px solid rgba(226,75,74,0.3)',
          borderRadius: 8,
          padding: '6px 12px',
          color: '#E24B4A',
          fontSize: 12,
          fontWeight: 700,
          cursor: 'pointer',
          flexShrink: 0,
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <RefreshCw size={13} />
        Обновить
      </button>
    )}
  </div>
);

// ─── Loading Spinner ───────────────────────────────────────────────────────────

interface LoadingSpinnerProps {
  size?: number;
  label?: string;
}

export const LoadingSpinner = ({ size = 24, label }: LoadingSpinnerProps) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      padding: 32,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    <Loader2
      size={size}
      color="#F97316"
      style={{ animation: 'spin 1s linear infinite' }}
    />
    {label && (
      <span style={{ color: '#8B8FA8', fontSize: 13 }}>{label}</span>
    )}
    <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
  </div>
);

// ─── Skeleton Components ───────────────────────────────────────────────────────

const Shimmer = ({ width, height, borderRadius = 8, style }: {
  width?: number | string;
  height: number;
  borderRadius?: number;
  style?: React.CSSProperties;
}) => (
  <div
    style={{
      width: width ?? '100%',
      height,
      borderRadius,
      background: 'linear-gradient(90deg, #1A1D26 25%, #232638 50%, #1A1D26 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.4s ease-in-out infinite',
      ...style,
    }}
  />
);

// Скелетон одной строки таблицы
export const TableRowSkeleton = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '12px 0',
      borderBottom: '1px solid #1A1D26',
    }}
  >
    <Shimmer width={36} height={36} borderRadius={18} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Shimmer height={14} width="55%" />
      <Shimmer height={11} width="35%" />
    </div>
    <Shimmer width={60} height={24} borderRadius={12} />
    <Shimmer width={80} height={14} />
  </div>
);

// Скелетон таблицы (n строк)
export const TableSkeleton = ({ rows = 6 }: { rows?: number }) => (
  <div
    style={{
      background: '#1A1D26',
      border: '1px solid #232638',
      borderRadius: 16,
      padding: '0 20px',
    }}
  >
    {/* Заголовок */}
    <div
      style={{
        display: 'flex',
        gap: 16,
        padding: '14px 0',
        borderBottom: '1px solid #232638',
      }}
    >
      {[60, 100, 80, 70, 90].map((w, i) => (
        <React.Fragment key={i}>
          <Shimmer width={w} height={12} />
        </React.Fragment>
      ))}
    </div>
    {/* Строки */}
    {Array.from({ length: rows }).map((_, i) => (
      <TableRowSkeleton key={i} />
    ))}
    <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);

// Скелетон карточки (дашборд)
export const CardSkeleton = ({ height = 120 }: { height?: number }) => (
  <div
    style={{
      background: '#1A1D26',
      border: '1px solid #232638',
      borderRadius: 16,
      padding: 20,
      height,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Shimmer height={12} width="40%" />
      <Shimmer width={32} height={32} borderRadius={8} />
    </div>
    <Shimmer height={28} width="60%" />
    <Shimmer height={10} width="45%" />
    <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);

// Скелетон сетки карточек (2 колонки)
export const CardGridSkeleton = ({ count = 4 }: { count?: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
    {Array.from({ length: count }).map((_, i) => (
      <React.Fragment key={i}>
        <CardSkeleton height={110} />
      </React.Fragment>
    ))}
  </div>
);

// Скелетон полноэкранной загрузки для Master Web
export const MasterPageSkeleton = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      fontFamily: 'Inter, sans-serif',
    }}
  >
    {/* Заголовок страницы */}
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Shimmer height={24} width={200} />
        <Shimmer height={13} width={140} />
      </div>
      <Shimmer height={40} width={140} borderRadius={10} />
    </div>

    {/* Карточки метрик */}
    <CardGridSkeleton count={4} />

    {/* Таблица */}
    <TableSkeleton rows={8} />
  </div>
);

// Скелетон строки списка сотрудников
export const WorkerRowSkeleton = () => (
  <div
    style={{
      background: '#1A1D26',
      border: '1px solid #232638',
      borderRadius: 12,
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
    }}
  >
    <Shimmer width={44} height={44} borderRadius={22} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>
      <Shimmer height={14} width="50%" />
      <Shimmer height={11} width="35%" />
    </div>
    <Shimmer width={44} height={24} borderRadius={12} />
    <Shimmer width={32} height={32} borderRadius={8} />
    <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
  </div>
);

// Скелетон списка рабочих (Team screen)
export const WorkerListSkeleton = ({ count = 5 }: { count?: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    {Array.from({ length: count }).map((_, i) => (
      <WorkerRowSkeleton key={i} />
    ))}
  </div>
);

// ─── Empty State ───────────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState = ({ icon, title, description, action }: EmptyStateProps) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px',
      textAlign: 'center',
      fontFamily: 'Inter, sans-serif',
    }}
  >
    {icon && (
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: '#1A1D26',
          border: '1px solid #232638',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
        }}
      >
        {icon}
      </div>
    )}
    <div style={{ color: '#E2E4EC', fontSize: 16, fontWeight: 700, marginBottom: 6 }}>
      {title}
    </div>
    {description && (
      <div style={{ color: '#8B8FA8', fontSize: 13, lineHeight: 1.5, maxWidth: 320 }}>
        {description}
      </div>
    )}
    {action && (
      <button
        onClick={action.onClick}
        style={{
          marginTop: 20,
          height: 40,
          padding: '0 20px',
          borderRadius: 10,
          background: '#F97316',
          border: 'none',
          color: '#fff',
          fontSize: 14,
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {action.label}
      </button>
    )}
  </div>
);
