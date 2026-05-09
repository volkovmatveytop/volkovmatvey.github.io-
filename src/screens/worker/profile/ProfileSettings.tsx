// P-05 · Настройки профиля · P1
import React, { useState } from 'react';
import { ArrowLeft, Camera, Bell, Globe, Moon, LogOut, ChevronRight, ToggleRight, ToggleLeft } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  name: 'Виктор Петров',
  phone: '+7 900 123 45 67',
  initials: 'ВП',
};

type NotifKey = 'shifts' | 'tasks' | 'learning' | 'coins' | 'news';

const NOTIF_LABELS: Record<NotifKey, string> = {
  shifts:   'Начало/конец смены',
  tasks:    'Новые задачи',
  learning: 'Напоминания о курсах',
  coins:    'Начисления монет',
  news:     'Новости предприятия',
};

interface ProfileSettingsProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const ProfileSettings = ({ onBack, onNavigate }: ProfileSettingsProps) => {
  const [notifs, setNotifs] = useState<Record<NotifKey, boolean>>({
    shifts: true, tasks: true, learning: true, coins: false, news: false,
  });
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [lang, setLang] = useState('ru');

  const toggleNotif = (k: NotifKey) =>
    setNotifs(prev => ({ ...prev, [k]: !prev[k] }));

  const Toggle = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
    <button onClick={onClick} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
      {on
        ? <ToggleRight size={30} color="#F97316" />
        : <ToggleLeft  size={30} color="#4B4F63" />
      }
    </button>
  );

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Настройки</h1>
      </div>

      {/* Аватар */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative w-20 h-20 rounded-full flex items-center justify-center mb-3"
          style={{ background: 'rgba(249,115,22,0.15)', fontSize: 28, fontWeight: 700, color: '#F97316' }}>
          {MOCK.initials}
          <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: '#F97316', border: 'none', cursor: 'pointer' }}>
            <Camera size={13} color="#FFFFFF" />
          </button>
        </div>
        <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{MOCK.name}</p>
        <p style={{ fontSize: 13, color: '#8B8FA8' }}>{MOCK.phone}</p>
      </div>

      {/* Уведомления */}
      <div className="px-5 mb-4">
        <p style={{ fontSize: 11, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Уведомления
        </p>
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          {(Object.keys(NOTIF_LABELS) as NotifKey[]).map((k, i, arr) => (
            <div key={k} className="flex items-center justify-between px-4 py-3.5"
              style={{ borderBottom: i < arr.length - 1 ? '1px solid #0F1119' : 'none' }}>
              <div className="flex items-center gap-3">
                <Bell size={16} color="#8B8FA8" />
                <span style={{ fontSize: 14, color: '#E2E4EC' }}>{NOTIF_LABELS[k]}</span>
              </div>
              <Toggle on={notifs[k]} onClick={() => toggleNotif(k)} />
            </div>
          ))}
        </div>
      </div>

      {/* Язык и тема */}
      <div className="px-5 mb-4">
        <p style={{ fontSize: 11, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Интерфейс
        </p>
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          {/* Язык */}
          <div className="flex items-center justify-between px-4 py-3.5"
            style={{ borderBottom: '1px solid #0F1119' }}>
            <div className="flex items-center gap-3">
              <Globe size={16} color="#8B8FA8" />
              <span style={{ fontSize: 14, color: '#E2E4EC' }}>Язык</span>
            </div>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 13, color: '#F97316', fontWeight: 600 }}>Русский</span>
              <ChevronRight size={14} color="#4B4F63" />
            </div>
          </div>
          {/* Тема */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <Moon size={16} color="#8B8FA8" />
              <span style={{ fontSize: 14, color: '#E2E4EC' }}>Тёмная тема</span>
            </div>
            <Toggle on={theme === 'dark'} onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />
          </div>
        </div>
      </div>

      {/* Выйти */}
      <div className="px-5">
        <button onClick={() => onNavigate('onboarding')}
          className="w-full rounded-2xl flex items-center justify-center gap-3"
          style={{ height: 56, background: 'rgba(226,75,74,0.06)', border: '1px solid rgba(226,75,74,0.25)', fontSize: 15, fontWeight: 700, color: '#E24B4A', cursor: 'pointer' }}>
          <LogOut size={18} />
          Выйти из аккаунта
        </button>
      </div>

      <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};

export default ProfileSettings;
