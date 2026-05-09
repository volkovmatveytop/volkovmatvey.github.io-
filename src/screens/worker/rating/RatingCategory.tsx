// R-02 · Детализация категории рейтинга · P1
import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine } from 'recharts';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API — передавать categoryId в реальной версии
const MOCK_CATEGORIES = [
  {
    id: 'tasks',
    name: 'Задачи',
    weight: 35,
    score: 97,
    color: '#F97316',
    icon: '✅',
    howCalc: 'Процент задач, выполненных в срок за текущий месяц. Учитывается приоритет: задачи «высокий» весят ×2, «средний» — ×1.5.',
    history: [
      { month: 'Дек', score: 89 },
      { month: 'Янв', score: 91 },
      { month: 'Фев', score: 88 },
      { month: 'Мар', score: 94 },
      { month: 'Апр', score: 95 },
      { month: 'Май', score: 97 },
    ],
    tip: { action: 'Выполни 3 задачи до дедлайна', reward: '+2 балла к этой категории' },
  },
  {
    id: 'attendance',
    name: 'Присутствие',
    weight: 25,
    score: 100,
    color: '#378ADD',
    icon: '📍',
    howCalc: 'Процент смен без опозданий и прогулов. Каждое опоздание снижает балл на 1.5. Прогул — на 5.',
    history: [
      { month: 'Дек', score: 96 },
      { month: 'Янв', score: 98 },
      { month: 'Фев', score: 100 },
      { month: 'Мар', score: 100 },
      { month: 'Апр', score: 100 },
      { month: 'Май', score: 100 },
    ],
    tip: { action: 'Продолжай приходить вовремя', reward: 'Сохрани 100 баллов до конца месяца' },
  },
  {
    id: 'learning',
    name: 'Обучение',
    weight: 20,
    score: 95,
    color: '#1D9E75',
    icon: '📚',
    howCalc: 'Средний балл пройденных тестов + бонус за обязательные курсы. Просроченный курс снижает на 10.',
    history: [
      { month: 'Дек', score: 90 },
      { month: 'Янв', score: 88 },
      { month: 'Фев', score: 92 },
      { month: 'Мар', score: 93 },
      { month: 'Апр', score: 94 },
      { month: 'Май', score: 95 },
    ],
    tip: { action: 'Пройди курс «Охрана труда 2024»', reward: '+4 балла к этой категории' },
  },
  {
    id: 'initiative',
    name: 'Инициативность',
    weight: 20,
    score: 88,
    color: '#A78BFA',
    icon: '💡',
    howCalc: 'Начисляется за одобренные инициативы, участие в коллективных целях и поданные предложения.',
    history: [
      { month: 'Дек', score: 75 },
      { month: 'Янв', score: 80 },
      { month: 'Фев', score: 82 },
      { month: 'Мар', score: 84 },
      { month: 'Апр', score: 86 },
      { month: 'Май', score: 88 },
    ],
    tip: { action: 'Подай новую инициативу в приложении', reward: '+10 баллов при одобрении' },
  },
];

// Используем первую категорию как дефолт (в реальности — через параметр)
const CAT = MOCK_CATEGORIES[0];

interface RatingCategoryProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const RatingCategory = ({ onBack, onNavigate }: RatingCategoryProps) => {
  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1 }}>Рейтинг</p>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>
            {CAT.icon} {CAT.name}
          </h1>
        </div>
      </div>

      {/* Балл и вес */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-5" style={{ background: '#13151C', border: `1px solid ${CAT.color}30` }}>
          <div className="flex items-end justify-between mb-3">
            <div>
              <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Текущий балл</p>
              <p style={{ fontSize: 52, fontWeight: 900, color: CAT.color, lineHeight: 1 }}>{CAT.score}</p>
            </div>
            <div className="text-right">
              <p style={{ fontSize: 11, color: '#8B8FA8' }}>Вес в рейтинге</p>
              <p style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>{CAT.weight}%</p>
            </div>
          </div>
          <div style={{ height: 6, borderRadius: 99, background: '#232638', overflow: 'hidden' }}>
            <div style={{ width: `${CAT.score}%`, height: '100%', background: CAT.color, borderRadius: 99 }} />
          </div>
        </div>
      </div>

      {/* Как считается */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Как считается
          </p>
          <p style={{ fontSize: 14, color: '#8B8FA8', lineHeight: 1.6 }}>{CAT.howCalc}</p>
        </div>
      </div>

      {/* График 6 месяцев */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', marginBottom: 12 }}>Динамика за 6 месяцев</p>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={CAT.history} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#13151C', border: `1px solid ${CAT.color}40`, borderRadius: 8 }}
                labelStyle={{ color: '#8B8FA8', fontSize: 11 }}
                formatter={(v: number) => [`${v}`, 'Балл']}
              />
              <ReferenceLine y={90} stroke="#232638" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="score" stroke={CAT.color} strokeWidth={2.5}
                dot={{ fill: CAT.color, r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Совет */}
      <div className="px-5">
        <div className="rounded-2xl p-4" style={{ background: `${CAT.color}0D`, border: `1px solid ${CAT.color}30` }}>
          <div className="flex items-start gap-3">
            <ArrowUpRight size={18} color={CAT.color} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: CAT.color, marginBottom: 4 }}>
                Как вырасти
              </p>
              <p style={{ fontSize: 14, color: '#E2E4EC' }}>{CAT.tip.action}</p>
              <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 4 }}>{CAT.tip.reward}</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNavBar activeScreen="rating-detail" onNavigate={onNavigate} />
    </div>
  );
};

export default RatingCategory;
