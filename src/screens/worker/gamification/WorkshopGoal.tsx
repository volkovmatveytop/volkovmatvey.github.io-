// G-08 · Цель цеха · P2
import React from 'react';
import { ArrowLeft, Target, Coins, TrendingUp, Users } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface WorkshopGoalProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const GOAL_CURRENT = 78;  // % текущий прогресс
const GOAL_TARGET = 95;   // % целевой
const GOAL_REMAINING = GOAL_TARGET - GOAL_CURRENT; // = 17%
const REWARD_COINS = 200;
const DEADLINE = '31 мая 2026';
const GOAL_TITLE = 'Производительность цеха';
const GOAL_DESCRIPTION = 'Команда достигает 95% выполнения плана за месяц';

interface Contributor {
  id: string;
  name: string; // анонимное
  contribution: number; // %
  tasks: number;
}

// TODO: заменить на API — анонимный список
const CONTRIBUTORS: Contributor[] = [
  { id: 'c1', name: 'Участник #1', contribution: 94, tasks: 47 },
  { id: 'c2', name: 'Участник #2', contribution: 91, tasks: 43 },
  { id: 'c3', name: 'Вы',          contribution: 88, tasks: 41 },
  { id: 'c4', name: 'Участник #4', contribution: 85, tasks: 38 },
  { id: 'c5', name: 'Участник #5', contribution: 81, tasks: 35 },
  { id: 'c6', name: 'Участник #6', contribution: 78, tasks: 32 },
  { id: 'c7', name: 'Участник #7', contribution: 72, tasks: 28 },
  { id: 'c8', name: 'Участник #8', contribution: 65, tasks: 24 },
];

// SVG arc parameters
const R = 70;          // radius
const CX_ARC = 100;    // center x
const CY_ARC = 100;    // center y
const START_ANGLE = -200; // degrees, left of bottom
const END_ANGLE = 20;    // degrees, right of bottom
const SWEEP = END_ANGLE - START_ANGLE; // 220°

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const s = polarToXY(cx, cy, r, startDeg);
  const e = polarToXY(cx, cy, r, endDeg);
  const largeArc = (endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${s.x},${s.y} A ${r},${r} 0 ${largeArc} 1 ${e.x},${e.y}`;
}

const WorkshopGoal = ({ onBack, onNavigate }: WorkshopGoalProps) => {
  // Прогресс — пропорция от sweep дуги
  const currentEnd = START_ANGLE + (GOAL_CURRENT / 100) * SWEEP;
  const targetEnd  = START_ANGLE + (GOAL_TARGET  / 100) * SWEEP;

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: '#1A1D26', border: '1px solid #232638',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Цель цеха</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>до {DEADLINE}</p>
        </div>
        <Target size={22} color="#378ADD" />
      </div>

      <div className="px-5 space-y-4">
        {/* Большая дуговая диаграмма */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 20,
            padding: '20px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', marginBottom: 12, textAlign: 'center' }}>
            {GOAL_TITLE.toUpperCase()}
          </div>

          {/* SVG дуга */}
          <div style={{ position: 'relative', width: 200, height: 130 }}>
            <svg viewBox="0 0 200 130" width="200" height="130">
              {/* Фоновая дуга (серая) */}
              <path
                d={arcPath(CX_ARC, CY_ARC, R, START_ANGLE, END_ANGLE)}
                fill="none"
                stroke="#232638"
                strokeWidth="14"
                strokeLinecap="round"
              />

              {/* Целевая дуга (пунктир) */}
              <path
                d={arcPath(CX_ARC, CY_ARC, R, START_ANGLE, targetEnd)}
                fill="none"
                stroke="rgba(55,138,221,0.25)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />

              {/* Прогресс дуга */}
              <path
                d={arcPath(CX_ARC, CY_ARC, R, START_ANGLE, currentEnd)}
                fill="none"
                stroke="url(#arcGrad)"
                strokeWidth="14"
                strokeLinecap="round"
              />

              <defs>
                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#378ADD" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
              </defs>

              {/* Маркер цели */}
              {(() => {
                const { x, y } = polarToXY(CX_ARC, CY_ARC, R, targetEnd);
                return (
                  <>
                    <circle cx={x} cy={y} r="6" fill="#232638" stroke="#378ADD" strokeWidth="2" />
                    <circle cx={x} cy={y} r="2.5" fill="#378ADD" />
                  </>
                );
              })()}

              {/* Центральный текст */}
              <text x={CX_ARC} y={CY_ARC - 6} textAnchor="middle" fill="#fff" fontSize="28" fontWeight="900" fontFamily="Inter, sans-serif">
                {GOAL_CURRENT}%
              </text>
              <text x={CX_ARC} y={CY_ARC + 14} textAnchor="middle" fill="#8B8FA8" fontSize="11" fontFamily="Inter, sans-serif">
                из {GOAL_TARGET}%
              </text>
            </svg>
          </div>

          {/* Осталось */}
          <div
            style={{
              marginTop: 8,
              background: 'rgba(249,115,22,0.08)',
              border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: 10,
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <TrendingUp size={15} color="#F97316" />
            <span style={{ color: '#F97316', fontSize: 13, fontWeight: 700 }}>
              Осталось {GOAL_REMAINING}%
            </span>
            <span style={{ color: '#8B8FA8', fontSize: 12, marginLeft: 4 }}>до цели</span>
          </div>

          <p style={{ color: '#8B8FA8', fontSize: 12, textAlign: 'center', marginTop: 8, lineHeight: 1.5, margin: '8px 0 0' }}>
            {GOAL_DESCRIPTION}
          </p>
        </div>

        {/* Мотивационный баннер */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(249,115,22,0.1), rgba(251,191,36,0.06))',
            border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: 16,
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(249,115,22,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Coins size={22} color="#F97316" />
          </div>
          <div>
            <div style={{ color: '#F97316', fontSize: 15, fontWeight: 800 }}>
              +{REWARD_COINS} монет каждому
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 3, lineHeight: 1.4 }}>
              Если цех выполнит цель до {DEADLINE} — каждый участник получит ISN
            </div>
          </div>
        </div>

        {/* Участники */}
        <div>
          <div
            className="flex items-center gap-2"
            style={{ marginBottom: 12 }}
          >
            <Users size={14} color="#8B8FA8" />
            <span style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>
              УЧАСТНИКИ — {CONTRIBUTORS.length} человек
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CONTRIBUTORS.map((c, i) => {
              const isMe = c.name === 'Вы';
              return (
                <div
                  key={c.id}
                  style={{
                    background: isMe ? 'rgba(249,115,22,0.06)' : '#1A1D26',
                    border: isMe ? '1px solid rgba(249,115,22,0.25)' : '1px solid #232638',
                    borderRadius: 12,
                    padding: '10px 14px',
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Номер */}
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        background: isMe ? 'rgba(249,115,22,0.15)' : '#232638',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <span style={{ color: isMe ? '#F97316' : '#4B4F63', fontSize: 11, fontWeight: 700 }}>
                        {i + 1}
                      </span>
                    </div>

                    {/* Имя + бар */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="flex items-center gap-2" style={{ marginBottom: 5 }}>
                        <span style={{ color: isMe ? '#F97316' : '#fff', fontSize: 12, fontWeight: isMe ? 700 : 500 }}>
                          {c.name}
                        </span>
                        {isMe && (
                          <span
                            style={{
                              background: '#F97316',
                              color: '#fff',
                              borderRadius: 4,
                              padding: '1px 5px',
                              fontSize: 9,
                              fontWeight: 800,
                            }}
                          >
                            ВЫ
                          </span>
                        )}
                        <span style={{ color: '#4B4F63', fontSize: 10, marginLeft: 'auto', flexShrink: 0 }}>
                          {c.tasks} задач
                        </span>
                      </div>
                      {/* Прогресс-бар */}
                      <div style={{ height: 4, background: '#232638', borderRadius: 2, overflow: 'hidden' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${c.contribution}%`,
                            background: isMe
                              ? 'linear-gradient(90deg, #F97316, #FBBF24)'
                              : (c.contribution >= 90 ? '#1D9E75' : c.contribution >= 80 ? '#3B82F6' : '#4B4F63'),
                            borderRadius: 2,
                          }}
                        />
                      </div>
                    </div>

                    {/* Процент */}
                    <span
                      style={{
                        color: isMe ? '#F97316' : (c.contribution >= 90 ? '#1D9E75' : '#8B8FA8'),
                        fontSize: 13,
                        fontWeight: 700,
                        flexShrink: 0,
                        marginLeft: 8,
                      }}
                    >
                      {c.contribution}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Легенда анонимности */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 12,
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 15, flexShrink: 0 }}>🔒</span>
          <p style={{ color: '#4B4F63', fontSize: 11, margin: 0, lineHeight: 1.5 }}>
            Имена участников анонимны для других. Только вы видите, что «Вы» — это вы.
          </p>
        </div>
      </div>

      <BottomNavBar activeScreen="gamification" onNavigate={onNavigate} />
    </div>
  );
};

export default WorkshopGoal;
