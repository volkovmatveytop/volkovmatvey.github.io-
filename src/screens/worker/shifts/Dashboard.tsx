// W-01 · Главный экран — активная смена · P1
import React from 'react';
import { Bell, MapPin, Clock, Wallet, ChevronRight, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  name: 'Виктор',
  date: 'Понедельник, 4 мая',
  shift: { start: '08:00', duration: '12ч', location: 'Цех №4', remaining: '4ч 12м' },
  tasks: { done: 12, total: 15, percent: 80 },
  rating: { score: 98.4, level: 'A', delta: '+2.1' },
  coins: { balance: 4550, rent: 850 },
  news: [
    { id: 1, category: 'Безопасность', title: 'Новый инструктаж по ТБ обязателен до 10 мая', date: '2 мая', color: '#E24B4A' },
    { id: 2, category: 'Мероприятия', title: 'День завода — корпоратив 15 мая в 18:00', date: '1 мая', color: '#378ADD' },
  ],
};

interface DashboardProps {
  onNavigate: (s: Screen) => void;
}

const Dashboard = ({ onNavigate }: DashboardProps) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Доброе утро' : hour < 18 ? 'Добрый день' : 'Добрый вечер';

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* ── Шапка ────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <span
          className="tracking-tighter uppercase"
          style={{ fontSize: 22, fontWeight: 900, color: '#F97316' }}
        >
          РАБОТАЮ
        </span>
        <button
          className="relative w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <Bell size={20} color="#E2E4EC" />
          <span
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ background: '#F97316' }}
          />
        </button>
      </div>

      {/* ── Приветствие ───────────────────────────────────────── */}
      <div className="px-5 mb-5">
        <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 4 }}>{MOCK.date}</p>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>
          {greeting}, {MOCK.name}
        </h1>
      </div>

      {/* ── Карточка смены ────────────────────────────────────── */}
      <div className="px-5 mb-4">
        <div
          className="rounded-2xl p-4"
          style={{ background: '#13151C', border: '1px solid #232638' }}
        >
          {/* Строка статуса */}
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontSize: 11, color: '#8B8FA8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>
              Смена сегодня
            </span>
            <span
              className="px-3 py-1 rounded-full"
              style={{ fontSize: 11, fontWeight: 700, color: '#F97316', background: 'rgba(249,115,22,0.15)', textTransform: 'uppercase', letterSpacing: 0.5 }}
            >
              Активна
            </span>
          </div>

          {/* Время */}
          <div className="flex items-baseline gap-1 mb-3">
            <span style={{ fontSize: 40, fontWeight: 700, color: '#FFFFFF', lineHeight: 1 }}>
              {MOCK.shift.start}
            </span>
            <span style={{ fontSize: 18, color: '#8B8FA8', fontWeight: 400 }}>
              /{MOCK.shift.duration}
            </span>
          </div>

          {/* Детали */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} color="#8B8FA8" />
              <span style={{ fontSize: 13, color: '#E2E4EC' }}>{MOCK.shift.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} color="#8B8FA8" />
              <span style={{ fontSize: 13, color: '#E2E4EC' }}>{MOCK.shift.remaining} осталось</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Задачи + Рейтинг (50/50) ─────────────────────────── */}
      <div className="px-5 mb-4 flex gap-3">
        {/* Задачи */}
        <button
          onClick={() => onNavigate('task-list')}
          className="flex-1 rounded-2xl p-4 text-left"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <p style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Задачи
          </p>
          <p style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>
            {MOCK.tasks.done}/{MOCK.tasks.total}
          </p>
          <p style={{ fontSize: 11, color: '#8B8FA8', marginBottom: 8 }}>
            Выполнено {MOCK.tasks.percent}%
          </p>
          {/* Прогресс-бар */}
          <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
            <div
              style={{
                height: '100%',
                width: `${MOCK.tasks.percent}%`,
                background: '#F97316',
                borderRadius: 99,
              }}
            />
          </div>
        </button>

        {/* Рейтинг */}
        <button
          onClick={() => onNavigate('rating-detail')}
          className="flex-1 rounded-2xl p-4 text-left"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <p style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Мой рейтинг
          </p>
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(29,158,117,0.15)', fontSize: 16, fontWeight: 700, color: '#1D9E75' }}
            >
              {MOCK.rating.level}
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>
              {MOCK.rating.score}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <ArrowUpRight size={13} color="#1D9E75" />
            <span style={{ fontSize: 12, color: '#1D9E75', fontWeight: 600 }}>
              {MOCK.rating.delta} к прошлому месяцу
            </span>
          </div>
        </button>
      </div>

      {/* ── Монеты ───────────────────────────────────────────── */}
      <div className="px-5 mb-4">
        <button
          onClick={() => onNavigate('coins-balance')}
          className="w-full rounded-2xl p-4 flex items-center justify-between"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(239,159,39,0.15)', border: '1px solid rgba(239,159,39,0.25)' }}
            >
              <Wallet size={20} color="#EF9F27" />
            </div>
            <div>
              <p style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Баланс монет
              </p>
              <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>
                {MOCK.coins.balance.toLocaleString('ru')} ISN
              </p>
            </div>
          </div>
          <div className="text-right">
            <p style={{ fontSize: 11, color: '#8B8FA8' }}>Аренда (мес)</p>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#F97316' }}>
              −{MOCK.coins.rent} ISN
            </p>
          </div>
        </button>
      </div>

      {/* ── Новости предприятия ───────────────────────────────── */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>
            Новости предприятия
          </p>
          <button style={{ fontSize: 13, color: '#F97316', background: 'none', border: 'none', cursor: 'pointer' }}>
            Все
          </button>
        </div>

        <div className="space-y-3">
          {MOCK.news.map(item => (
            <button
              key={item.id}
              className="w-full rounded-2xl p-4 flex items-start gap-3 text-left"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              {/* Цветной акцент-бар */}
              <div
                className="flex-shrink-0 w-1 rounded-full mt-1"
                style={{ height: 36, background: item.color }}
              />
              <div className="flex-1 min-w-0">
                <span
                  className="inline-block px-2 py-0.5 rounded-md mb-1"
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: item.color,
                    background: `${item.color}18`,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  {item.category}
                </span>
                <p
                  className="line-clamp-2"
                  style={{ fontSize: 14, fontWeight: 500, color: '#E2E4EC', lineHeight: 1.4 }}
                >
                  {item.title}
                </p>
              </div>
              <div className="flex-shrink-0 flex flex-col items-end gap-2">
                <span style={{ fontSize: 11, color: '#4B4F63' }}>{item.date}</span>
                <ChevronRight size={16} color="#4B4F63" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Нижняя навигация ─────────────────────────────────── */}
      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default Dashboard;
