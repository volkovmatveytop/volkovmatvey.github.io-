// SYS-01 · Офлайн · P1
import React, { useState } from 'react';
import { WifiOff, FileText, CheckSquare, Star, RefreshCw } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface OfflineScreenProps {
  onRetry: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API — данные из локального кэша Service Worker
const CACHED_ITEMS = [
  {
    icon: FileText,
    label: 'Расчётный лист',
    detail: 'Апрель 2025 · 48 350 ₽',
    screen: 'pay-slip' as Screen,
    color: '#1D9E75',
  },
  {
    icon: CheckSquare,
    label: 'Список задач',
    detail: '7 задач · последнее обновление сегодня',
    screen: 'task-list' as Screen,
    color: '#378ADD',
  },
  {
    icon: Star,
    label: 'Мой рейтинг',
    detail: 'A · 98.4 балла',
    screen: 'rating-detail' as Screen,
    color: '#F97316',
  },
];

const OfflineScreen = ({ onRetry, onNavigate }: OfflineScreenProps) => {
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      onRetry();
    }, 1500);
  };

  return (
    <div
      className="min-h-screen pb-32 flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Иллюстрация */}
      <div
        className="flex flex-col items-center justify-center"
        style={{ paddingTop: 80, paddingBottom: 40, paddingLeft: 32, paddingRight: 32 }}
      >
        {/* SVG — перечёркнутый кабель */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'rgba(139,143,168,0.08)',
            border: '2px solid rgba(139,143,168,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 28,
          }}
        >
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Провод */}
            <path d="M8 32 Q16 20 32 20 Q48 20 56 32" stroke="#4B4F63" strokeWidth="3" strokeLinecap="round" fill="none"/>
            <path d="M8 40 Q16 28 32 28 Q48 28 56 40" stroke="#4B4F63" strokeWidth="3" strokeLinecap="round" fill="none"/>
            {/* Вилка слева */}
            <rect x="4" y="28" width="8" height="16" rx="2" fill="#4B4F63"/>
            <line x1="6" y1="24" x2="6" y2="28" stroke="#4B4F63" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="10" y1="24" x2="10" y2="28" stroke="#4B4F63" strokeWidth="2.5" strokeLinecap="round"/>
            {/* Разрыв по центру */}
            <circle cx="32" cy="34" r="6" fill="#0D0F14" stroke="#E24B4A" strokeWidth="2"/>
            <line x1="29" y1="31" x2="35" y2="37" stroke="#E24B4A" strokeWidth="2" strokeLinecap="round"/>
            <line x1="35" y1="31" x2="29" y2="37" stroke="#E24B4A" strokeWidth="2" strokeLinecap="round"/>
            {/* Розетка справа */}
            <rect x="52" y="28" width="8" height="16" rx="2" fill="#4B4F63"/>
            <circle cx="56" cy="34" r="1.5" fill="#0D0F14"/>
            <circle cx="56" cy="38" r="1.5" fill="#0D0F14"/>
          </svg>
        </div>

        <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 800, margin: 0, textAlign: 'center' }}>
          Нет подключения
        </h1>
        <p style={{ color: '#8B8FA8', fontSize: 14, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Проверьте Wi-Fi или мобильный интернет.{'\n'}
          Часть данных доступна в кэше.
        </p>
      </div>

      {/* Кэшированные данные */}
      <div className="px-5" style={{ flex: 1 }}>
        <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 12 }}>
          ДОСТУПНО ОФЛАЙН
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CACHED_ITEMS.map(({ icon: Icon, label, detail, screen, color }) => (
            <button
              key={screen}
              onClick={() => onNavigate(screen)}
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 14,
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: `${color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={20} color={color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>{label}</div>
                <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>{detail}</div>
              </div>
              <div
                style={{
                  background: 'rgba(29,158,117,0.1)',
                  color: '#1D9E75',
                  borderRadius: 6,
                  padding: '2px 8px',
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                Кэш
              </div>
            </button>
          ))}
        </div>

        {/* Предупреждение */}
        <div
          style={{
            background: 'rgba(239,159,39,0.08)',
            border: '1px solid rgba(239,159,39,0.2)',
            borderRadius: 12,
            padding: '12px 14px',
            marginTop: 16,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <WifiOff size={15} color="#EF9F27" style={{ flexShrink: 0, marginTop: 1 }} />
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
            Кэшированные данные могут быть устаревшими. Начало смены и отправка задач недоступны без сети.
          </p>
        </div>
      </div>

      {/* Кнопка */}
      <div className="px-5" style={{ paddingBottom: 24, paddingTop: 20 }}>
        <button
          onClick={handleRetry}
          disabled={retrying}
          style={{
            width: '100%',
            height: 52,
            borderRadius: 16,
            background: retrying ? '#232638' : '#F97316',
            border: 'none',
            color: retrying ? '#8B8FA8' : '#fff',
            fontSize: 15,
            fontWeight: 700,
            cursor: retrying ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transition: 'background 0.2s',
          }}
        >
          <RefreshCw
            size={18}
            style={retrying ? { animation: 'spin 1s linear infinite' } : undefined}
          />
          {retrying ? 'Проверяем соединение...' : 'Попробовать снова'}
        </button>
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default OfflineScreen;
