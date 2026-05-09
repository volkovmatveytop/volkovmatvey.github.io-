// M-12 · Коллективные цели цеха · P2
import React, { useState } from 'react';
import { ArrowLeft, Target, Plus, Trophy, X } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const GOAL = {
  month: 'Декабрь 2025',
  current: 78,
  target: 95,
  reward: 200,
  status: 'ahead' as 'ahead' | 'behind',
};

// Анонимный вклад (без имён)
const CONTRIBUTIONS = [
  { initials: 'В', pct: 94 },
  { initials: 'К', pct: 88 },
  { initials: 'С', pct: 85 },
  { initials: 'П', pct: 82 },
  { initials: 'М', pct: 79 },
  { initials: 'О', pct: 76 },
  { initials: 'Г', pct: 70 },
  { initials: 'Ф', pct: 68 },
  { initials: 'Б', pct: 62 },
  { initials: 'Н', pct: 55 },
];

const CONTRIBUTION_COLORS = ['#1D9E75', '#378ADD', '#F97316', '#EF9F27', '#A78BFA'];

// Дуговой прогресс SVG
function ArcProgress({ current, target }: { current: number; target: number }) {
  const pct = Math.min(current / target, 1);
  const r = 90;
  const cx = 110;
  const cy = 110;
  const startAngle = -210;
  const totalAngle = 240;
  const angle = startAngle + totalAngle * pct;

  const toRad = (a: number) => (a * Math.PI) / 180;
  const arcX = (a: number) => cx + r * Math.cos(toRad(a));
  const arcY = (a: number) => cy + r * Math.sin(toRad(a));

  const endX = arcX(angle);
  const endY = arcY(angle);
  const bgEndX = arcX(startAngle + totalAngle);
  const bgEndY = arcY(startAngle + totalAngle);
  const startX = arcX(startAngle);
  const startY = arcY(startAngle);

  const largeArc = totalAngle * pct > 180 ? 1 : 0;
  const bgLargeArc = totalAngle > 180 ? 1 : 0;

  return (
    <svg width={220} height={200} viewBox="0 0 220 200">
      {/* Фоновая дуга */}
      <path d={`M ${startX} ${startY} A ${r} ${r} 0 ${bgLargeArc} 1 ${bgEndX} ${bgEndY}`}
        fill="none" stroke="#232638" strokeWidth={14} strokeLinecap="round" />
      {/* Прогресс */}
      {pct > 0 && (
        <path d={`M ${startX} ${startY} A ${r} ${r} 0 ${largeArc} 1 ${endX} ${endY}`}
          fill="none" stroke="#F97316" strokeWidth={14} strokeLinecap="round" />
      )}
      {/* Текст */}
      <text x={cx} y={cy - 8} textAnchor="middle" fill="#FFFFFF" fontSize={38} fontWeight={900} fontFamily="Inter">
        {current}%
      </text>
      <text x={cx} y={cy + 20} textAnchor="middle" fill="#8B8FA8" fontSize={13} fontFamily="Inter">
        из {target}%
      </text>
    </svg>
  );
}

interface ManagerGoalsProps {
  onBack: () => void;
}

const ManagerGoals = ({ onBack }: ManagerGoalsProps) => {
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [newTarget, setNewTarget] = useState('95');
  const [newReward, setNewReward] = useState('200');
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };

  const remaining = GOAL.target - GOAL.current;
  const aheadBehind = GOAL.status === 'ahead' ? '🟢 Идём с опережением' : '🔴 Идём с отставанием';

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Коллективные цели</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Цех №4 · {GOAL.month}</p>
            </div>
          </div>
          <button onClick={() => setShowNewGoal(true)}
            className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
            <Plus size={16} />
            Новая цель
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Главная карточка с прогрессом */}
          <div className="col-span-2 rounded-2xl p-6 flex flex-col items-center"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <ArcProgress current={GOAL.current} target={GOAL.target} />
            <div className="text-center mb-4">
              <p style={{ fontSize: 16, fontWeight: 700, color: '#E2E4EC', marginBottom: 4 }}>{aheadBehind}</p>
              <p style={{ fontSize: 13, color: '#8B8FA8' }}>До цели осталось {remaining}%</p>
            </div>
            {/* Мотивация */}
            <div className="w-full rounded-2xl p-4 flex items-center gap-3"
              style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.2)' }}>
              <Trophy size={20} color="#F97316" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>
                При выполнении — <span style={{ color: '#F97316' }}>+{GOAL.reward} монет</span> каждому участнику
              </p>
            </div>
          </div>

          {/* Вклад (анонимно) */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center gap-2 mb-4">
              <Target size={15} color="#F97316" />
              <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Вклад участников</p>
            </div>
            <p style={{ fontSize: 11, color: '#4B4F63', marginBottom: 12 }}>Анонимно · порядок случайный</p>
            <div className="space-y-3">
              {CONTRIBUTIONS.map((c, i) => {
                const color = CONTRIBUTION_COLORS[i % CONTRIBUTION_COLORS.length];
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}18`, fontSize: 11, fontWeight: 700, color }}>
                      {c.initials}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ height: 6, borderRadius: 99, background: '#232638', overflow: 'hidden' }}>
                        <div style={{ width: `${c.pct}%`, height: '100%', background: color, borderRadius: 99 }} />
                      </div>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color, width: 32, textAlign: 'right' }}>
                      {c.pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Модал новой цели */}
      {showNewGoal && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setShowNewGoal(false)}>
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638', width: 400 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Установить цель</h3>
              <button onClick={() => setShowNewGoal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                <X size={18} color="#8B8FA8" />
              </button>
            </div>
            <div className="space-y-4 mb-5">
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Целевой % выполнения задач</p>
                <input type="number" value={newTarget} onChange={e => setNewTarget(e.target.value)}
                  className="w-full rounded-xl px-4 outline-none"
                  style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Награда за выполнение (монет)</p>
                <input type="number" value={newReward} onChange={e => setNewReward(e.target.value)}
                  className="w-full rounded-xl px-4 outline-none"
                  style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowNewGoal(false)} className="flex-1 rounded-xl"
                style={{ height: 48, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Отмена
              </button>
              <button onClick={() => setShowNewGoal(false)} className="flex-1 rounded-xl"
                style={{ height: 48, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                Установить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerGoals;
