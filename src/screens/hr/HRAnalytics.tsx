// H-05 · Аналитика вовлечённости · P2 (реализована как P1-экран)
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend,
} from 'recharts';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const MONTHLY = [
  { month: 'Дек', dau: 280, courses: 55, tasks: 1240 },
  { month: 'Янв', dau: 295, courses: 48, tasks: 1180 },
  { month: 'Фев', dau: 310, courses: 62, tasks: 1310 },
  { month: 'Мар', dau: 325, courses: 74, tasks: 1425 },
  { month: 'Апр', dau: 318, courses: 81, tasks: 1380 },
  { month: 'Май', dau: 342, courses: 89, tasks: 1520 },
];

const FUNNEL = [
  { name: 'Зарегистрированы', value: 487, color: '#378ADD' },
  { name: 'Активны',          value: 342, color: '#1D9E75' },
  { name: 'Прошли курс',      value: 214, color: '#F97316' },
  { name: 'Выполнили задачи', value: 178, color: '#EF9F27' },
];

const LEVEL_HISTORY = [
  { month: 'Дек', A: 44, B: 138, C: 205, D: 100 },
  { month: 'Янв', A: 46, B: 140, C: 202, D: 99 },
  { month: 'Фев', A: 49, B: 141, C: 200, D: 97 },
  { month: 'Мар', A: 50, B: 142, C: 199, D: 96 },
  { month: 'Апр', A: 51, B: 143, C: 198, D: 95 },
  { month: 'Май', A: 52, B: 143, C: 198, D: 94 },
];

interface HRAnalyticsProps {
  onBack: () => void;
}

const HRAnalytics = ({ onBack }: HRAnalyticsProps) => {
  const [activeTab, setActiveTab] = useState<'trends'|'funnel'|'levels'>('trends');
  const nav = (s: Screen) => { if (s === 'dashboard') onBack(); };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-analytics" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Аналитика вовлечённости</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Тренды · Воронка · Уровни</p>
          </div>
        </div>

        {/* Ключевые цифры */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'DAU / MAU',       value: '70.2%', sub: '+2.1% к прошлому месяцу',  color: '#1D9E75' },
            { label: 'Ср. сессия',      value: '18 мин', sub: '+3 мин к прошлому месяцу', color: '#378ADD' },
            { label: 'Completion rate', value: '62.5%', sub: 'курсов завершено',           color: '#F97316' },
            { label: 'Task rate',       value: '82.3%', sub: 'задач выполнено вовремя',    color: '#EF9F27' },
          ].map((m, i) => (
            <div key={i} className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 12, color: '#4B4F63', fontWeight: 500, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.6 }}>{m.label}</p>
              <p style={{ fontSize: 32, fontWeight: 900, color: m.color, lineHeight: 1 }}>{m.value}</p>
              <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 6 }}>{m.sub}</p>
            </div>
          ))}
        </div>

        {/* Вкладки */}
        <div className="flex gap-2 mb-6">
          {([['trends', 'Тренды по месяцам'], ['funnel', 'Воронка DAU/MAU'], ['levels', 'Уровни A/B/C/D']] as [typeof activeTab, string][]).map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)}
              className="px-4 py-2 rounded-xl"
              style={{
                fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                color: activeTab === k ? '#FFFFFF' : '#8B8FA8',
                background: activeTab === k ? '#F97316' : '#1A1D26',
              }}>
              {l}
            </button>
          ))}
        </div>

        {/* Контент вкладок */}
        {activeTab === 'trends' && (
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 16 }}>
              DAU · Курсы · Задачи — динамика по месяцам
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={MONTHLY} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fill: '#4B4F63', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#13151C', border: '1px solid #232638', borderRadius: 8 }} labelStyle={{ color: '#8B8FA8', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#8B8FA8' }} />
                <Line yAxisId="left"  type="monotone" dataKey="dau"     name="DAU"      stroke="#F97316" strokeWidth={2} dot={{ r: 4, fill: '#F97316' }} />
                <Line yAxisId="left"  type="monotone" dataKey="courses" name="Курсы"    stroke="#1D9E75" strokeWidth={2} dot={{ r: 4, fill: '#1D9E75' }} />
                <Line yAxisId="right" type="monotone" dataKey="tasks"   name="Задачи"   stroke="#378ADD" strokeWidth={2} dot={{ r: 4, fill: '#378ADD' }} strokeDasharray="4 2" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'funnel' && (
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 24 }}>
              Воронка вовлечённости
            </h2>
            <div className="space-y-3">
              {FUNNEL.map((step, i) => {
                const pct = Math.round((step.value / FUNNEL[0].value) * 100);
                const conv = i > 0 ? Math.round((step.value / FUNNEL[i - 1].value) * 100) : 100;
                return (
                  <div key={i}>
                    {i > 0 && (
                      <div className="flex items-center gap-2 mb-2" style={{ paddingLeft: `${(i - 1) * 32 + 16}px` }}>
                        <span style={{ fontSize: 11, color: '#4B4F63' }}>▼ конверсия {conv}%</span>
                      </div>
                    )}
                    <div className="flex items-center gap-4">
                      <div style={{ width: `${pct}%`, minWidth: 80, maxWidth: '100%' }}>
                        <div
                          className="flex items-center justify-between px-4 rounded-xl"
                          style={{ background: step.color, height: 48, marginLeft: `${i * 24}px` }}
                        >
                          <span style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>{step.name}</span>
                          <span style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{step.value}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'levels' && (
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 16 }}>
              История уровней по месяцам
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={LEVEL_HISTORY} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fill: '#4B4F63', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#13151C', border: '1px solid #232638', borderRadius: 8 }} labelStyle={{ color: '#8B8FA8', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#8B8FA8' }} />
                <Bar dataKey="A" name="Уровень A" fill="#1D9E75" radius={[3, 3, 0, 0]} />
                <Bar dataKey="B" name="Уровень B" fill="#378ADD" radius={[3, 3, 0, 0]} />
                <Bar dataKey="C" name="Уровень C" fill="#EF9F27" radius={[3, 3, 0, 0]} />
                <Bar dataKey="D" name="Уровень D" fill="#E24B4A" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </main>
    </div>
  );
};

export default HRAnalytics;
