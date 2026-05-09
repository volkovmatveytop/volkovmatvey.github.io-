// H-01 · Главный дашборд · P1
import React from 'react';
import { AlertCircle, Users, Activity, BookOpen, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const DAU_DATA = [
  { day: '1', dau: 298 }, { day: '3', dau: 312 }, { day: '5', dau: 290 },
  { day: '7', dau: 325 }, { day: '9', dau: 318 }, { day: '11', dau: 340 },
  { day: '13', dau: 305 }, { day: '15', dau: 328 }, { day: '17', dau: 342 },
  { day: '19', dau: 335 }, { day: '21', dau: 350 }, { day: '23', dau: 338 },
  { day: '25', dau: 360 }, { day: '27', dau: 342 }, { day: '30', dau: 365 },
];

const LEVEL_DATA = [
  { name: 'A', value: 52,  color: '#1D9E75' },
  { name: 'B', value: 143, color: '#378ADD' },
  { name: 'C', value: 198, color: '#EF9F27' },
  { name: 'D', value: 94,  color: '#E24B4A' },
];

const ALERTS = [
  { text: 'Громов: риск ухода высокий — снижение DAU 14 дней подряд',         color: '#E24B4A', bg: 'rgba(226,75,74,0.06)' },
  { text: '18 документов не подписано — срок истекает послезавтра',            color: '#EF9F27', bg: 'rgba(239,159,39,0.06)' },
  { text: 'Прогноз болезней: завтра +3 больничных (сезонный рост)',            color: '#378ADD', bg: 'rgba(55,138,221,0.06)' },
];

interface HRDashboardProps {
  onNavigate: (s: Screen) => void;
}

const HRDashboard = ({ onNavigate }: HRDashboardProps) => {
  const nav = (s: Screen) => onNavigate(s);

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="mb-8">
          <p style={{ fontSize: 13, color: '#4B4F63', marginBottom: 4 }}>Понедельник, 5 мая 2025</p>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Главный дашборд</h1>
        </div>

        {/* Метрики */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Всего рабочих',         value: '487',      sub: null,                color: '#378ADD', bg: 'rgba(55,138,221,0.1)',   icon: Users },
            { label: 'Активны сегодня (DAU)', value: '342',      sub: '70% от состава',   color: '#1D9E75', bg: 'rgba(29,158,117,0.1)',  icon: Activity },
            { label: 'Курсов завершено',       value: '89',       sub: 'в этом месяце',    color: '#F97316', bg: 'rgba(249,115,22,0.1)',  icon: BookOpen },
            { label: 'Опозданий сегодня',      value: '12',       sub: '↑3 вчера',         color: '#EF9F27', bg: 'rgba(239,159,39,0.1)',  icon: Clock },
          ].map((m, i) => (
            <div key={i} className="rounded-2xl p-5" style={{ background: m.bg, border: `1px solid ${m.color}25` }}>
              <div className="flex items-center justify-between mb-3">
                <p style={{ fontSize: 12, color: '#8B8FA8', fontWeight: 500 }}>{m.label}</p>
                <m.icon size={16} color={m.color} />
              </div>
              <p style={{ fontSize: 40, fontWeight: 900, color: m.color, lineHeight: 1 }}>{m.value}</p>
              {m.sub && <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 6 }}>{m.sub}</p>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* DAU-график */}
          <div className="col-span-2 rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 16 }}>DAU за 30 дней</h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={DAU_DATA} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  domain={[
                    (min: number) => Math.max(0, Math.floor(min * 0.95)),
                    (max: number) => Math.ceil(max * 1.05),
                  ]}
                  tick={{ fill: '#4B4F63', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{ background: '#13151C', border: '1px solid #232638', borderRadius: 8 }}
                  labelStyle={{ color: '#8B8FA8', fontSize: 12 }}
                  itemStyle={{ color: '#F97316', fontSize: 13 }}
                />
                <Line type="monotone" dataKey="dau" stroke="#F97316" strokeWidth={2} dot={{ r: 3, fill: '#F97316' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Пирог уровней */}
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 8 }}>Распределение уровней</h2>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={LEVEL_DATA} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={75}>
                  {LEVEL_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#13151C', border: '1px solid #232638', borderRadius: 8 }}
                  itemStyle={{ fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {LEVEL_DATA.map(l => (
                <div key={l.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: l.color }} />
                  <span style={{ fontSize: 12, color: '#8B8FA8' }}>
                    Уровень {l.name} — {l.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Алерты */}
          <div className="col-span-2 rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={16} color="#E24B4A" />
              <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>Требуют внимания</h2>
            </div>
            <div className="space-y-3">
              {ALERTS.map((a, i) => (
                <div key={i} className="flex items-start gap-3 rounded-xl p-4" style={{ background: a.bg, border: `1px solid ${a.color}30` }}>
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.color }} />
                  <p style={{ fontSize: 13, color: '#E2E4EC', lineHeight: 1.5 }}>{a.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Быстрые действия */}
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
              Быстрые действия
            </p>
            <div className="space-y-2">
              {[
                { label: 'Список сотрудников',    screen: 'hr-employees'             as Screen },
                { label: 'Аналитика',             screen: 'hr-analytics'             as Screen },
                { label: 'Автотабель',            screen: 'hr-timesheet'             as Screen },
                { label: 'Управление заявками',   screen: 'hr-requests'              as Screen },
                { label: 'Отчёт трудинспекции',   screen: 'hr-labour-report'         as Screen },
                { label: 'Рассылка новостей',     screen: 'hr-broadcast'             as Screen },
                { label: 'Управление обучением',  screen: 'hr-training'              as Screen },
              ].map((a, i) => (
                <button
                  key={i}
                  onClick={() => onNavigate(a.screen)}
                  className="w-full text-left px-4 py-3 rounded-xl"
                  style={{
                    background: 'rgba(249,115,22,0.06)',
                    border: '1px solid rgba(249,115,22,0.15)',
                    fontSize: 13, fontWeight: 600, color: '#F97316', cursor: 'pointer',
                  }}
                >
                  {a.label} →
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRDashboard;
