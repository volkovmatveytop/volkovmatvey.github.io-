// G-05 · Игра «Работай завод» — цех · P2
import React, { useState } from 'react';
import { ArrowLeft, Lock, ChevronRight, Zap, Trophy, Target, Info } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface FactoryGameProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onUnlock: () => void;
  onRanking: () => void;
  onGoal: () => void;
}

// ─── Данные ───────────────────────────────────────────────────────────────────

// TODO: заменить на API
const FACTORY_LEVEL = 8;
const FACTORY_XP = 6240;
const FACTORY_XP_NEXT = 8000;
const FACTORY_NAME = 'Завод «Виктор-8»';

interface Machine {
  id: string;
  col: number;
  row: number;
  name: string;
  type: string;
  locked: boolean;
  level: number;
  top: string;
  left: string;
  right: string;
  iconChar: string;
}

// Порядок отрисовки: сначала дальние (col+row маленький), потом ближние
const MACHINES: Machine[] = [
  // (0,0) дальний левый
  { id: 'm1', col: 0, row: 0, name: 'Токарный ЧПУ-1', type: 'ЧПУ', locked: false, level: 5,
    top: '#378ADD', left: '#1D5F99', right: '#144A7A', iconChar: 'Т' },
  // (1,0)
  { id: 'm2', col: 1, row: 0, name: 'Пресс гидравлический', type: 'Пресс', locked: false, level: 4,
    top: '#A78BFA', left: '#6B52C8', right: '#5040A0', iconChar: 'П' },
  // (2,0) дальний правый
  { id: 'm3', col: 2, row: 0, name: 'Фрезерный ЧПУ', type: 'ЧПУ', locked: false, level: 6,
    top: '#1D9E75', left: '#0F6648', right: '#0A4E37', iconChar: 'Ф' },
  // (0,1)
  { id: 'm4', col: 0, row: 1, name: 'Компрессорная', type: 'Обеспечение', locked: false, level: 3,
    top: '#EF9F27', left: '#A06B1A', right: '#7C5214', iconChar: 'К' },
  // (1,1) центр
  { id: 'm5', col: 1, row: 1, name: 'Главный пульт', type: 'Управление', locked: false, level: 8,
    top: '#F97316', left: '#B54E0C', right: '#8E3D09', iconChar: '⚙' },
  // (2,1)
  { id: 'm6', col: 2, row: 1, name: 'Шлифовальный', type: 'Финишная обработка', locked: false, level: 5,
    top: '#22D3EE', left: '#0E8FA6', right: '#096E80', iconChar: 'Ш' },
  // (0,2) ближний левый
  { id: 'm7', col: 0, row: 2, name: 'Сварочный пост', type: 'Сварка', locked: false, level: 4,
    top: '#F43F5E', left: '#A81A34', right: '#841527', iconChar: 'С' },
  // (1,2) — заблокировано
  { id: 'm8', col: 1, row: 2, name: 'Токарный ЧПУ-3', type: 'ЧПУ', locked: true, level: 0,
    top: '#2A2D3A', left: '#1A1D26', right: '#13151C', iconChar: '🔒' },
  // (2,2) — заблокировано
  { id: 'm9', col: 2, row: 2, name: 'Покрасочная камера', type: 'Покраска', locked: true, level: 0,
    top: '#2A2D3A', left: '#1A1D26', right: '#13151C', iconChar: '🔒' },
];

const UNLOCK_TASKS = [
  { machine: 'Токарный ЧПУ-3', require: 'Выполни ещё 12 задач', progress: 38, max: 50, xp: 800 },
  { machine: 'Покрасочная камера', require: 'Пройди курс «Финишная обработка»', progress: 0, max: 1, xp: 1200 },
];

// ─── ISO Утилиты ───────────────────────────────────────────────────────────────

const TW = 88; // tile width
const TH = 44; // tile height
const BH = 44; // box height
const OX = 195; // origin X
const OY = 72;  // origin Y

function isoXY(col: number, row: number) {
  return {
    x: OX + (col - row) * TW / 2,
    y: OY + (col + row) * TH / 2,
  };
}

function topPath(px: number, py: number) {
  return `M ${px},${py} L ${px + TW / 2},${py + TH / 2} L ${px},${py + TH} L ${px - TW / 2},${py + TH / 2} Z`;
}

function leftPath(px: number, py: number) {
  return `M ${px - TW / 2},${py + TH / 2} L ${px},${py + TH} L ${px},${py + TH + BH} L ${px - TW / 2},${py + TH / 2 + BH} Z`;
}

function rightPath(px: number, py: number) {
  return `M ${px},${py + TH} L ${px + TW / 2},${py + TH / 2} L ${px + TW / 2},${py + TH / 2 + BH} L ${px},${py + TH + BH} Z`;
}

// Рендер порядок: сначала строки с меньшим (col+row), потом большим
const SORTED_MACHINES = [...MACHINES].sort((a, b) => {
  const sumA = a.col + a.row;
  const sumB = b.col + b.row;
  if (sumA !== sumB) return sumA - sumB;
  return a.col - b.col;
});

// ─── Компонент ─────────────────────────────────────────────────────────────────

const FactoryGame = ({ onBack, onNavigate, onUnlock, onRanking, onGoal }: FactoryGameProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showUnlockPanel, setShowUnlockPanel] = useState(false);

  const selected = MACHINES.find(m => m.id === selectedId);
  const xpPercent = Math.round((FACTORY_XP / FACTORY_XP_NEXT) * 100);

  const handleMachineTap = (machine: Machine) => {
    setSelectedId(machine.id === selectedId ? null : machine.id);
  };

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}
    >
      {/* Шапка */}
      <div
        className="flex items-center gap-3 px-5"
        style={{ paddingTop: 52, paddingBottom: 12 }}
      >
        <button
          onClick={onBack}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: '#1A1D26', border: '1px solid #232638',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
          }}
        >
          <ArrowLeft size={18} />
        </button>

        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2">
            <span style={{ color: '#fff', fontSize: 15, fontWeight: 800 }}>{FACTORY_NAME}</span>
            <span
              style={{
                background: 'rgba(249,115,22,0.15)',
                color: '#F97316',
                borderRadius: 6,
                padding: '1px 7px',
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              Ур. {FACTORY_LEVEL}
            </span>
          </div>
          {/* XP бар */}
          <div style={{ marginTop: 5 }}>
            <div
              style={{
                height: 5,
                background: '#232638',
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${xpPercent}%`,
                  background: 'linear-gradient(90deg, #F97316, #FBBF24)',
                  borderRadius: 3,
                }}
              />
            </div>
            <div className="flex justify-between" style={{ marginTop: 2 }}>
              <span style={{ color: '#8B8FA8', fontSize: 9 }}>{FACTORY_XP.toLocaleString()} XP</span>
              <span style={{ color: '#8B8FA8', fontSize: 9 }}>{FACTORY_XP_NEXT.toLocaleString()} XP</span>
            </div>
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="flex gap-2">
          <button
            onClick={onRanking}
            style={{
              width: 34, height: 34, borderRadius: 10,
              background: '#1A1D26', border: '1px solid #232638',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Trophy size={16} color="#EF9F27" />
          </button>
          <button
            onClick={onGoal}
            style={{
              width: 34, height: 34, borderRadius: 10,
              background: '#1A1D26', border: '1px solid #232638',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Target size={16} color="#378ADD" />
          </button>
        </div>
      </div>

      {/* Изометрический цех */}
      <div style={{ position: 'relative' }}>
        <svg
          viewBox="0 0 390 290"
          width="390"
          height="290"
          style={{ display: 'block' }}
        >
          {/* Фон — затемнённый пол */}
          <defs>
            <radialGradient id="floorGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A1D26" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#0D0F14" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="195" cy="170" rx="180" ry="80" fill="url(#floorGrad)" />

          {/* Сетка пола (тонкие линии) */}
          {[-1, 0, 1, 2, 3].map(c =>
            [-1, 0, 1, 2, 3].map(r => {
              const { x, y } = isoXY(c, r);
              return (
                <polygon
                  key={`floor-${c}-${r}`}
                  points={`${x},${y} ${x + TW / 2},${y + TH / 2} ${x},${y + TH} ${x - TW / 2},${y + TH / 2}`}
                  fill="none"
                  stroke="rgba(35,38,56,0.5)"
                  strokeWidth="0.5"
                />
              );
            })
          )}

          {/* Станки — в порядке отрисовки (задний → передний) */}
          {SORTED_MACHINES.map(machine => {
            const { x, y } = isoXY(machine.col, machine.row);
            const isSelected = selectedId === machine.id;

            return (
              <g
                key={machine.id}
                onClick={() => handleMachineTap(machine)}
                style={{ cursor: 'pointer' }}
              >
                {/* Glow под выбранным */}
                {isSelected && !machine.locked && (
                  <ellipse
                    cx={x}
                    cy={y + TH + BH / 2}
                    rx={TW / 2 + 6}
                    ry={TH / 2 + 3}
                    fill={machine.top}
                    opacity="0.25"
                  />
                )}

                {/* Левая грань */}
                <path
                  d={leftPath(x, y)}
                  fill={machine.locked ? '#1A1D26' : machine.left}
                  stroke={isSelected ? machine.top : 'rgba(0,0,0,0.3)'}
                  strokeWidth={isSelected ? 1.5 : 0.5}
                />

                {/* Правая грань */}
                <path
                  d={rightPath(x, y)}
                  fill={machine.locked ? '#13151C' : machine.right}
                  stroke={isSelected ? machine.top : 'rgba(0,0,0,0.3)'}
                  strokeWidth={isSelected ? 1.5 : 0.5}
                />

                {/* Верхняя грань */}
                <path
                  d={topPath(x, y)}
                  fill={machine.locked ? '#2A2D3A' : machine.top}
                  stroke={isSelected ? '#fff' : 'rgba(0,0,0,0.3)'}
                  strokeWidth={isSelected ? 2 : 0.5}
                  opacity={machine.locked ? 0.5 : 1}
                />

                {/* Уровень на верхней грани (для разблокированных) */}
                {!machine.locked && (
                  <>
                    <text
                      x={x}
                      y={y + TH / 2 - 2}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.9)"
                      fontSize="11"
                      fontWeight="800"
                      fontFamily="Inter, sans-serif"
                    >
                      {machine.iconChar}
                    </text>
                    <text
                      x={x}
                      y={y + TH / 2 + 9}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.6)"
                      fontSize="8"
                      fontFamily="Inter, sans-serif"
                    >
                      ур.{machine.level}
                    </text>
                  </>
                )}

                {/* Замок на заблокированных */}
                {machine.locked && (
                  <>
                    <circle
                      cx={x}
                      cy={y + TH / 2}
                      r="12"
                      fill="rgba(0,0,0,0.5)"
                    />
                    <text
                      x={x}
                      y={y + TH / 2 + 4}
                      textAnchor="middle"
                      fill="#4B4F63"
                      fontSize="13"
                    >
                      🔒
                    </text>
                  </>
                )}

                {/* Искры над выбранным станком */}
                {isSelected && !machine.locked && (
                  <>
                    <circle cx={x - 8} cy={y - 8} r="2" fill={machine.top} opacity="0.8">
                      <animate attributeName="cy" values={`${y - 8};${y - 18};${y - 8}`} dur="1.2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.8;0;0.8" dur="1.2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx={x + 10} cy={y - 5} r="2.5" fill="#FBBF24" opacity="0.8">
                      <animate attributeName="cy" values={`${y - 5};${y - 16};${y - 5}`} dur="0.9s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="0.9s" repeatCount="indefinite" />
                    </circle>
                    <circle cx={x} cy={y - 12} r="1.5" fill="#fff" opacity="0.7">
                      <animate attributeName="cy" values={`${y - 12};${y - 22};${y - 12}`} dur="1.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;0;0.7" dur="1.4s" repeatCount="indefinite" />
                    </circle>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Тултип выбранного станка */}
        {selected && (
          <div
            style={{
              position: 'absolute',
              bottom: 8,
              left: 20,
              right: 20,
              background: selected.locked ? '#1A1D26' : `linear-gradient(135deg, ${selected.top}20, #1A1D26)`,
              border: `1px solid ${selected.locked ? '#232638' : selected.top + '40'}`,
              borderRadius: 14,
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: selected.locked ? '#232638' : selected.top + '25',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: 16,
              }}
            >
              {selected.locked ? <Lock size={16} color="#4B4F63" /> : selected.iconChar}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: selected.locked ? '#4B4F63' : '#fff', fontSize: 13, fontWeight: 700 }}>
                {selected.name}
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 11, marginTop: 1 }}>
                {selected.locked ? 'Заблокировано' : `${selected.type} · Уровень ${selected.level}`}
              </div>
            </div>
            {selected.locked && (
              <button
                onClick={() => { setSelectedId(null); setShowUnlockPanel(true); }}
                style={{
                  background: 'rgba(249,115,22,0.15)',
                  border: '1px solid rgba(249,115,22,0.3)',
                  borderRadius: 8,
                  padding: '6px 12px',
                  color: '#F97316',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                Разблокировать
              </button>
            )}
          </div>
        )}
      </div>

      {/* Нижняя панель */}
      <div className="px-5">
        {/* Кнопка «Что разблокировать дальше» */}
        <button
          onClick={() => setShowUnlockPanel(!showUnlockPanel)}
          style={{
            width: '100%',
            height: 48,
            borderRadius: 14,
            background: showUnlockPanel ? 'rgba(249,115,22,0.15)' : '#1A1D26',
            border: `1px solid ${showUnlockPanel ? '#F97316' : '#232638'}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 16px',
            cursor: 'pointer',
            marginBottom: 12,
          }}
        >
          <Zap size={16} color="#F97316" />
          <span style={{ color: '#fff', fontSize: 14, fontWeight: 600, flex: 1, textAlign: 'left' }}>
            Что разблокировать дальше?
          </span>
          <ChevronRight
            size={16}
            color="#8B8FA8"
            style={{
              transform: showUnlockPanel ? 'rotate(90deg)' : 'none',
              transition: 'transform 0.2s',
            }}
          />
        </button>

        {/* Панель разблокировки */}
        {showUnlockPanel && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
            {UNLOCK_TASKS.map((task, i) => (
              <div
                key={i}
                style={{
                  background: '#1A1D26',
                  border: '1px solid #232638',
                  borderRadius: 14,
                  padding: '14px 16px',
                }}
              >
                <div className="flex items-start justify-between" style={{ marginBottom: 8 }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>
                      🏭 {task.machine}
                    </div>
                    <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 3 }}>
                      {task.require}
                    </div>
                  </div>
                  <span
                    style={{
                      background: 'rgba(249,115,22,0.1)',
                      color: '#F97316',
                      borderRadius: 6,
                      padding: '2px 8px',
                      fontSize: 10,
                      fontWeight: 700,
                      flexShrink: 0,
                      marginLeft: 8,
                    }}
                  >
                    +{task.xp} XP
                  </span>
                </div>
                {task.max > 1 && (
                  <>
                    <div style={{ height: 4, background: '#232638', borderRadius: 2, overflow: 'hidden', marginBottom: 4 }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${(task.progress / task.max) * 100}%`,
                          background: '#F97316',
                          borderRadius: 2,
                        }}
                      />
                    </div>
                    <div style={{ color: '#8B8FA8', fontSize: 10, textAlign: 'right' }}>
                      {task.progress} / {task.max}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Кнопки игры */}
        <div className="flex gap-3">
          <button
            onClick={onRanking}
            style={{
              flex: 1, height: 44, borderRadius: 12,
              background: '#1A1D26', border: '1px solid #232638',
              color: '#E2E4EC', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 6,
            }}
          >
            <Trophy size={15} color="#EF9F27" />
            Рейтинг
          </button>
          <button
            onClick={onGoal}
            style={{
              flex: 1, height: 44, borderRadius: 12,
              background: '#1A1D26', border: '1px solid #232638',
              color: '#E2E4EC', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 6,
            }}
          >
            <Target size={15} color="#378ADD" />
            Цель цеха
          </button>
          <button
            onClick={onUnlock}
            style={{
              flex: 1, height: 44, borderRadius: 12,
              background: '#F97316', border: 'none',
              color: '#fff', fontSize: 13, fontWeight: 700,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 6,
            }}
          >
            <Zap size={15} />
            DEV: открыть
          </button>
        </div>
      </div>

      <BottomNavBar activeScreen="gamification" onNavigate={onNavigate} />
    </div>
  );
};

export default FactoryGame;
