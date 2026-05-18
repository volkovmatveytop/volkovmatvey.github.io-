// P-01 · Мой профиль · P1
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronRight, Settings, Clock, Star, Loader } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';
import { getMyProfile, getMyRating, RATING_LEVEL_COLOR, type WorkerProfile, type Rating } from '../../../api/workers';
import { useApp } from '../../../contexts/AppContext';

// TODO: заменить на API — достижения (gamification)
const MOCK_ACHIEVEMENTS = [
  { icon: '🔥', label: '12 смен без опозданий' },
  { icon: '📚', label: '5 курсов пройдено' },
  { icon: '⭐', label: 'Лучший в цехе' },
  { icon: '💪', label: '100 задач выполнено' },
  { icon: '🎯', label: 'Точность 98%' },
];

interface ProfileProps {
  onNavigate: (s: Screen) => void;
}

const Profile = ({ onNavigate }: ProfileProps) => {
  const { logout } = useApp();
  const [profile, setProfile] = useState<WorkerProfile | null>(null);
  const [rating, setRating]   = useState<Rating | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [profileRes, ratingRes] = await Promise.allSettled([
        getMyProfile(),
        getMyRating(),
      ]);
      if (profileRes.status === 'fulfilled') setProfile(profileRes.value.worker);
      if (ratingRes.status === 'fulfilled')  setRating(ratingRes.value.rating);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const fullName = profile
    ? [profile.lastName, profile.firstName, profile.middleName].filter(Boolean).join(' ')
    : '…';
  const initials = profile
    ? [profile.lastName[0], profile.firstName[0]].join('')
    : '?';
  const level = rating?.level ?? profile?.currentLevel ?? 'B';
  const levelColor = RATING_LEVEL_COLOR[level];
  const coins = profile?.coinBalance ?? 0;

  // Считаем стаж
  const experience = profile?.hiredAt
    ? (() => {
        const months = Math.floor(
          (Date.now() - new Date(profile.hiredAt).getTime()) / (1000 * 60 * 60 * 24 * 30.5)
        );
        const y = Math.floor(months / 12);
        const m = months % 12;
        return y > 0 ? `${y} лет${m > 0 ? ` ${m} мес` : ''}` : `${m} месяцев`;
      })()
    : '—';

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Профиль</h1>
        <button
          onClick={() => onNavigate('profile-settings')}
          className="w-10 h-10 flex items-center justify-center rounded-xl"
          style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
        >
          <Settings size={18} color="#8B8FA8" />
        </button>
      </div>

      <div className="px-5 space-y-4">
        {/* Карточка пользователя */}
        <div
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <div
            className="absolute top-0 left-0 w-full h-20 opacity-10"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, #F97316, transparent)' }}
          />
          <div className="relative flex items-center gap-4">
            {/* Аватар */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #F97316, #C45E0A)',
                fontSize: 28, fontWeight: 700, color: '#FFFFFF',
              }}
            >
              {loading ? <Loader size={20} className="animate-spin" /> : initials}
            </div>

            <div className="flex-1 min-w-0">
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>
                {loading ? <span style={{ color: '#4B4F63' }}>Загрузка…</span> : fullName}
              </h2>
              <p className="truncate" style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}>
                {profile?.position ?? '—'}
              </p>
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded-lg"
                  style={{ fontSize: 13, fontWeight: 700, color: levelColor, background: `${levelColor}20` }}
                >
                  Уровень {level}
                </span>
                {profile?.department && (
                  <span
                    className="px-2.5 py-1 rounded-lg truncate"
                    style={{ fontSize: 12, fontWeight: 500, color: '#8B8FA8', background: 'rgba(139,143,168,0.1)', maxWidth: 140 }}
                  >
                    {profile.department.name}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Путь к разряду */}
        <button
          onClick={() => onNavigate('qualification-path')}
          className="w-full rounded-2xl p-4 text-left flex items-center justify-between"
          style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
        >
          <div>
            <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>
              Квалификация
            </p>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>
              Путь развития →
            </p>
            <p style={{ fontSize: 11, color: '#F97316', marginTop: 2 }}>Следующий разряд</p>
          </div>
          <ChevronRight size={16} color="#4B4F63" />
        </button>

        {/* Стаж + монеты */}
        <div className="flex gap-3">
          <div
            className="flex-1 rounded-2xl p-4 flex items-center gap-3"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
          >
            <Clock size={20} color="#378ADD" />
            <div>
              <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>Стаж</p>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>
                {loading ? '…' : experience}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('coins-balance')}
            className="flex-1 rounded-2xl p-4 flex items-center gap-3 text-left"
            style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 20 }}>🪙</span>
            <div>
              <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>Монеты</p>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#EF9F27' }}>
                {loading ? '…' : coins.toLocaleString('ru')} ISN
              </p>
            </div>
          </button>
        </div>

        {/* Достижения */}
        {/* TODO: заменить на API — /api/achievements */}
        <div>
          <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 12 }}>Достижения</p>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {MOCK_ACHIEVEMENTS.map((a, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl"
                style={{ background: '#1A1D26', border: '1px solid #232638', minWidth: 90 }}
              >
                <span style={{ fontSize: 26 }}>{a.icon}</span>
                <p className="text-center" style={{ fontSize: 10, color: '#8B8FA8', lineHeight: 1.3 }}>
                  {a.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Цифровой ID */}
        <button
          onClick={() => onNavigate('digital-id')}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-transform active:scale-95"
          style={{ height: 56, background: '#F97316', border: 'none', cursor: 'pointer' }}
        >
          <Star size={18} color="#FFFFFF" />
          <span style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>Мой Цифровой ID</span>
        </button>

        {/* Выйти */}
        <button
          onClick={logout}
          className="w-full flex items-center justify-center rounded-2xl"
          style={{ height: 52, background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)', cursor: 'pointer' }}
        >
          <span style={{ fontSize: 14, fontWeight: 600, color: '#E24B4A' }}>Выйти из аккаунта</span>
        </button>
      </div>

      <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};

export default Profile;
