// HS-01 · Настройки СКУД · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle, RefreshCw, Wifi } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

type ConnectionType = 'api' | 'webhook' | 'qr';

const CONNECTION_OPTIONS: { key: ConnectionType; label: string; desc: string }[] = [
  { key: 'api',     label: 'API',           desc: 'Прямое подключение к серверу СКУД по REST API. Рекомендуется для большинства систем.' },
  { key: 'webhook', label: 'Webhook',        desc: 'СКУД отправляет события при каждом проходе. Подходит для систем с push-уведомлениями.' },
  { key: 'qr',      label: 'QR-резервный',   desc: 'Рабочие сканируют QR-код в приложении. Используется как резерв при недоступности СКУД.' },
];

interface HRSettingsSCAUDProps {
  onBack: () => void;
}

const HRSettingsSCAUD = ({ onBack }: HRSettingsSCAUDProps) => {
  const [connType, setConnType]     = useState<ConnectionType>('api');
  const [lateMin, setLateMin]       = useState('5');
  const [earlyMin, setEarlyMin]     = useState('10');
  const [checking, setChecking]     = useState(false);
  const [connStatus, setConnStatus] = useState<'ok' | 'error' | null>('ok');
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const checkConnection = () => {
    setChecking(true);
    setConnStatus(null);
    setTimeout(() => { setChecking(false); setConnStatus('ok'); }, 1800);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Настройки СКУД</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Система контроля и управления доступом</p>
          </div>
        </div>

        <div className="max-w-2xl space-y-6">
          {/* Статус соединения */}
          <div className="rounded-2xl p-5"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
              Статус соединения
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {connStatus === 'ok' ? (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#1D9E75', boxShadow: '0 0 6px #1D9E75' }} />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#1D9E75' }}>Подключено</p>
                      <p style={{ fontSize: 12, color: '#8B8FA8' }}>Обновлено 2 мин назад · 487 карточек загружено</p>
                    </div>
                  </>
                ) : connStatus === 'error' ? (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#E24B4A' }} />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#E24B4A' }}>Ошибка подключения</p>
                      <p style={{ fontSize: 12, color: '#8B8FA8' }}>Проверьте параметры подключения</p>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#EF9F27' }} />
                    <p style={{ fontSize: 14, color: '#EF9F27' }}>Проверка...</p>
                  </div>
                )}
              </div>
              <button onClick={checkConnection} disabled={checking}
                className="flex items-center gap-2 px-4 rounded-xl"
                style={{ height: 40, background: '#232638', border: 'none', fontSize: 13, fontWeight: 600, color: '#E2E4EC', cursor: checking ? 'wait' : 'pointer' }}>
                <RefreshCw size={14} style={{ animation: checking ? 'spin 1s linear infinite' : 'none' }} />
                Проверить соединение
              </button>
            </div>
          </div>

          {/* Тип подключения */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
              Тип подключения
            </p>
            <div className="space-y-3">
              {CONNECTION_OPTIONS.map(opt => (
                <label key={opt.key}
                  className="flex items-start gap-4 rounded-xl p-4 cursor-pointer"
                  style={{ background: connType === opt.key ? 'rgba(249,115,22,0.06)' : '#0F1119',
                    border: `1px solid ${connType === opt.key ? 'rgba(249,115,22,0.3)' : '#232638'}`,
                    transition: 'all 0.15s' }}>
                  <div className="flex-shrink-0 mt-0.5">
                    <div style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${connType === opt.key ? '#F97316' : '#4B4F63'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {connType === opt.key && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F97316' }} />}
                    </div>
                  </div>
                  <div className="flex-1" onClick={() => setConnType(opt.key)}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: connType === opt.key ? '#FFFFFF' : '#E2E4EC', marginBottom: 2 }}>
                      {opt.label}
                    </p>
                    <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.5 }}>{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* API-параметры */}
          {connType === 'api' && (
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
                Параметры API
              </p>
              <div className="space-y-4">
                <div>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>URL сервера СКУД</p>
                  <input defaultValue="https://scud.factory.local:8080/api/v2"
                    className="w-full rounded-xl px-4 outline-none"
                    style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
                </div>
                <div>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>API-ключ</p>
                  <input defaultValue="sk-•••••••••••••••••••••••••••••••••••••" type="password"
                    className="w-full rounded-xl px-4 outline-none"
                    style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
                </div>
              </div>
            </div>
          )}

          {/* Пороги */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
              Пороги нарушений
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Опоздание (мин)</p>
                <input type="number" value={lateMin} onChange={e => setLateMin(e.target.value)}
                  className="w-full rounded-xl px-4 outline-none"
                  style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#FFFFFF' }} />
                <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 4 }}>Фиксировать как опоздание, если &gt; {lateMin} мин после начала смены</p>
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Ранний уход (мин)</p>
                <input type="number" value={earlyMin} onChange={e => setEarlyMin(e.target.value)}
                  className="w-full rounded-xl px-4 outline-none"
                  style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#FFFFFF' }} />
                <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 4 }}>Фиксировать ранний уход, если &lt; {earlyMin} мин до конца смены</p>
              </div>
            </div>
          </div>

          {/* Кнопка сохранить */}
          <button className="w-full flex items-center justify-center gap-2 rounded-xl"
            style={{ height: 52, background: '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
            <CheckCircle2 size={18} />
            Сохранить настройки
          </button>
        </div>
      </main>
    </div>
  );
};

export default HRSettingsSCAUD;
