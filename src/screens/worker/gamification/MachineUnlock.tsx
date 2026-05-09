// G-06 · Игра — разблокировка станка · P2
import React, { useEffect, useState } from 'react';
import { Zap, ChevronRight, ArrowRight } from 'lucide-react';
import { Screen } from '../../../types';

interface MachineUnlockProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onViewFactory: () => void;
  onNext: () => void;
  machineName?: string;
  unlockReason?: string;
  xpGained?: number;
  coinsGained?: number;
}

// TODO: заменить на API
const DEFAULT_MACHINE = 'Токарный ЧПУ-3';
const DEFAULT_REASON = 'выполнено 50 задач';
const DEFAULT_XP = 800;
const DEFAULT_COINS = 120;

// Частицы
interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  opacity: number;
  delay: number;
  dur: number;
}

const COLORS = ['#F97316', '#FBBF24', '#1D9E75', '#378ADD', '#A78BFA', '#fff'];

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 195 + (Math.random() - 0.5) * 120,
    y: 180 + (Math.random() - 0.5) * 80,
    size: 2 + Math.random() * 4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    vx: (Math.random() - 0.5) * 60,
    vy: -(20 + Math.random() * 80),
    opacity: 0.7 + Math.random() * 0.3,
    delay: Math.random() * 0.6,
    dur: 0.8 + Math.random() * 0.8,
  }));
}

const PARTICLES = makeParticles(28);

// Isometric box (станок)
const TW = 100;
const TH = 50;
const BH = 56;
const CX = 195;
const CY = 148;

const MachineUnlock = ({
  onBack,
  onViewFactory,
  onNext,
  machineName = DEFAULT_MACHINE,
  unlockReason = DEFAULT_REASON,
  xpGained = DEFAULT_XP,
  coinsGained = DEFAULT_COINS,
}: MachineUnlockProps) => {
  const [phase, setPhase] = useState<'fly-in' | 'show' | 'idle'>('fly-in');

  useEffect(() => {
    // fly-in → show after 600ms, show → idle after 1000ms
    const t1 = setTimeout(() => setPhase('show'), 600);
    const t2 = setTimeout(() => setPhase('idle'), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const topColor = '#378ADD';
  const leftColor = '#1D5F99';
  const rightColor = '#144A7A';

  // Isometric top diamond
  const topPts = `${CX},${CY} ${CX + TW / 2},${CY + TH / 2} ${CX},${CY + TH} ${CX - TW / 2},${CY + TH / 2}`;
  // Left face
  const leftPts = `${CX - TW / 2},${CY + TH / 2} ${CX},${CY + TH} ${CX},${CY + TH + BH} ${CX - TW / 2},${CY + TH / 2 + BH}`;
  // Right face
  const rightPts = `${CX},${CY + TH} ${CX + TW / 2},${CY + TH / 2} ${CX + TW / 2},${CY + TH / 2 + BH} ${CX},${CY + TH + BH}`;

  const translateY = phase === 'fly-in' ? -60 : 0;
  const opacity = phase === 'fly-in' ? 0 : 1;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif', overflow: 'hidden', position: 'relative' }}
    >
      {/* Фоновое свечение */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Кнопка назад */}
      <button
        onClick={onBack}
        style={{
          position: 'absolute',
          top: 52,
          left: 20,
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: '#1A1D26',
          border: '1px solid #232638',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#8B8FA8',
        }}
      >
        ✕
      </button>

      {/* SVG — анимированный станок + частицы */}
      <div style={{ width: 390, height: 300, position: 'relative', flexShrink: 0 }}>
        <svg
          viewBox="0 0 390 300"
          width="390"
          height="300"
        >
          <defs>
            {/* Glow filter */}
            <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Shimmer gradient for top face */}
            <linearGradient id="topShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#378ADD" />
              <stop offset="50%" stopColor="#5AAFF0" />
              <stop offset="100%" stopColor="#378ADD" />
            </linearGradient>
          </defs>

          {/* Частицы */}
          {phase !== 'fly-in' && PARTICLES.map(p => (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={p.size}
              fill={p.color}
              opacity={p.opacity}
            >
              <animate
                attributeName="cy"
                values={`${p.y};${p.y + p.vy}`}
                dur={`${p.dur}s`}
                begin={`${p.delay}s`}
                repeatCount="1"
                fill="freeze"
              />
              <animate
                attributeName="cx"
                values={`${p.x};${p.x + p.vx}`}
                dur={`${p.dur}s`}
                begin={`${p.delay}s`}
                repeatCount="1"
                fill="freeze"
              />
              <animate
                attributeName="opacity"
                values={`${p.opacity};0`}
                dur={`${p.dur}s`}
                begin={`${p.delay}s`}
                repeatCount="1"
                fill="freeze"
              />
            </circle>
          ))}

          {/* Кольца взрыва */}
          {phase !== 'fly-in' && (
            <>
              <circle cx="195" cy="190" r="20" fill="none" stroke="#378ADD" strokeWidth="2" opacity="0.8">
                <animate attributeName="r" values="20;90" dur="0.8s" repeatCount="1" fill="freeze" />
                <animate attributeName="opacity" values="0.8;0" dur="0.8s" repeatCount="1" fill="freeze" />
              </circle>
              <circle cx="195" cy="190" r="10" fill="none" stroke="#FBBF24" strokeWidth="1.5" opacity="0.6">
                <animate attributeName="r" values="10;60" dur="0.6s" begin="0.1s" repeatCount="1" fill="freeze" />
                <animate attributeName="opacity" values="0.6;0" dur="0.6s" begin="0.1s" repeatCount="1" fill="freeze" />
              </circle>
            </>
          )}

          {/* Станок — анимация влёта сверху */}
          <g
            style={{
              transform: `translateY(${translateY}px)`,
              opacity: opacity,
              transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease',
            }}
            filter={phase !== 'fly-in' ? 'url(#glow)' : undefined}
          >
            {/* Тень / платформа */}
            <ellipse
              cx={CX}
              cy={CY + TH + BH + 8}
              rx={TW / 2 + 10}
              ry={TH / 2 + 4}
              fill="rgba(55,138,221,0.2)"
            />

            {/* Левая грань */}
            <polygon points={leftPts} fill={leftColor} stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

            {/* Правая грань */}
            <polygon points={rightPts} fill={rightColor} stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

            {/* Верхняя грань */}
            <polygon points={topPts} fill="url(#topShimmer)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

            {/* Иконка на верхней грани */}
            <text
              x={CX}
              y={CY + TH / 2 + 2}
              textAnchor="middle"
              fill="rgba(255,255,255,0.95)"
              fontSize="14"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
            >
              Т
            </text>
            <text
              x={CX}
              y={CY + TH / 2 + 13}
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="9"
              fontFamily="Inter, sans-serif"
            >
              ЧПУ
            </text>

            {/* Оранжевый контур выделения */}
            <polygon
              points={topPts}
              fill="none"
              stroke="#F97316"
              strokeWidth="2.5"
              opacity="0.9"
            >
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" repeatCount="indefinite" />
            </polygon>
          </g>
        </svg>
      </div>

      {/* Текст — «Новый станок!» */}
      <div
        style={{
          textAlign: 'center',
          padding: '0 28px',
          opacity: phase === 'fly-in' ? 0 : 1,
          transform: phase === 'fly-in' ? 'translateY(16px)' : 'translateY(0)',
          transition: 'opacity 0.4s ease 0.3s, transform 0.4s ease 0.3s',
        }}
      >
        <div style={{ fontSize: 13, color: '#F97316', fontWeight: 700, letterSpacing: '0.06em', marginBottom: 6 }}>
          🏭 НОВЫЙ СТАНОК!
        </div>
        <h1 style={{ color: '#fff', fontSize: 26, fontWeight: 900, margin: '0 0 6px', lineHeight: 1.2 }}>
          {machineName}
        </h1>
        <p style={{ color: '#8B8FA8', fontSize: 14, margin: 0, lineHeight: 1.5 }}>
          За что: {unlockReason}
        </p>
      </div>

      {/* Награда */}
      <div
        style={{
          marginTop: 20,
          display: 'flex',
          gap: 12,
          opacity: phase === 'fly-in' ? 0 : 1,
          transition: 'opacity 0.4s ease 0.5s',
        }}
      >
        <div
          style={{
            background: 'rgba(249,115,22,0.1)',
            border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: 12,
            padding: '10px 18px',
            textAlign: 'center',
          }}
        >
          <div style={{ color: '#F97316', fontSize: 18, fontWeight: 800 }}>+{coinsGained}</div>
          <div style={{ color: '#8B8FA8', fontSize: 10, marginTop: 1 }}>ISN монет</div>
        </div>
        <div
          style={{
            background: 'rgba(251,191,36,0.1)',
            border: '1px solid rgba(251,191,36,0.25)',
            borderRadius: 12,
            padding: '10px 18px',
            textAlign: 'center',
          }}
        >
          <Zap size={18} color="#FBBF24" style={{ marginBottom: 2 }} />
          <div style={{ color: '#FBBF24', fontSize: 18, fontWeight: 800 }}>+{xpGained}</div>
          <div style={{ color: '#8B8FA8', fontSize: 10, marginTop: 1 }}>XP</div>
        </div>
      </div>

      {/* Кнопки */}
      <div
        style={{
          marginTop: 28,
          width: '100%',
          padding: '0 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          opacity: phase === 'idle' ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      >
        <button
          onClick={onViewFactory}
          style={{
            width: '100%',
            height: 52,
            borderRadius: 16,
            background: '#F97316',
            border: 'none',
            color: '#fff',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          Посмотреть в цехе
          <ChevronRight size={18} />
        </button>
        <button
          onClick={onNext}
          style={{
            width: '100%',
            height: 52,
            borderRadius: 16,
            background: 'transparent',
            border: '1px solid #232638',
            color: '#8B8FA8',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          Что дальше
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default MachineUnlock;
