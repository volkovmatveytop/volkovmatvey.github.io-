// R-01 · Мой рейтинг · P1
import React from 'react';
import { ArrowLeft, TrendingUp, Lock, ArrowUpRight, ChevronRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, LabelList } from 'recharts';

// TODO: заменить на API
const MOCK = {
  score: 98.4,
  level: 'A',
  delta: '+3',
  categories: [
    { name: 'Задачи',        weight: 35, score: 97, color: '#F97316', icon: '✅' },
    { name: 'Присутствие',   weight: 25, score: 100, color: '#378ADD', icon: '📍' },
    { name: 'Обучение',      weight: 20, score: 95, color: '#1D9E75', icon: '📚' },
    { name: 'Инициативность',weight: 20, score: 88, color: '#A78BFA', icon: '💡' },
  ],
  history: [
    { month: 'Дек', score: 91 },
    { month: 'Янв', score: 93 },
    { month: 'Фев', score: 90 },
    { month: 'Мар', score: 95 },
    { month: 'Апр', score: 97 },
    { month: 'Май', score: 98.4 },
  ],
  tips: [
    { text: 'Пройди курс «Охрана труда 2024»', reward: '+4 балла к Обучению' },
    { text: 'Выполни 3 задачи до дедлайна', reward: '+2 балла к Задачам' },
  ],
};

const LEVEL_COLOR: Record<string, string> = {
  A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A',
};

interface RatingDetailProps {
  onBack: () => void;
}

const RatingDetail = ({ onBack }: RatingDetailProps) => {
  const levelColor = LEVEL_COLOR[MOCK.level];

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-2">
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Мой рейтинг</h1>
          <div className="flex items-center gap-1 mt-0.5">
            <Lock size={11} color="#4B4F63" />
            <span style={{ fontSize: 11, color: '#4B4F63' }}>Виден только вам</span>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-4 pt-4">
        {/* Главный блок — балл + уровень */}
        <div
          className="rounded-2xl p-6 text-center relative overflow-hidden"
          style={{ background: '#13151C', border: '1px solid #232638' }}
        >
          {/* Свечение за уровнем */}
          <div
            className="absolute inset-0 opacity-10"
            style={{ background: `radial-gradient(circle at 50% 40%, ${levelColor} 0%, transparent 65%)` }}
          />

          <div className="relative flex items-center justify-center gap-5">
            {/* Балл */}
            <div>
              <p
                className="leading-none"
                style={{ fontSize: 72, fontWeight: 900, color: '#F97316', letterSpacing: -2 }}
              >
                {MOCK.score}
              </p>
              <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 4 }}>из 100 баллов</p>
            </div>

            {/* Уровень */}
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `${levelColor}18`,
                border: `2px solid ${levelColor}40`,
              }}
            >
              <span style={{ fontSize: 44, fontWeight: 900, color: levelColor }}>{MOCK.level}</span>
            </div>
          </div>

          {/* Динамика */}
          <div className="flex items-center justify-center gap-1 mt-3">
            <ArrowUpRight size={16} color={levelColor} />
            <span style={{ fontSize: 14, fontWeight: 600, color: levelColor }}>
              {MOCK.delta} к прошлому месяцу
            </span>
          </div>
        </div>

        {/* Мини-график */}
        <div
          className="rounded-2xl p-4"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}
        >
          <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 16 }}>
            Динамика за 6 месяцев
          </p>
          <ResponsiveContainer width="100%" height={110}>
            <LineChart data={MOCK.history} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
              <XAxis
                dataKey="month"
                tick={{ fill: '#4B4F63', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[
                  (min: number) => Math.max(0, Math.floor(min * 0.95)),
                  (max: number) => Math.min(100, Math.ceil(max * 1.05)),
                ]}
                hide
              />
              <Tooltip
                contentStyle={{ background: '#13151C', border: '1px solid #232638', borderRadius: 12, fontSize: 13 }}
                labelStyle={{ color: '#8B8FA8' }}
                itemStyle={{ color: '#F97316' }}
                formatter={(v: number) => [v, 'Балл']}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#F97316"
                strokeWidth={2.5}
                dot={{ fill: '#F97316', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#F97316' }}
              >
                <LabelList
                  dataKey="score"
                  position="top"
                  style={{ fill: '#E2E4EC', fontSize: 11, fontWeight: 600, fontFamily: 'Inter' }}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 4 категории */}
        <div>
          <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 12 }}>
            По категориям
          </p>
          <div className="space-y-3">
            {MOCK.categories.map(cat => (
              <div
                key={cat.name}
                className="rounded-2xl p-4"
                style={{ background: '#1A1D26', border: '1px solid #232638' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 16 }}>{cat.icon}</span>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>{cat.name}</p>
                      <p style={{ fontSize: 11, color: '#4B4F63' }}>Вес {cat.weight}%</p>
                    </div>
                  </div>
                  <span style={{ fontSize: 22, fontWeight: 700, color: cat.color }}>{cat.score}</span>
                </div>
                {/* Прогресс */}
                <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${cat.score}%`,
                      background: cat.color,
                      borderRadius: 99,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Как вырасти */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} color="#F97316" />
            <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Как вырасти</p>
          </div>
          <div className="space-y-3">
            {MOCK.tips.map((tip, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl p-4"
                style={{ background: '#1A1D26', border: '1px solid #232638' }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)' }}
                >
                  <span style={{ fontSize: 16 }}>💪</span>
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: 14, fontWeight: 500, color: '#E2E4EC' }}>{tip.text}</p>
                  <p style={{ fontSize: 12, color: '#1D9E75', fontWeight: 600, marginTop: 2 }}>{tip.reward}</p>
                </div>
                <ChevronRight size={16} color="#4B4F63" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingDetail;
