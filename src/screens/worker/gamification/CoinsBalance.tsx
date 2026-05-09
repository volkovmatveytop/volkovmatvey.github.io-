// G-02 · Мои монеты · P1
import React from 'react';
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, ShoppingBag } from 'lucide-react';
import { Screen } from '../../../types';

// TODO: заменить на API
const MOCK = {
  balance: 4550,
  rent: { total: 850, courses: 500, grade: 350 },
  history: [
    { id: '1', icon: '✅', desc: 'Выполнено 5 задач подряд',     amount: +50,  date: 'Сегодня, 14:20',  type: 'in' },
    { id: '2', icon: '📚', desc: 'Курс «Охрана труда» пройден',  amount: +80,  date: 'Сегодня, 11:05',  type: 'in' },
    { id: '3', icon: '🎁', desc: 'Обмен: Обед в столовой',       amount: -200, date: 'Вчера, 12:30',     type: 'out' },
    { id: '4', icon: '🔥', desc: 'Стрик 10 смен без опозданий',  amount: +100, date: 'Вчера, 08:01',     type: 'in' },
    { id: '5', icon: '⭐', desc: 'Рейтинг недели: место #1',     amount: +200, date: '2 мая, 09:00',     type: 'in' },
    { id: '6', icon: '🎁', desc: 'Обмен: День отгула',           amount: -500, date: '1 мая, 16:00',     type: 'out' },
  ],
};

interface CoinsBalanceProps {
  onNavigate: (s: Screen) => void;
}

const CoinsBalance = ({ onNavigate }: CoinsBalanceProps) => (
  <div
    className="min-h-screen pb-10"
    style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
  >
    {/* Шапка */}
    <div className="flex items-center gap-3 px-5 pt-14 pb-4">
      <button
        onClick={() => onNavigate('gamification')}
        className="w-10 h-10 flex items-center justify-center rounded-xl"
        style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
      >
        <ArrowLeft size={20} color="#8B8FA8" />
      </button>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Мои монеты</h1>
    </div>

    <div className="px-5 space-y-4">
      {/* Баланс */}
      <div
        className="rounded-2xl p-6 text-center relative overflow-hidden"
        style={{ background: '#13151C', border: '1px solid #232638' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: 'radial-gradient(circle at 50% 30%, #EF9F27, transparent 65%)' }}
        />
        <span style={{ fontSize: 48, display: 'block', marginBottom: 4 }}>🪙</span>
        <p
          className="leading-none"
          style={{ fontSize: 56, fontWeight: 900, color: '#EF9F27', letterSpacing: -2 }}
        >
          {MOCK.balance.toLocaleString('ru')}
        </p>
        <p style={{ fontSize: 18, color: '#8B8FA8', marginTop: 4 }}>ISN</p>
      </div>

      {/* Пожизненная рента */}
      <div
        className="rounded-2xl p-4"
        style={{ background: '#1A1D26', border: '1px solid #232638' }}
      >
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>Пожизненная рента</p>
          <span
            className="px-2 py-1 rounded-lg"
            style={{ fontSize: 14, fontWeight: 700, color: '#1D9E75', background: 'rgba(29,158,117,0.12)' }}
          >
            +{MOCK.rent.total} ISN/мес
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span style={{ fontSize: 13, color: '#8B8FA8' }}>Курсы</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>+{MOCK.rent.courses} ISN</span>
          </div>
          <div style={{ height: 1, background: '#232638' }} />
          <div className="flex justify-between">
            <span style={{ fontSize: 13, color: '#8B8FA8' }}>Разряд 4</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>+{MOCK.rent.grade} ISN</span>
          </div>
        </div>
      </div>

      {/* Кнопка в магазин */}
      <button
        onClick={() => onNavigate('rewards-shop')}
        className="w-full flex items-center justify-center gap-2 rounded-2xl transition-transform active:scale-95"
        style={{ height: 52, background: '#F97316', border: 'none', cursor: 'pointer' }}
      >
        <ShoppingBag size={18} color="#FFFFFF" />
        <span style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF' }}>Магазин наград</span>
      </button>

      {/* История операций */}
      <div>
        <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 12 }}>
          История операций
        </p>
        <div className="space-y-2">
          {MOCK.history.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              <span style={{ fontSize: 22, flexShrink: 0 }}>{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p
                  className="truncate"
                  style={{ fontSize: 14, fontWeight: 500, color: '#E2E4EC' }}
                >
                  {item.desc}
                </p>
                <p style={{ fontSize: 11, color: '#4B4F63' }}>{item.date}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {item.type === 'in'
                  ? <ArrowUpRight size={14} color="#1D9E75" />
                  : <ArrowDownLeft size={14} color="#E24B4A" />}
                <span style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: item.type === 'in' ? '#1D9E75' : '#E24B4A',
                }}>
                  {item.type === 'in' ? '+' : ''}{item.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default CoinsBalance;
