// W-02 · Главный экран — нет смены · P1
import React from 'react';
import { Bell, Moon, BookOpen, Wallet, ChevronRight } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  name: 'Виктор',
  date: 'Суббота, 10 мая',
  nextShift: 'Понедельник, 12 мая · 08:00',
  coins: { balance: 4550, rent: 850 },
  recommendedCourse: {
    title: 'Токарная обработка: продвинутый уровень',
    category: 'Профессиональные навыки',
    progress: 0,
    coins: 200,
  },
};

interface DashboardNoShiftProps {
  onNavigate: (s: Screen) => void;
}

const DashboardNoShift = ({ onNavigate }: DashboardNoShiftProps) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Доброе утро' : hour < 18 ? 'Добрый день' : 'Добрый вечер';

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <span className="tracking-tighter uppercase" style={{ fontSize: 22, fontWeight: 900, color: '#F97316' }}>
          РАБОТАЮ
        </span>
        <button
          onClick={() => onNavigate('notifications')}
          className="relative w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <Bell size={20} color="#E2E4EC" />
        </button>
      </div>

      {/* Приветствие */}
      <div className="px-5 mb-5">
        <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 4 }}>{MOCK.date}</p>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>
          {greeting}, {MOCK.name}
        </h1>
      </div>

      {/* Баннер — выходной */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-5" style={{ background: '#13151C', border: '1px solid #232638' }}>
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontSize: 11, color: '#8B8FA8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>
              Сегодня
            </span>
            <span className="px-3 py-1 rounded-full"
              style={{ fontSize: 11, fontWeight: 700, color: '#378ADD', background: 'rgba(55,138,221,0.15)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Выходной
            </span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(55,138,221,0.1)' }}>
              <Moon size={24} color="#378ADD" />
            </div>
            <div>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>Отдыхайте</p>
              <p style={{ fontSize: 13, color: '#8B8FA8' }}>Сегодня нет смены</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}>
            <ChevronRight size={14} color="#F97316" />
            <span style={{ fontSize: 13, color: '#F97316', fontWeight: 600 }}>
              Следующая смена: {MOCK.nextShift}
            </span>
          </div>
        </div>
      </div>

      {/* Используй время — рекомендованный курс */}
      <div className="px-5 mb-4">
        <p style={{ fontSize: 11, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
          Используй время
        </p>
        <div className="rounded-2xl p-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(29,158,117,0.1)' }}>
              <BookOpen size={22} color="#1D9E75" />
            </div>
            <div className="flex-1">
              <span className="px-2 py-0.5 rounded-full" style={{ fontSize: 10, fontWeight: 700, color: '#F97316', background: 'rgba(249,115,22,0.12)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {MOCK.recommendedCourse.category}
              </span>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF', marginTop: 4, lineHeight: 1.3 }}>
                {MOCK.recommendedCourse.title}
              </p>
              <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 2 }}>+{MOCK.recommendedCourse.coins} монет за прохождение</p>
            </div>
          </div>
          <button onClick={() => onNavigate('training')}
            className="w-full rounded-2xl flex items-center justify-center gap-2"
            style={{ height: 52, background: '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
            Начать курс
          </button>
        </div>
      </div>

      {/* Баланс монет */}
      <div className="px-5">
        <div className="rounded-2xl p-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wallet size={20} color="#F97316" />
              <div>
                <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>Баланс монет</p>
                <p style={{ fontSize: 20, fontWeight: 900, color: '#FFFFFF' }}>{MOCK.coins.balance.toLocaleString('ru')} ISN</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 11, color: '#4B4F63' }}>Аренда/мес</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#F97316' }}>–{MOCK.coins.rent} ISN</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default DashboardNoShift;
