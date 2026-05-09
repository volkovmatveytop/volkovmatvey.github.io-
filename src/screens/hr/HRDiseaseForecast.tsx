// H-06 · Прогноз болезней и погоды · P2
import React from 'react';
import { ArrowLeft, Cloud, CloudRain, Sun, AlertTriangle, CheckCircle2, Calendar, RefreshCw } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceArea } from 'recharts';

// TODO: заменить на API (Яндекс Погода + Роспотребнадзор)
const WEATHER = [
  { day: 'Сегодня',  temp: '+12°', icon: Cloud,     precip: 'Облачно',           warning: null },
  { day: 'Завтра',   temp: '+8°',  icon: CloudRain,  precip: 'Дождь',             warning: 'Мокрая дорога' },
  { day: 'Послезавтра', temp: '+5°', icon: CloudRain, precip: 'Дождь со снегом',  warning: 'Гололёд' },
];

const FORECAST_DATA = [
  { day:  '5 мая',  actual: 4,   forecast: null },
  { day:  '6 мая',  actual: 3,   forecast: null },
  { day:  '7 мая',  actual: 5,   forecast: null },
  { day:  '8 мая',  actual: 6,   forecast: null },
  { day:  '9 мая',  actual: 4,   forecast: null },
  { day: '10 мая',  actual: 7,   forecast: null },
  { day: '11 мая',  actual: null, forecast: 8  },
  { day: '12 мая',  actual: null, forecast: 9  },
  { day: '13 мая',  actual: null, forecast: 11 },
  { day: '14 мая',  actual: null, forecast: 12 },
  { day: '15 мая',  actual: null, forecast: 10 },
  { day: '16 мая',  actual: null, forecast: 8  },
  { day: '17 мая',  actual: null, forecast: 7  },
  { day: '18 мая',  actual: null, forecast: 9  },
];

const RECOMMENDATIONS = [
  { icon: AlertTriangle, color: '#E24B4A', bg: 'rgba(226,75,74,0.06)', border: 'rgba(226,75,74,0.2)',
    text: 'Усилить резерв замен на 3 человека (пик прогнозируется 13–14 мая)' },
  { icon: AlertTriangle, color: '#EF9F27', bg: 'rgba(239,159,39,0.06)', border: 'rgba(239,159,39,0.2)',
    text: 'Предупредить мастеров о возможном росте заболеваемости с 11 мая' },
  { icon: CheckCircle2, color: '#1D9E75', bg: 'rgba(29,158,117,0.06)', border: 'rgba(29,158,117,0.2)',
    text: 'Проверить наличие средств защиты от гололёда на входных путях' },
  { icon: CheckCircle2, color: '#378ADD', bg: 'rgba(55,138,221,0.06)', border: 'rgba(55,138,221,0.2)',
    text: 'Разослать напоминание о правилах гигиены через приложение' },
];

const RISK_CALENDAR = [
  { event: 'Майские праздники (9 мая)',  pct: '+42%', color: '#EF9F27' },
  { event: 'День России (12 июня)',      pct: '+38%', color: '#EF9F27' },
  { event: 'Новый год (31 дек – 8 янв)', pct: '+65%', color: '#E24B4A' },
  { event: 'Грипп. сезон (нояб–март)',   pct: '+55%', color: '#E24B4A' },
];

interface HRDiseaseForecastProps {
  onBack: () => void;
}

const HRDiseaseForecast = ({ onBack }: HRDiseaseForecastProps) => {
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Прогноз болезней и погоды</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>ИИ-прогнозирование на основе исторических данных</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <RefreshCw size={13} color="#4B4F63" />
            <span style={{ fontSize: 12, color: '#4B4F63' }}>Обновлено 18 мин назад</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Левая + центральная колонки */}
          <div className="col-span-2 space-y-6">
            {/* Погода */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
                Погода на 3 дня
              </p>
              <div className="grid grid-cols-3 gap-4">
                {WEATHER.map((w, i) => {
                  const Icon = w.icon;
                  return (
                    <div key={i} className="rounded-xl p-4"
                      style={{ background: '#0F1119', border: `1px solid ${w.warning ? 'rgba(239,159,39,0.3)' : '#232638'}` }}>
                      <div className="flex items-center justify-between mb-3">
                        <span style={{ fontSize: 12, color: '#8B8FA8', fontWeight: 500 }}>{w.day}</span>
                        <Icon size={20} color={w.warning ? '#EF9F27' : '#8B8FA8'} />
                      </div>
                      <p style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', lineHeight: 1, marginBottom: 4 }}>{w.temp}</p>
                      <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: w.warning ? 8 : 0 }}>{w.precip}</p>
                      {w.warning && (
                        <div className="flex items-center gap-1.5 mt-2">
                          <AlertTriangle size={11} color="#EF9F27" />
                          <span style={{ fontSize: 11, fontWeight: 600, color: '#EF9F27' }}>{w.warning}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* График заболеваемости */}
            <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <div className="flex items-center justify-between mb-4">
                <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>Прогноз заболеваемости — 14 дней</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div style={{ width: 24, height: 3, background: '#F97316', borderRadius: 99 }} />
                    <span style={{ fontSize: 11, color: '#8B8FA8' }}>Факт</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 24, height: 3, background: '#378ADD', borderRadius: 99, borderTop: '2px dashed #378ADD' }} />
                    <span style={{ fontSize: 11, color: '#8B8FA8' }}>Прогноз</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={FORECAST_DATA} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <XAxis dataKey="day" tick={{ fill: '#4B4F63', fontSize: 10 }} axisLine={false} tickLine={false}
                    interval={1} angle={-30} textAnchor="end" height={40} />
                  <YAxis tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#13151C', border: '1px solid #232638', borderRadius: 8 }}
                    labelStyle={{ color: '#8B8FA8', fontSize: 12 }}
                    formatter={(v: number, name: string) => [
                      `${v} чел.`,
                      name === 'actual' ? 'Факт' : 'Прогноз'
                    ]}
                  />
                  {/* Зона предупреждения */}
                  <ReferenceArea y1={8} y2={12} {...({ fill: 'rgba(239,159,39,0.07)' } as Record<string, unknown>)} />
                  {/* Зона опасности */}
                  <ReferenceArea y1={12} y2={20} {...({ fill: 'rgba(226,75,74,0.07)' } as Record<string, unknown>)} />
                  <ReferenceLine y={8}  stroke="#EF9F27" strokeDasharray="4 4" strokeWidth={1} />
                  <ReferenceLine y={12} stroke="#E24B4A" strokeDasharray="4 4" strokeWidth={1} />
                  <Line type="monotone" dataKey="actual"   stroke="#F97316" strokeWidth={2.5}
                    dot={{ fill: '#F97316', r: 4 }} connectNulls={false} />
                  <Line type="monotone" dataKey="forecast" stroke="#378ADD" strokeWidth={2}
                    strokeDasharray="6 3" dot={{ fill: '#378ADD', r: 3 }} connectNulls={false} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex gap-6 mt-2">
                <div className="flex items-center gap-2">
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(239,159,39,0.3)' }} />
                  <span style={{ fontSize: 11, color: '#EF9F27' }}>Зона внимания (8–12 чел.)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(226,75,74,0.3)' }} />
                  <span style={{ fontSize: 11, color: '#E24B4A' }}>Зона риска (12+ чел.)</span>
                </div>
              </div>
            </div>

            {/* Рекомендации */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
                Рекомендации
              </p>
              <div className="space-y-3">
                {RECOMMENDATIONS.map((r, i) => {
                  const Icon = r.icon;
                  return (
                    <div key={i} className="flex items-start gap-3 rounded-xl p-4"
                      style={{ background: r.bg, border: `1px solid ${r.border}` }}>
                      <Icon size={15} color={r.color} style={{ flexShrink: 0, marginTop: 1 }} />
                      <p style={{ fontSize: 13, color: '#E2E4EC', lineHeight: 1.5 }}>{r.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Правая колонка */}
          <div className="space-y-5">
            {/* Статус мониторинга */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
                Источники данных
              </p>
              <div className="space-y-3">
                {[
                  { name: 'Роспотребнадзор',  status: 'ok',    updated: '18 мин назад' },
                  { name: 'Яндекс Погода API', status: 'ok',   updated: '5 мин назад'  },
                  { name: 'СКУД (факт б/л)',   status: 'ok',    updated: 'Онлайн'       },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 px-3 rounded-xl"
                    style={{ background: '#0F1119' }}>
                    <span style={{ fontSize: 13, color: '#E2E4EC' }}>{s.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full"
                        style={{ background: s.status === 'ok' ? '#1D9E75' : '#E24B4A', boxShadow: `0 0 4px ${s.status === 'ok' ? '#1D9E75' : '#E24B4A'}` }} />
                      <span style={{ fontSize: 11, color: '#4B4F63' }}>{s.updated}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Текущая неделя */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
                Текущая неделя
              </p>
              <div className="text-center mb-4">
                <p style={{ fontSize: 48, fontWeight: 900, color: '#EF9F27', lineHeight: 1 }}>7</p>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 4 }}>больничных на этой неделе</p>
              </div>
              <div style={{ height: 4, borderRadius: 99, background: '#232638', overflow: 'hidden', marginBottom: 8 }}>
                <div style={{ width: '58%', height: '100%', background: '#EF9F27', borderRadius: 99 }} />
              </div>
              <p style={{ fontSize: 12, color: '#4B4F63' }}>58% от порога внимания (12 чел.)</p>
            </div>

            {/* Календарь рисков */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <div className="flex items-center gap-2 mb-4">
                <Calendar size={14} color="#8B8FA8" />
                <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  Календарь рисков
                </p>
              </div>
              <div className="space-y-3">
                {RISK_CALENDAR.map((r, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span style={{ fontSize: 12, color: '#8B8FA8', flex: 1 }}>{r.event}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: r.color }}>{r.pct}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 10, color: '#4B4F63', marginTop: 12 }}>
                * Исторический рост больничных относительно нормы
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRDiseaseForecast;
