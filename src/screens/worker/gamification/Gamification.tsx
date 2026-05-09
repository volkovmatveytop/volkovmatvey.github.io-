// G-01 · Геймификация — обзор · P1
import React from 'react';
import { ArrowLeft, ChevronRight, Flame, TrendingUp, Award } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  level: { current: 12, next: 13, xp: 73 },
  shopAvg: 78,
  myScore: 98.4,
  streak: 12,
  badges: [
    { icon: '🏆', label: 'Топ цеха',     color: '#EF9F27', unlocked: true },
    { icon: '🔥', label: '10 смен',      color: '#F97316', unlocked: true },
    { icon: '📚', label: '5 курсов',     color: '#378ADD', unlocked: true },
    { icon: '🎯', label: 'Точность 98%', color: '#1D9E75', unlocked: true },
    { icon: '⚡', label: 'Спринт',       color: '#A78BFA', unlocked: false },
    { icon: '🌟', label: 'Легенда',      color: '#EF9F27', unlocked: false },
  ],
};

interface GamificationProps {
  onNavigate: (s: Screen) => void;
}

const Gamification = ({ onNavigate }: GamificationProps) => (
  <div
    className="min-h-screen pb-32"
    style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
  >
    {/* Шапка */}
    <div className="flex items-center gap-3 px-5 pt-14 pb-4">
      <button
        onClick={() => onNavigate('dashboard')}
        className="w-10 h-10 flex items-center justify-center rounded-xl"
        style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
      >
        <ArrowLeft size={20} color="#8B8FA8" />
      </button>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Геймификация</h1>
    </div>

    <div className="px-5 space-y-4">
      {/* XP прогресс */}
      <div
        className="rounded-2xl p-5"
        style={{ background: '#1A1D26', border: '1px solid #232638' }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p style={{ fontSize: 12, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Уровень
            </p>
            <div className="flex items-baseline gap-2">
              <span style={{ fontSize: 40, fontWeight: 900, color: '#F97316', lineHeight: 1 }}>
                {MOCK.level.current}
              </span>
              <span style={{ fontSize: 16, color: '#4B4F63' }}>→ {MOCK.level.next}</span>
            </div>
          </div>
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}
          >
            <span style={{ fontSize: 32 }}>⚡</span>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <span style={{ fontSize: 12, color: '#8B8FA8' }}>Прогресс XP</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#F97316' }}>{MOCK.level.xp}%</span>
        </div>
        <div style={{ height: 10, background: '#232638', borderRadius: 99 }}>
          <div
            style={{
              height: '100%',
              width: `${MOCK.level.xp}%`,
              background: 'linear-gradient(90deg, #F97316, #EF9F27)',
              borderRadius: 99,
            }}
          />
        </div>
      </div>

      {/* Анонимная планка цеха */}
      <div
        className="rounded-2xl p-4"
        style={{ background: '#13151C', border: '1px solid #232638' }}
      >
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>Анонимно по цеху</p>
          <TrendingUp size={16} color="#1D9E75" />
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between mb-1">
              <span style={{ fontSize: 12, color: '#8B8FA8' }}>Средняя по цеху</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#E2E4EC' }}>{MOCK.shopAvg}</span>
            </div>
            <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
              <div style={{ height: '100%', width: `${MOCK.shopAvg}%`, background: '#4B4F63', borderRadius: 99 }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span style={{ fontSize: 12, color: '#1D9E75', fontWeight: 600 }}>Вы ✓ выше</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#F97316' }}>{MOCK.myScore}</span>
            </div>
            <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
              <div style={{ height: '100%', width: `${MOCK.myScore}%`, background: '#F97316', borderRadius: 99 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Стрик */}
      <div
        className="rounded-2xl p-4 flex items-center gap-4"
        style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(249,115,22,0.15)' }}
        >
          <Flame size={24} color="#F97316" />
        </div>
        <div>
          <p style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>
            🔥 {MOCK.streak} смен подряд
          </p>
          <p style={{ fontSize: 13, color: '#8B8FA8' }}>без опозданий</p>
        </div>
      </div>

      {/* Бейджи достижений */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Достижения</p>
          <button
            style={{ fontSize: 13, color: '#F97316', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Все
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {MOCK.badges.map((b, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 rounded-2xl p-3"
              style={{
                background: b.unlocked ? '#1A1D26' : '#13151C',
                border: `1px solid ${b.unlocked ? b.color + '30' : '#232638'}`,
                opacity: b.unlocked ? 1 : 0.5,
              }}
            >
              <span style={{ fontSize: 28, filter: b.unlocked ? 'none' : 'grayscale(1)' }}>
                {b.icon}
              </span>
              <p
                className="text-center"
                style={{ fontSize: 10, color: b.unlocked ? '#E2E4EC' : '#4B4F63', lineHeight: 1.3 }}
              >
                {b.label}
              </p>
              {!b.unlocked && <span style={{ fontSize: 10, color: '#4B4F63' }}>🔒</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Монеты */}
      <button
        onClick={() => onNavigate('coins-balance')}
        className="w-full flex items-center justify-between rounded-2xl p-4"
        style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
      >
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 24 }}>🪙</span>
          <div>
            <p style={{ fontSize: 12, color: '#8B8FA8' }}>Баланс монет</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: '#EF9F27' }}>4 550 ISN</p>
          </div>
        </div>
        <ChevronRight size={18} color="#4B4F63" />
      </button>

      {/* Игра «Работай завод» */}
      <button
        onClick={() => onNavigate('factory-game')}
        className="w-full flex items-center justify-between rounded-2xl p-4"
        style={{
          background: 'linear-gradient(135deg, rgba(55,138,221,0.15), rgba(249,115,22,0.08))',
          border: '1px solid rgba(55,138,221,0.3)',
          cursor: 'pointer',
        }}
      >
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 28 }}>🏭</span>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Игра «Работай завод»</p>
            <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 1 }}>Стройте цех, разблокируйте станки</p>
          </div>
        </div>
        <ChevronRight size={18} color="#378ADD" />
      </button>
    </div>

    <BottomNavBar activeScreen="gamification" onNavigate={onNavigate} />
  </div>
);

export default Gamification;
