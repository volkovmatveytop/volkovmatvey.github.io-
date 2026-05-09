// SYS-05 · Прогноз болезней/погоды (рабочий) · P3
import React from 'react';
import { ArrowLeft, Cloud, Wind, Droplets, Thermometer, AlertTriangle, Shield, Info } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface WeatherForecastProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const WEATHER = {
  date: 'Завтра, пятница 9 мая',
  temp: -3,
  tempFeels: -8,
  condition: 'Снег с дождём',
  conditionEmoji: '🌨',
  wind: 12,
  humidity: 88,
  warnings: ['Гололёд — осторожно на дороге', 'Видимость снижена'],
};

interface HealthRisk {
  label: string;
  level: 'low' | 'medium' | 'high';
  tip: string;
}

const HEALTH_RISKS: HealthRisk[] = [
  { label: 'Риск ОРВИ', level: 'high', tip: 'Оденьтесь теплее, используйте маску' },
  { label: 'Риск травм (гололёд)', level: 'medium', tip: 'Носите обувь с нескользкой подошвой' },
  { label: 'Общая усталость', level: 'low', tip: 'Выспитесь, смена начинается в 08:00' },
];

const RISK_CONFIG: Record<HealthRisk['level'], { label: string; color: string; bg: string; bar: number }> = {
  low:    { label: 'Низкий',   color: '#1D9E75', bg: 'rgba(29,158,117,0.1)',  bar: 25 },
  medium: { label: 'Средний',  color: '#EF9F27', bg: 'rgba(239,159,39,0.1)',  bar: 55 },
  high:   { label: 'Высокий',  color: '#E24B4A', bg: 'rgba(226,75,74,0.1)',   bar: 85 },
};

const TIPS = [
  { emoji: '🧥', text: 'Оденьтесь потеплее — температура ниже нормы' },
  { emoji: '🧤', text: 'Возьмите перчатки и шапку' },
  { emoji: '🥾', text: 'Обувь с нескользящей подошвой обязательна' },
  { emoji: '💊', text: 'При первых признаках простуды обратитесь в медпункт' },
];

const WeatherForecast = ({ onBack, onNavigate }: WeatherForecastProps) => {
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
        <div>
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Прогноз на смену</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>{WEATHER.date}</p>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Основная карточка погоды */}
        <div
          style={{
            background: 'linear-gradient(135deg, #144A7A, #0E2A4A)',
            border: '1px solid rgba(55,138,221,0.25)',
            borderRadius: 20,
            padding: '20px',
          }}
        >
          <div className="flex items-start justify-between" style={{ marginBottom: 16 }}>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 4 }}>
                ПОГОДА НА ЗАВТРА
              </div>
              <div style={{ color: '#fff', fontSize: 52, fontWeight: 900, lineHeight: 1 }}>
                {WEATHER.temp}°
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 4 }}>
                Ощущается как {WEATHER.tempFeels}°
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 52 }}>{WEATHER.conditionEmoji}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>
                {WEATHER.condition}
              </div>
            </div>
          </div>

          {/* Параметры */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { icon: <Wind size={14} />, label: 'Ветер', value: `${WEATHER.wind} м/с` },
              { icon: <Droplets size={14} />, label: 'Влажность', value: `${WEATHER.humidity}%` },
              { icon: <Thermometer size={14} />, label: 'Ощущения', value: `${WEATHER.tempFeels}°` },
            ].map(({ icon, label, value }) => (
              <div
                key={label}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 10,
                  padding: '8px 10px',
                  textAlign: 'center',
                }}
              >
                <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 3 }}>{icon}</div>
                <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{value}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Предупреждения */}
          {WEATHER.warnings.length > 0 && (
            <div style={{ marginTop: 12 }}>
              {WEATHER.warnings.map((w, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2"
                  style={{ marginTop: i > 0 ? 6 : 0 }}
                >
                  <AlertTriangle size={13} color="#EF9F27" />
                  <span style={{ color: '#EF9F27', fontSize: 12, fontWeight: 600 }}>{w}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Риски здоровья */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 18,
            padding: '16px',
          }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: 14 }}>
            <Shield size={16} color="#F97316" />
            <span style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>Здоровье и безопасность</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {HEALTH_RISKS.map(risk => {
              const cfg = RISK_CONFIG[risk.level];
              return (
                <div key={risk.label}>
                  <div className="flex items-center justify-between" style={{ marginBottom: 5 }}>
                    <span style={{ color: '#E2E4EC', fontSize: 13, fontWeight: 600 }}>{risk.label}</span>
                    <span
                      style={{
                        background: cfg.bg,
                        color: cfg.color,
                        borderRadius: 6,
                        padding: '2px 8px',
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                  <div style={{ height: 4, background: '#232638', borderRadius: 2, marginBottom: 5, overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${cfg.bar}%`,
                        background: cfg.color,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                  <div className="flex items-start gap-1">
                    <Info size={11} color="#4B4F63" style={{ marginTop: 1, flexShrink: 0 }} />
                    <span style={{ color: '#4B4F63', fontSize: 11, lineHeight: 1.4 }}>{risk.tip}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Советы */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 18,
            padding: '16px',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', marginBottom: 12 }}>
            СОВЕТЫ НА ЗАВТРА
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {TIPS.map((tip, i) => (
              <div key={i} className="flex items-start gap-3">
                <span style={{ fontSize: 20, flexShrink: 0 }}>{tip.emoji}</span>
                <span style={{ color: '#E2E4EC', fontSize: 13, lineHeight: 1.5 }}>{tip.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Источники */}
        <p style={{ color: '#4B4F63', fontSize: 11, textAlign: 'center', lineHeight: 1.5 }}>
          Данные: Росгидромет · Обновлено 2 часа назад · Медпункт предприятия
        </p>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default WeatherForecast;
