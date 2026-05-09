// HS-03 · Настройки уведомлений · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, Bell, MessageSquare } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

type Channel = 'email' | 'push' | 'sms';

interface NotifRow {
  id: string;
  label: string;
  desc: string;
}

const NOTIF_ROWS: NotifRow[] = [
  { id: 'late',       label: 'Опоздания',                    desc: 'При каждом опоздании от установленного порога'    },
  { id: 'risk',       label: 'Риск ухода',                   desc: 'Сотрудник попал в зону риска увольнения'          },
  { id: 'safety',     label: 'Непройденная ТБ',              desc: 'Истекает срок инструктажа по технике безопасности'},
  { id: 'sick',       label: 'Прогноз болезней',             desc: 'Превышение порога заболеваемости на следующий день'},
  { id: 'requests',   label: 'Заявки на одобрение',          desc: 'Новая заявка на отпуск, б/л или отгул'            },
  { id: 'practical',  label: 'Практические задания',         desc: 'Рабочий отправил задание на проверку мастеру'      },
  { id: 'courses',    label: 'Статистика обучения (сводка)',  desc: 'Еженедельный дайджест по прохождению курсов'       },
];

const CHANNELS: { key: Channel; label: string; icon: React.ElementType; disabled?: boolean }[] = [
  { key: 'email', label: 'Email',  icon: Mail         },
  { key: 'push',  label: 'Push',   icon: Bell         },
  { key: 'sms',   label: 'SMS',    icon: MessageSquare, disabled: true },
];

type ToggleState = Record<string, Record<Channel, boolean>>;

const buildDefault = (): ToggleState => {
  const state: ToggleState = {};
  NOTIF_ROWS.forEach(r => {
    state[r.id] = { email: true, push: true, sms: false };
  });
  state['courses'].email = true;
  state['courses'].push = false;
  return state;
};

interface HRSettingsNotificationsProps {
  onBack: () => void;
}

const HRSettingsNotifications = ({ onBack }: HRSettingsNotificationsProps) => {
  const [toggles, setToggles] = useState<ToggleState>(buildDefault);
  const [saved, setSaved]     = useState(false);
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const flip = (rowId: string, channel: Channel) => {
    setToggles(prev => ({
      ...prev,
      [rowId]: { ...prev[rowId], [channel]: !prev[rowId][channel] },
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Настройки уведомлений</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Выберите, по каким каналам получать уведомления</p>
            </div>
          </div>
          <button onClick={handleSave}
            className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 48, background: saved ? '#1D9E75' : '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer', transition: 'background 0.3s' }}>
            <CheckCircle2 size={17} />
            {saved ? 'Сохранено!' : 'Сохранить'}
          </button>
        </div>

        <div className="max-w-3xl">
          {/* SMS-предупреждение */}
          <div className="rounded-xl px-4 py-3 mb-5 flex items-center gap-3"
            style={{ background: 'rgba(139,143,168,0.06)', border: '1px solid #232638' }}>
            <MessageSquare size={14} color="#4B4F63" />
            <p style={{ fontSize: 12, color: '#4B4F63' }}>
              SMS-уведомления недоступны — подключите SMS-шлюз в разделе «Интеграции».
            </p>
          </div>

          {/* Таблица */}
          <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            {/* Шапка */}
            <div className="flex items-center px-5 py-3" style={{ background: '#13151C', borderBottom: '1px solid #232638' }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  Тип уведомления
                </span>
              </div>
              {CHANNELS.map(ch => {
                const Icon = ch.icon;
                return (
                  <div key={ch.key} style={{ width: 100, textAlign: 'center' }}>
                    <div className="flex items-center justify-center gap-1.5">
                      <Icon size={13} color={ch.disabled ? '#4B4F63' : '#8B8FA8'} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: ch.disabled ? '#4B4F63' : '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                        {ch.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Строки */}
            {NOTIF_ROWS.map((row, i) => (
              <div key={row.id} className="flex items-center px-5 py-4"
                style={{ borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: '#E2E4EC', marginBottom: 2 }}>{row.label}</p>
                  <p style={{ fontSize: 12, color: '#8B8FA8' }}>{row.desc}</p>
                </div>
                {CHANNELS.map(ch => {
                  const isOn = toggles[row.id][ch.key];
                  const isDisabled = ch.disabled;
                  return (
                    <div key={ch.key} style={{ width: 100, display: 'flex', justifyContent: 'center' }}>
                      <button
                        onClick={() => !isDisabled && flip(row.id, ch.key)}
                        disabled={isDisabled}
                        style={{
                          width: 44, height: 24, borderRadius: 12, border: 'none',
                          cursor: isDisabled ? 'not-allowed' : 'pointer',
                          background: isDisabled ? '#1A1D26' : isOn ? '#F97316' : '#232638',
                          position: 'relative',
                          opacity: isDisabled ? 0.4 : 1,
                          transition: 'background 0.2s',
                        }}>
                        <div style={{
                          width: 20, height: 20, borderRadius: '50%', background: '#FFFFFF',
                          position: 'absolute', top: 2,
                          left: isOn && !isDisabled ? 22 : 2,
                          transition: 'left 0.2s',
                        }} />
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Легенда */}
          <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 12 }}>
            * Push-уведомления доставляются через приложение РАБОТАЮ на телефоне HR-специалиста.
          </p>
        </div>
      </main>
    </div>
  );
};

export default HRSettingsNotifications;
