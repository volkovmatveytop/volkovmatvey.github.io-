// P-01 · Мой профиль · P1
import React from 'react';
import { ChevronRight, Settings, Award, Clock, Star } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  name: 'Виктор Петров',
  role: 'Оператор котельного оборудования',
  grade: 4,
  experience: '12 лет 3 месяца',
  personality: { code: 'P', label: 'Производитель', color: '#A78BFA' },
  rating: { score: 98.4, level: 'A' },
  coins: 4550,
  achievements: [
    { icon: '🔥', label: '12 смен без опозданий' },
    { icon: '📚', label: '5 курсов пройдено' },
    { icon: '⭐', label: 'Лучший в цехе' },
    { icon: '💪', label: '100 задач выполнено' },
    { icon: '🎯', label: 'Точность 98%' },
  ],
};

interface ProfileProps {
  onNavigate: (s: Screen) => void;
}

const Profile = ({ onNavigate }: ProfileProps) => (
  <div
    className="min-h-screen pb-32"
    style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
  >
    {/* Шапка */}
    <div className="flex items-center justify-between px-5 pt-14 pb-4">
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Профиль</h1>
      <button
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
              fontSize: 28,
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            {MOCK.name.split(' ').map(w => w[0]).join('')}
          </div>

          <div className="flex-1 min-w-0">
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>
              {MOCK.name}
            </h2>
            <p
              className="truncate"
              style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}
            >
              {MOCK.role}
            </p>
            <div className="flex items-center gap-2">
              {/* Разряд */}
              <span
                className="px-2.5 py-1 rounded-lg"
                style={{ fontSize: 13, fontWeight: 700, color: '#F97316', background: 'rgba(249,115,22,0.15)' }}
              >
                {MOCK.grade} разряд
              </span>
              {/* Уровень */}
              <span
                className="px-2.5 py-1 rounded-lg"
                style={{ fontSize: 13, fontWeight: 700, color: '#1D9E75', background: 'rgba(29,158,117,0.12)' }}
              >
                Уровень {MOCK.rating.level}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Тип личности + путь к разряду */}
      <div className="flex gap-3">
        <div
          className="flex-1 rounded-2xl p-4"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
            Тип личности
          </p>
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: `${MOCK.personality.color}15`, border: `1px solid ${MOCK.personality.color}30` }}
            >
              <span style={{ fontSize: 18, fontWeight: 900, color: MOCK.personality.color }}>
                {MOCK.personality.code}
              </span>
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>
              {MOCK.personality.label}
            </span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('qualification-path')}
          className="flex-1 rounded-2xl p-4 text-left"
          style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
        >
          <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
            Следующий
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>
                {MOCK.grade} → {MOCK.grade + 1} разряд
              </p>
              <p style={{ fontSize: 11, color: '#F97316' }}>Путь развития</p>
            </div>
            <ChevronRight size={16} color="#4B4F63" />
          </div>
        </button>
      </div>

      {/* Стаж + монеты */}
      <div className="flex gap-3">
        <div
          className="flex-1 rounded-2xl p-4 flex items-center gap-3"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <Clock size={20} color="#378ADD" />
          <div>
            <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>Стаж</p>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>{MOCK.experience}</p>
          </div>
        </div>
        <div
          className="flex-1 rounded-2xl p-4 flex items-center gap-3"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <span style={{ fontSize: 20 }}>🪙</span>
          <div>
            <p style={{ fontSize: 10, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>Монеты</p>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#EF9F27' }}>{MOCK.coins.toLocaleString('ru')} ISN</p>
          </div>
        </div>
      </div>

      {/* Достижения */}
      <div>
        <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 12 }}>Достижения</p>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {MOCK.achievements.map((a, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl"
              style={{ background: '#1A1D26', border: '1px solid #232638', minWidth: 90 }}
            >
              <span style={{ fontSize: 26 }}>{a.icon}</span>
              <p
                className="text-center"
                style={{ fontSize: 10, color: '#8B8FA8', lineHeight: 1.3 }}
              >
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
    </div>

    <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
  </div>
);

export default Profile;
