// G-07 · Рейтинг заводов · P2
import React, { useState } from 'react';
import { ArrowLeft, Trophy, Clock, Crown, Medal, Star } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface FactoryRankingProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const MY_FACTORY_RANK = 4;
const TOURNAMENT_DAYS_LEFT = 23;
const TOURNAMENT_PRIZE_COINS = 500;

interface RankedFactory {
  rank: number;
  name: string; // анонимное
  level: number;
  xp: number;
  machines: number;
  badge?: 'gold' | 'silver' | 'bronze';
  isMe?: boolean;
}

const FACTORIES: RankedFactory[] = [
  { rank: 1, name: 'Завод «Альфа-1»',    level: 15, xp: 18420, machines: 9, badge: 'gold' },
  { rank: 2, name: 'Завод «Прометей»',   level: 13, xp: 15800, machines: 9, badge: 'silver' },
  { rank: 3, name: 'Завод «Сигма»',      level: 12, xp: 14100, machines: 8, badge: 'bronze' },
  { rank: 4, name: 'Завод «Виктор-8»',   level: 8,  xp: 6240,  machines: 7, isMe: true },
  { rank: 5, name: 'Завод «Механик»',    level: 7,  xp: 5800,  machines: 7 },
  { rank: 6, name: 'Завод «Стальной»',   level: 7,  xp: 5500,  machines: 6 },
  { rank: 7, name: 'Завод «Восток-3»',   level: 6,  xp: 4900,  machines: 6 },
  { rank: 8, name: 'Завод «Стремление»', level: 5,  xp: 4100,  machines: 5 },
  { rank: 9, name: 'Завод «Восход»',     level: 4,  xp: 3200,  machines: 4 },
  { rank: 10, name: 'Завод «Новатор»',   level: 3,  xp: 2400,  machines: 3 },
];

function badgeIcon(badge: RankedFactory['badge'], size = 18) {
  if (badge === 'gold')   return <Crown size={size} color="#FBBF24" />;
  if (badge === 'silver') return <Medal size={size} color="#9CA3AF" />;
  if (badge === 'bronze') return <Star  size={size} color="#B45309" />;
  return null;
}

function xpBar(xp: number, max: number) {
  return Math.min(100, Math.round((xp / max) * 100));
}

const MAX_XP = FACTORIES[0].xp;

type Tab = 'all' | 'near';

const FactoryRanking = ({ onBack, onNavigate }: FactoryRankingProps) => {
  const [tab, setTab] = useState<Tab>('all');

  const displayList = tab === 'near'
    ? FACTORIES.filter(f => Math.abs(f.rank - MY_FACTORY_RANK) <= 2)
    : FACTORIES;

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
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Рейтинг заводов</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>
            Ваш завод — #{MY_FACTORY_RANK} из {FACTORIES.length}
          </p>
        </div>
        <Trophy size={22} color="#FBBF24" />
      </div>

      <div className="px-5 space-y-4">
        {/* Баннер турнира */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(249,115,22,0.08))',
            border: '1px solid rgba(251,191,36,0.2)',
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
              background: 'rgba(251,191,36,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Trophy size={22} color="#FBBF24" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#FBBF24', fontSize: 14, fontWeight: 800 }}>
              🏆 До следующего турнира
            </div>
            <div style={{ color: '#fff', fontSize: 20, fontWeight: 900, marginTop: 1 }}>
              {TOURNAMENT_DAYS_LEFT} дней
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 11, marginTop: 2 }}>
              Победитель получит +{TOURNAMENT_PRIZE_COINS} ISN каждому участнику
            </div>
          </div>
          <div className="flex items-center gap-1" style={{ color: '#EF9F27', fontSize: 12 }}>
            <Clock size={13} />
            <span>{TOURNAMENT_DAYS_LEFT}д</span>
          </div>
        </div>

        {/* Топ-3 пьедестал */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            padding: '16px',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', marginBottom: 14, textAlign: 'center' }}>
            ТОП-3 ЭТОГО МЕСЯЦА
          </div>
          <div className="flex items-end justify-center gap-3">
            {/* 2-е место */}
            {[FACTORIES[1], FACTORIES[0], FACTORIES[2]].map((f, visualIdx) => {
              const heights = [88, 108, 72];
              const labels = ['2', '1', '3'];
              const colors = ['#9CA3AF', '#FBBF24', '#B45309'];
              const bgColors = ['rgba(156,163,175,0.1)', 'rgba(251,191,36,0.12)', 'rgba(180,83,9,0.1)'];
              const h = heights[visualIdx];
              const color = colors[visualIdx];
              return (
                <div key={f.rank} className="flex flex-col items-center" style={{ flex: 1 }}>
                  <div style={{ color: '#8B8FA8', fontSize: 10, marginBottom: 4, textAlign: 'center', lineHeight: 1.3 }}>
                    {f.name.replace('Завод «', '').replace('»', '')}
                  </div>
                  <div style={{ color: color, fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                    ур.{f.level}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: h,
                      background: bgColors[visualIdx],
                      border: `2px solid ${color}40`,
                      borderRadius: '8px 8px 0 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ color: color, fontSize: 22, fontWeight: 900 }}>{labels[visualIdx]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Табы */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: '#1A1D26',
            borderRadius: 12,
            padding: 4,
          }}
        >
          {(['all', 'near'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                height: 36,
                borderRadius: 9,
                background: tab === t ? '#F97316' : 'transparent',
                border: 'none',
                color: tab === t ? '#fff' : '#8B8FA8',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
            >
              {t === 'all' ? 'Все заводы' : 'Рядом со мной'}
            </button>
          ))}
        </div>

        {/* Список заводов */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {displayList.map(factory => {
            const barPct = xpBar(factory.xp, MAX_XP);
            return (
              <div
                key={factory.rank}
                style={{
                  background: factory.isMe
                    ? 'linear-gradient(135deg, rgba(249,115,22,0.1), rgba(249,115,22,0.04))'
                    : '#1A1D26',
                  border: factory.isMe
                    ? '2px solid rgba(249,115,22,0.5)'
                    : '1px solid #232638',
                  borderRadius: 14,
                  padding: '12px 14px',
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Ранг / медаль */}
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: factory.badge
                        ? (factory.badge === 'gold' ? 'rgba(251,191,36,0.15)'
                          : factory.badge === 'silver' ? 'rgba(156,163,175,0.15)'
                          : 'rgba(180,83,9,0.15)')
                        : (factory.isMe ? 'rgba(249,115,22,0.15)' : '#232638'),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {factory.badge
                      ? badgeIcon(factory.badge, 18)
                      : <span style={{ color: factory.isMe ? '#F97316' : '#4B4F63', fontSize: 13, fontWeight: 800 }}>#{factory.rank}</span>
                    }
                  </div>

                  {/* Название + уровень */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          color: factory.isMe ? '#F97316' : '#fff',
                          fontSize: 13,
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {factory.name}
                      </span>
                      {factory.isMe && (
                        <span
                          style={{
                            background: '#F97316',
                            color: '#fff',
                            borderRadius: 4,
                            padding: '1px 5px',
                            fontSize: 9,
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          ВЫ
                        </span>
                      )}
                    </div>
                    {/* XP бар */}
                    <div style={{ marginTop: 5 }}>
                      <div style={{ height: 3, background: '#232638', borderRadius: 2, overflow: 'hidden' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${barPct}%`,
                            background: factory.isMe ? '#F97316' : (
                              factory.badge === 'gold' ? '#FBBF24' :
                              factory.badge === 'silver' ? '#9CA3AF' :
                              factory.badge === 'bronze' ? '#B45309' :
                              '#3B82F6'
                            ),
                            borderRadius: 2,
                          }}
                        />
                      </div>
                      <div className="flex justify-between" style={{ marginTop: 2 }}>
                        <span style={{ color: '#4B4F63', fontSize: 9 }}>{factory.xp.toLocaleString()} XP</span>
                        <span style={{ color: '#4B4F63', fontSize: 9 }}>
                          {factory.machines} станков · ур.{factory.level}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Легенда (анонимность) */}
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
            Названия заводов анонимны для других участников. Только вы видите своё название.
          </p>
        </div>
      </div>

      <BottomNavBar activeScreen="gamification" onNavigate={onNavigate} />
    </div>
  );
};

export default FactoryRanking;
