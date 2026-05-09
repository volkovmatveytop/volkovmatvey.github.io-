// H-07 · Прогноз выгорания · P2
import React, { useState } from 'react';
import { ArrowLeft, Calendar, ChevronDown, ChevronUp, TrendingDown, Clock, AlertTriangle, Activity } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
type RiskLevel = 'high' | 'medium';

interface BurnoutEmployee {
  id: string;
  name: string;
  initials: string;
  shop: string;
  risk: RiskLevel;
  riskScore: number; // 0-100
  reasons: { icon: React.ElementType; label: string; detail: string }[];
  trend: 'worsening' | 'stable';
}

const EMPLOYEES: BurnoutEmployee[] = [
  {
    id: '1', name: 'Громов Денис С.', initials: 'ГД', shop: 'Цех №4', risk: 'high', riskScore: 87, trend: 'worsening',
    reasons: [
      { icon: TrendingDown, label: 'Снижение DAU',    detail: '14 дней подряд не открывал приложение' },
      { icon: Clock,        label: 'Опоздания',        detail: '5 опозданий за последние 2 недели'      },
      { icon: Activity,     label: 'Задачи',           detail: 'Выполнение задач: 43% (норма 80%+)'     },
    ],
  },
  {
    id: '2', name: 'Иванов Алексей В.', initials: 'ИА', shop: 'Цех №3', risk: 'high', riskScore: 79, trend: 'worsening',
    reasons: [
      { icon: TrendingDown, label: 'Снижение DAU',    detail: '10 дней без активности' },
      { icon: AlertTriangle, label: 'Дисциплина',     detail: '2 прогула за месяц'     },
    ],
  },
  {
    id: '3', name: 'Орлов Павел Р.', initials: 'ОП', shop: 'Цех №3', risk: 'medium', riskScore: 61, trend: 'stable',
    reasons: [
      { icon: Activity,     label: 'Задачи',      detail: 'Снижение на 20% за 3 недели'   },
      { icon: Clock,        label: 'Опоздания',   detail: '3 опоздания за месяц'           },
    ],
  },
  {
    id: '4', name: 'Новиков Артём Р.', initials: 'НА', shop: 'Цех №4', risk: 'medium', riskScore: 58, trend: 'stable',
    reasons: [
      { icon: TrendingDown, label: 'Снижение DAU', detail: '7 дней снижения активности' },
    ],
  },
  {
    id: '5', name: 'Белов Артём К.', initials: 'БА', shop: 'Цех №2', risk: 'medium', riskScore: 54, trend: 'stable',
    reasons: [
      { icon: Activity,      label: 'Обучение',   detail: 'Курс просрочен на 5 дней'        },
      { icon: TrendingDown,  label: 'Вовлечённость', detail: 'Рейтинг снизился на 15 пунктов' },
    ],
  },
];

const RISK_CONFIG: Record<RiskLevel, { label: string; color: string; bg: string; border: string; emoji: string }> = {
  high:   { label: 'Высокий',  color: '#E24B4A', bg: 'rgba(226,75,74,0.08)',  border: 'rgba(226,75,74,0.25)',  emoji: '🔴' },
  medium: { label: 'Средний',  color: '#EF9F27', bg: 'rgba(239,159,39,0.08)', border: 'rgba(239,159,39,0.25)', emoji: '🟡' },
};

const INITIALS_COLORS = ['#1D9E75', '#378ADD', '#F97316', '#EF9F27', '#8B8FA8'];

interface HRBurnoutForecastProps {
  onBack: () => void;
}

const HRBurnoutForecast = ({ onBack }: HRBurnoutForecastProps) => {
  const [expanded, setExpanded]   = useState<Record<string, boolean>>({});
  const [sortBy, setSortBy]       = useState<'risk' | 'name'>('risk');
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const sorted = [...EMPLOYEES].sort((a, b) => {
    if (sortBy === 'risk') return b.riskScore - a.riskScore;
    return a.name.localeCompare(b.name);
  });

  const highCount   = EMPLOYEES.filter(e => e.risk === 'high').length;
  const mediumCount = EMPLOYEES.filter(e => e.risk === 'medium').length;

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Прогноз выгорания</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Сотрудники в зоне риска — на основе поведенческих паттернов</p>
          </div>
        </div>

        {/* Сводка */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="rounded-2xl p-5" style={{ background: 'rgba(226,75,74,0.06)', border: '1px solid rgba(226,75,74,0.2)' }}>
            <p style={{ fontSize: 36, fontWeight: 900, color: '#E24B4A', lineHeight: 1 }}>{highCount}</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 4 }}>🔴 Высокий риск</p>
          </div>
          <div className="rounded-2xl p-5" style={{ background: 'rgba(239,159,39,0.06)', border: '1px solid rgba(239,159,39,0.2)' }}>
            <p style={{ fontSize: 36, fontWeight: 900, color: '#EF9F27', lineHeight: 1 }}>{mediumCount}</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 4 }}>🟡 Средний риск</p>
          </div>
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <p style={{ fontSize: 36, fontWeight: 900, color: '#1D9E75', lineHeight: 1 }}>
              {EMPLOYEES.length}
            </p>
            <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 4 }}>Всего под наблюдением</p>
          </div>
        </div>

        {/* Сортировка */}
        <div className="flex items-center gap-3 mb-5">
          <span style={{ fontSize: 12, color: '#4B4F63' }}>Сортировка:</span>
          {([['risk', 'По уровню риска'], ['name', 'По имени']] as ['risk'|'name', string][]).map(([k, l]) => (
            <button key={k} onClick={() => setSortBy(k)}
              className="px-3 py-1.5 rounded-xl"
              style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                color: sortBy === k ? '#FFFFFF' : '#8B8FA8',
                background: sortBy === k ? '#F97316' : '#1A1D26' }}>
              {l}
            </button>
          ))}
        </div>

        {/* Список */}
        <div className="space-y-3">
          {sorted.map((emp, idx) => {
            const rc = RISK_CONFIG[emp.risk];
            const isExpanded = expanded[emp.id];
            const initColor = INITIALS_COLORS[idx % INITIALS_COLORS.length];

            return (
              <div key={emp.id} className="rounded-2xl overflow-hidden"
                style={{ background: '#1A1D26', border: `1px solid ${isExpanded ? rc.border : '#232638'}` }}>
                {/* Шапка карточки */}
                <div className="flex items-center gap-4 px-5 py-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${initColor}18`, fontSize: 13, fontWeight: 700, color: initColor }}>
                    {emp.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{emp.name}</p>
                      <span style={{ fontSize: 11, fontWeight: 600 }}>{rc.emoji}</span>
                      <span className="px-2 py-0.5 rounded-lg"
                        style={{ fontSize: 11, fontWeight: 600, color: rc.color, background: rc.bg }}>
                        {rc.label} риск
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: '#8B8FA8' }}>{emp.shop}</p>
                  </div>
                  {/* Шкала риска */}
                  <div style={{ width: 100 }}>
                    <div className="flex justify-between mb-1">
                      <span style={{ fontSize: 11, color: '#8B8FA8' }}>Риск</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: rc.color }}>{emp.riskScore}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 99, background: '#232638' }}>
                      <div style={{ width: `${emp.riskScore}%`, height: '100%', borderRadius: 99, background: rc.color }} />
                    </div>
                  </div>
                  {/* Кнопка разговора */}
                  <button className="flex items-center gap-2 px-3 py-2 rounded-xl"
                    style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer', flexShrink: 0 }}>
                    <Calendar size={13} />
                    Разговор
                  </button>
                  {/* Раскрыть */}
                  <button
                    onClick={() => setExpanded(prev => ({ ...prev, [emp.id]: !prev[emp.id] }))}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
                    {isExpanded ? <ChevronUp size={18} color="#8B8FA8" /> : <ChevronDown size={18} color="#8B8FA8" />}
                  </button>
                </div>

                {/* Раскрытая секция: причины */}
                {isExpanded && (
                  <div className="px-5 pb-4" style={{ borderTop: '1px solid #232638' }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 12, marginBottom: 10 }}>
                      Причины риска
                    </p>
                    <div className="space-y-2">
                      {emp.reasons.map((r, i) => {
                        const Icon = r.icon;
                        return (
                          <div key={i} className="flex items-start gap-3 rounded-xl px-4 py-3"
                            style={{ background: rc.bg, border: `1px solid ${rc.border}` }}>
                            <Icon size={14} color={rc.color} style={{ marginTop: 1, flexShrink: 0 }} />
                            <div>
                              <span style={{ fontSize: 13, fontWeight: 600, color: rc.color }}>{r.label}: </span>
                              <span style={{ fontSize: 13, color: '#8B8FA8' }}>{r.detail}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default HRBurnoutForecast;
