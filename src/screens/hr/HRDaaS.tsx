// H-09 · Бенчмарк-отчёты (DaaS) · P3
import React, { useState } from 'react';
import { Download, TrendingUp, TrendingDown, Minus, Lock, Star, Calendar, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import HRSidebar from '../../components/layout/HRSidebar';
import { Screen } from '../../types';

interface HRDaaSProps {
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
interface Report {
  id: string;
  title: string;
  description: string;
  date: string;
  price: number | null; // null = бесплатно
  purchased: boolean;
  category: string;
  pages: number;
  preview: string; // mini emoji
}

const REPORTS: Report[] = [
  {
    id: 'r1',
    title: 'Рынок труда металлургия Q1 2026',
    description: 'Медианные зарплаты, текучка, лучшие практики удержания сотрудников по отрасли',
    date: '1 апр 2026',
    price: null,
    purchased: true,
    category: 'Зарплаты',
    pages: 24,
    preview: '📊',
  },
  {
    id: 'r2',
    title: 'Индекс вовлечённости Урал 2026',
    description: 'Сравнение показателей вовлечённости 120+ предприятий Уральского ФО',
    date: '15 мар 2026',
    price: 1490,
    purchased: false,
    category: 'Вовлечённость',
    pages: 38,
    preview: '📈',
  },
  {
    id: 'r3',
    title: 'Текучесть кадров в промышленности',
    description: 'Нормативы текучки по размеру предприятия, причины увольнений, прогноз на 2026',
    date: '1 мар 2026',
    price: 990,
    purchased: true,
    category: 'Текучка',
    pages: 19,
    preview: '🔄',
  },
  {
    id: 'r4',
    title: 'Обучение и квалификация 2025',
    description: 'Инвестиции в обучение, ROI по программам, тренды LMS в производстве',
    date: '10 фев 2026',
    price: 1990,
    purchased: false,
    category: 'Обучение',
    pages: 52,
    preview: '🎓',
  },
];

const BENCHMARK_DATA = [
  { month: 'Окт', our: 68, median: 62, top25: 78 },
  { month: 'Ноя', our: 71, median: 63, top25: 79 },
  { month: 'Дек', our: 69, median: 61, top25: 80 },
  { month: 'Янв', our: 74, median: 64, top25: 81 },
  { month: 'Фев', our: 77, median: 65, top25: 82 },
  { month: 'Мар', our: 80, median: 66, top25: 83 },
];

type Tab = 'reports' | 'benchmark';

const CATEGORY_COLORS: Record<string, string> = {
  'Зарплаты': '#378ADD',
  'Вовлечённость': '#1D9E75',
  'Текучка': '#E24B4A',
  'Обучение': '#A78BFA',
};

const HRDaaS = ({ onNavigate }: HRDaaSProps) => {
  const [tab, setTab] = useState<Tab>('reports');

  const currentValue = BENCHMARK_DATA[BENCHMARK_DATA.length - 1].our;
  const prevValue = BENCHMARK_DATA[BENCHMARK_DATA.length - 2].our;
  const delta = currentValue - prevValue;

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-analytics" onNavigate={onNavigate} />

      <div style={{ flex: 1, padding: '32px 32px 32px 32px', overflowY: 'auto' }}>
        {/* Заголовок */}
        <div className="flex items-start justify-between" style={{ marginBottom: 28 }}>
          <div>
            <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 800, margin: 0 }}>
              Бенчмарк-отчёты
            </h1>
            <p style={{ color: '#8B8FA8', fontSize: 14, margin: '4px 0 0' }}>
              Data-as-a-Service — сравнение с рынком труда
            </p>
          </div>
          <div
            style={{
              background: 'rgba(167,139,250,0.1)',
              border: '1px solid rgba(167,139,250,0.25)',
              borderRadius: 10,
              padding: '6px 14px',
              color: '#A78BFA',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            DaaS Premium
          </div>
        </div>

        {/* Сводные показатели */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
          {[
            {
              label: 'Вовлечённость',
              value: `${currentValue}%`,
              delta: `+${delta}%`,
              positive: delta > 0,
              vs: 'Медиана отрасли: 66%',
              icon: <TrendingUp size={18} />,
              color: '#1D9E75',
            },
            {
              label: 'Текучесть (год)',
              value: '12.4%',
              delta: '-1.2%',
              positive: true,
              vs: 'Норма: до 15%',
              icon: <TrendingDown size={18} />,
              color: '#378ADD',
            },
            {
              label: 'Стаж (медиана)',
              value: '4.2 г',
              delta: '+0.3',
              positive: true,
              vs: 'Отрасль: 3.8 лет',
              icon: <Minus size={18} />,
              color: '#EF9F27',
            },
          ].map(({ label, value, delta, positive, vs, icon, color }) => (
            <div
              key={label}
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: '18px',
              }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                <span style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600 }}>{label}</span>
                <div style={{ color }}>
                  {icon}
                </div>
              </div>
              <div style={{ color: '#fff', fontSize: 28, fontWeight: 900, lineHeight: 1 }}>{value}</div>
              <div className="flex items-center gap-2" style={{ marginTop: 6 }}>
                <span
                  style={{
                    color: positive ? '#1D9E75' : '#E24B4A',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {delta}
                </span>
                <span style={{ color: '#4B4F63', fontSize: 11 }}>{vs}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Табы */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: '#1A1D26',
            borderRadius: 12,
            padding: 4,
            width: 320,
            marginBottom: 24,
          }}
        >
          {([
            { id: 'reports',   label: 'Отчёты' },
            { id: 'benchmark', label: 'Ваши данные vs отрасль' },
          ] as { id: Tab; label: string }[]).map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                height: 36,
                borderRadius: 9,
                background: tab === t.id ? '#F97316' : 'transparent',
                border: 'none',
                color: tab === t.id ? '#fff' : '#8B8FA8',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ОТЧЁТЫ */}
        {tab === 'reports' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {REPORTS.map(report => (
              <div
                key={report.id}
                style={{
                  background: '#1A1D26',
                  border: '1px solid #232638',
                  borderRadius: 18,
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Превью */}
                <div
                  style={{
                    height: 80,
                    background: `linear-gradient(135deg, ${CATEGORY_COLORS[report.category] ?? '#232638'}20, rgba(26,29,38,0))`,
                    border: `1px solid ${CATEGORY_COLORS[report.category] ?? '#232638'}30`,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 36,
                    marginBottom: 14,
                  }}
                >
                  {report.preview}
                </div>

                {/* Метки */}
                <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
                  <span
                    style={{
                      background: `${CATEGORY_COLORS[report.category] ?? '#232638'}20`,
                      color: CATEGORY_COLORS[report.category] ?? '#8B8FA8',
                      borderRadius: 6,
                      padding: '2px 8px',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    {report.category}
                  </span>
                  <div className="flex items-center gap-1" style={{ marginLeft: 'auto' }}>
                    <Calendar size={11} color="#4B4F63" />
                    <span style={{ color: '#4B4F63', fontSize: 11 }}>{report.date}</span>
                  </div>
                </div>

                {/* Название */}
                <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 700, margin: '0 0 6px', lineHeight: 1.4 }}>
                  {report.title}
                </h3>
                <p style={{ color: '#8B8FA8', fontSize: 12, lineHeight: 1.5, flex: 1, margin: '0 0 14px' }}>
                  {report.description}
                </p>

                {/* Страницы */}
                <div className="flex items-center gap-1" style={{ marginBottom: 14 }}>
                  <BarChart2 size={12} color="#4B4F63" />
                  <span style={{ color: '#4B4F63', fontSize: 11 }}>{report.pages} стр.</span>
                </div>

                {/* Кнопка */}
                {report.purchased ? (
                  <button
                    style={{
                      height: 40,
                      borderRadius: 10,
                      background: 'rgba(29,158,117,0.1)',
                      border: '1px solid rgba(29,158,117,0.25)',
                      color: '#1D9E75',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                    }}
                  >
                    <Download size={14} />
                    Скачать
                  </button>
                ) : (
                  <button
                    style={{
                      height: 40,
                      borderRadius: 10,
                      background: '#F97316',
                      border: 'none',
                      color: '#fff',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                    }}
                  >
                    <Lock size={13} />
                    Купить — {report.price} ₽
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* БЕНЧМАРК */}
        {tab === 'benchmark' && (
          <div>
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 18,
                padding: '24px',
                marginBottom: 16,
              }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 700, margin: 0 }}>
                  Индекс вовлечённости
                </h3>
                <div className="flex items-center gap-4" style={{ fontSize: 12 }}>
                  <span style={{ color: '#F97316' }}>— Ваш завод</span>
                  <span style={{ color: '#378ADD' }}>— Медиана отрасли</span>
                  <span style={{ color: '#1D9E75' }}>-- Топ 25%</span>
                </div>
              </div>
              <p style={{ color: '#8B8FA8', fontSize: 12, margin: '0 0 20px' }}>
                Ваш показатель выше медианы на {currentValue - BENCHMARK_DATA[0].median} п.п. за последние 6 месяцев
              </p>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={BENCHMARK_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#232638" />
                  <XAxis dataKey="month" tick={{ fill: '#8B8FA8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8B8FA8', fontSize: 12 }} axisLine={false} tickLine={false} domain={[55, 90]} />
                  <Tooltip
                    contentStyle={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 10, fontSize: 12 }}
                    labelStyle={{ color: '#8B8FA8' }}
                  />
                  <Line type="monotone" dataKey="our"    stroke="#F97316" strokeWidth={2.5} dot={{ r: 4, fill: '#F97316' }} name="Ваш завод" />
                  <Line type="monotone" dataKey="median" stroke="#378ADD" strokeWidth={1.5} dot={false} name="Медиана" />
                  <Line type="monotone" dataKey="top25"  stroke="#1D9E75" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Топ 25%" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Вывод */}
            <div
              style={{
                background: 'rgba(29,158,117,0.06)',
                border: '1px solid rgba(29,158,117,0.2)',
                borderRadius: 14,
                padding: '16px',
                display: 'flex',
                gap: 14,
              }}
            >
              <Star size={20} color="#1D9E75" style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ color: '#1D9E75', fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
                  Вы в топ 30% отрасли
                </div>
                <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                  Динамика позитивная: за 6 месяцев +12 п.п. к вовлечённости. Для топ-25% нужно ещё +3 п.п.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HRDaaS;
