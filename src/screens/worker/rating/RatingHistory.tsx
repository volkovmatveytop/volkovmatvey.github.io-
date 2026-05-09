// R-03 · История рейтинга · P2
import React from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const HISTORY = [
  { month: 'Ноя 24', score: 86, level: 'B', delta: null,   event: null },
  { month: 'Дек 24', score: 91, level: 'A', delta: +5,    event: 'Повышение до уровня A' },
  { month: 'Янв 25', score: 93, level: 'A', delta: +2,    event: null },
  { month: 'Фев 25', score: 90, level: 'A', delta: -3,    event: 'Опоздание ×3' },
  { month: 'Мар 25', score: 95, level: 'A', delta: +5,    event: 'Получил разряд 4' },
  { month: 'Апр 25', score: 97, level: 'A', delta: +2,    event: 'Прошёл 2 курса' },
  { month: 'Май 25', score: 98.4, level: 'A', delta: +1.4, event: null },
];

const LEVEL_COLOR: Record<string, string> = { A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A' };

interface RatingHistoryProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const RatingHistory = ({ onBack, onNavigate }: RatingHistoryProps) => {
  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>История рейтинга</h1>
      </div>

      {/* График */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', marginBottom: 12 }}>Динамика за 7 месяцев</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={HISTORY} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fill: '#4B4F63', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[80, 100]} tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#13151C', border: '1px solid #F97316' + '40', borderRadius: 8 }}
                labelStyle={{ color: '#8B8FA8', fontSize: 11 }}
                formatter={(v: number) => [`${v}`, 'Балл']}
              />
              <ReferenceLine y={90} stroke="#232638" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="score" stroke="#F97316" strokeWidth={2.5}
                dot={{ fill: '#F97316', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Таблица */}
      <div className="px-5">
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          {/* Заголовок */}
          <div className="grid grid-cols-4 px-4 py-2.5" style={{ borderBottom: '1px solid #232638' }}>
            {['Месяц', 'Балл', 'Уровень', 'Изм.'].map(h => (
              <p key={h} style={{ fontSize: 10, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</p>
            ))}
          </div>
          {[...HISTORY].reverse().map((row, i) => {
            const DeltaIcon = row.delta === null ? Minus : row.delta > 0 ? TrendingUp : TrendingDown;
            const deltaColor = row.delta === null ? '#4B4F63' : row.delta > 0 ? '#1D9E75' : '#E24B4A';
            return (
              <div key={i} className="grid grid-cols-4 px-4 py-3 items-center"
                style={{ borderBottom: i < HISTORY.length - 1 ? '1px solid #0F1119' : 'none' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#E2E4EC' }}>{row.month}</p>
                  {row.event && (
                    <p style={{ fontSize: 10, color: '#F97316', marginTop: 1 }}>{row.event}</p>
                  )}
                </div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{row.score}</p>
                <span className="px-2 py-0.5 rounded-full inline-block"
                  style={{ fontSize: 11, fontWeight: 700, color: LEVEL_COLOR[row.level], background: `${LEVEL_COLOR[row.level]}15`, width: 'fit-content' }}>
                  {row.level}
                </span>
                <div className="flex items-center gap-1">
                  <DeltaIcon size={13} color={deltaColor} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: deltaColor }}>
                    {row.delta === null ? '—' : `${row.delta > 0 ? '+' : ''}${row.delta}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNavBar activeScreen="rating-detail" onNavigate={onNavigate} />
    </div>
  );
};

export default RatingHistory;
