// M-03 · ИИ-прогноз смены · P2
import React from 'react';
import { ArrowLeft, Cloud, Snowflake, AlertTriangle, TrendingUp, Users, RefreshCw } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API (Яндекс Погода + исторические данные платформы)
const WEATHER = { temp: '–18°C', desc: 'Снег, гололёд', icon: Snowflake, warning: 'Рекомендуем выезжать на 20 мин раньше' };

const SICK_RISK = [
  { name: 'Громов Денис С.',  reason: 'Опоздания ×5 в этом месяце' },
  { name: 'Иванов Алексей В.', reason: 'Прогул в прошлый понедельник' },
];

const PATTERNS = [
  { label: 'Понедельники (исторически)',      delta: '+23%', color: '#EF9F27' },
  { label: 'Предпраздничная неделя (9 мая)',   delta: '+40%', color: '#E24B4A' },
  { label: 'Сильный мороз (< –15°C)',          delta: '+35%', color: '#E24B4A' },
];

interface ManagerForecastProps {
  onBack: () => void;
}

const ManagerForecast = ({ onBack }: ManagerForecastProps) => {
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };
  const Icon = WEATHER.icon;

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
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>ИИ-прогноз смены</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Погода + риски на завтра</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <RefreshCw size={13} color="#4B4F63" />
            <span style={{ fontSize: 12, color: '#4B4F63' }}>Обновлено 12 мин назад</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Погода */}
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid rgba(55,138,221,0.3)' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
              Погода на завтра
            </p>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(55,138,221,0.1)' }}>
                <Icon size={30} color="#378ADD" />
              </div>
              <div>
                <p style={{ fontSize: 42, fontWeight: 900, color: '#FFFFFF', lineHeight: 1 }}>{WEATHER.temp}</p>
                <p style={{ fontSize: 14, color: '#8B8FA8', marginTop: 2 }}>{WEATHER.desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-3 rounded-xl"
              style={{ background: 'rgba(239,159,39,0.08)', border: '1px solid rgba(239,159,39,0.3)' }}>
              <AlertTriangle size={14} color="#EF9F27" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: 13, fontWeight: 600, color: '#EF9F27' }}>{WEATHER.warning}</p>
            </div>
          </div>

          {/* Прогноз больничных */}
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid rgba(226,75,74,0.3)' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
              Прогноз больничных
            </p>
            <div className="flex items-end gap-3 mb-4">
              <p style={{ fontSize: 48, fontWeight: 900, color: '#E24B4A', lineHeight: 1 }}>2–3</p>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>человека</p>
                <p style={{ fontSize: 12, color: '#8B8FA8' }}>65% вероятность</p>
              </div>
            </div>
            <p style={{ fontSize: 12, color: '#4B4F63', marginBottom: 10 }}>В группе риска:</p>
            <div className="space-y-2">
              {SICK_RISK.map((r, i) => (
                <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-xl"
                  style={{ background: 'rgba(226,75,74,0.06)', border: '1px solid rgba(226,75,74,0.2)' }}>
                  <Users size={13} color="#E24B4A" style={{ flexShrink: 0, marginTop: 1 }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#E24B4A' }}>{r.name}</p>
                    <p style={{ fontSize: 11, color: '#8B8FA8' }}>{r.reason}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 px-3 py-2 rounded-xl"
              style={{ background: 'rgba(239,159,39,0.06)', border: '1px solid rgba(239,159,39,0.2)' }}>
              <p style={{ fontSize: 12, color: '#EF9F27', fontWeight: 600 }}>
                💡 Рекомендация: добавьте 2 резервных рабочих на завтра
              </p>
            </div>
          </div>

          {/* Исторические паттерны */}
          <div className="col-span-2 rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={15} color="#F97316" />
              <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Исторические паттерны роста больничных</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {PATTERNS.map((p, i) => (
                <div key={i} className="rounded-xl p-4"
                  style={{ background: '#0F1119', border: `1px solid ${p.color}25` }}>
                  <p style={{ fontSize: 28, fontWeight: 900, color: p.color, lineHeight: 1 }}>{p.delta}</p>
                  <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 4 }}>{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerForecast;
