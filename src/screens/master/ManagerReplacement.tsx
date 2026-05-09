// M-02 · Управление заменой · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Bell, UserCheck } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const ABSENT = { name: 'Иванов Алексей В.', grade: 3, reason: 'Больничный', shop: 'Цех №4' };

const CANDIDATES = [
  { id: '1', name: 'Морозов Игорь В.',  grade: 3, level: 'B', available: true,  ai: true  },
  { id: '2', name: 'Белов Артём К.',    grade: 3, level: 'C', available: true,  ai: false },
  { id: '3', name: 'Сидоров Иван П.',   grade: 4, level: 'B', available: false, ai: false },
  { id: '4', name: 'Громов Денис С.',   grade: 3, level: 'C', available: true,  ai: false },
];

const LEVEL_COLOR: Record<string, string> = { A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A' };

type NotifState = Record<string, 'idle' | 'sent' | 'confirmed'>;

interface ManagerReplacementProps {
  onBack: () => void;
}

const ManagerReplacement = ({ onBack }: ManagerReplacementProps) => {
  const [notif, setNotif] = useState<NotifState>({});
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };

  const notify = (id: string) => {
    setNotif(prev => ({ ...prev, [id]: 'sent' }));
    setTimeout(() => setNotif(prev => ({ ...prev, [id]: 'confirmed' })), 2000);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Управление заменой</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Найдите замену отсутствующему рабочему</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Левая часть — информация об отсутствующем */}
          <div className="col-span-1">
            <div className="rounded-2xl p-5 mb-4" style={{ background: 'rgba(226,75,74,0.06)', border: '1px solid rgba(226,75,74,0.2)' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#E24B4A', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
                Отсутствует
              </p>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>{ABSENT.name}</p>
              <div className="flex gap-2 flex-wrap">
                <span style={{ fontSize: 11, color: '#F97316', background: 'rgba(249,115,22,0.1)', padding: '2px 8px', borderRadius: 20 }}>
                  {ABSENT.grade} разряд
                </span>
                <span style={{ fontSize: 11, color: '#E24B4A', background: 'rgba(226,75,74,0.1)', padding: '2px 8px', borderRadius: 20 }}>
                  {ABSENT.reason}
                </span>
              </div>
            </div>

            {confirmed && (
              <div className="rounded-2xl p-5" style={{ background: 'rgba(29,158,117,0.08)', border: '1px solid rgba(29,158,117,0.3)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <UserCheck size={16} color="#1D9E75" />
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#1D9E75' }}>Замена подтверждена</p>
                </div>
                <p style={{ fontSize: 13, color: '#8B8FA8' }}>
                  {CANDIDATES.find(c => c.id === confirmed)?.name} выйдет на смену
                </p>
              </div>
            )}
          </div>

          {/* Правая часть — кандидаты */}
          <div className="col-span-2">
            <p style={{ fontSize: 13, fontWeight: 600, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
              Кандидаты на замену
            </p>
            <div className="space-y-3">
              {CANDIDATES.map(c => {
                const lc = LEVEL_COLOR[c.level];
                const ns = notif[c.id] || 'idle';
                return (
                  <div key={c.id} className="rounded-2xl p-5 flex items-center gap-4"
                    style={{ background: '#1A1D26', border: `1px solid ${confirmed === c.id ? '#1D9E75' : '#232638'}` }}>
                    {/* Аватар */}
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${lc}18`, fontSize: 13, fontWeight: 700, color: lc }}>
                      {c.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
                    </div>

                    {/* Инфо */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#E2E4EC' }}>{c.name}</p>
                        {c.ai && (
                          <span style={{ fontSize: 10, fontWeight: 700, color: '#F97316', background: 'rgba(249,115,22,0.15)', padding: '2px 7px', borderRadius: 10 }}>
                            🤖 ИИ-рекомендация
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <span style={{ fontSize: 11, color: '#8B8FA8' }}>{c.grade} разряд</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: lc, background: `${lc}18`, padding: '1px 8px', borderRadius: 8 }}>{c.level}</span>
                        <span style={{ fontSize: 11, color: c.available ? '#1D9E75' : '#4B4F63' }}>
                          {c.available ? '✓ Доступен' : '— Выходной'}
                        </span>
                      </div>
                    </div>

                    {/* Кнопки */}
                    {!confirmed && c.available && (
                      <div className="flex items-center gap-2">
                        {ns === 'idle' && (
                          <button onClick={() => notify(c.id)}
                            className="flex items-center gap-1.5 px-4 rounded-xl"
                            style={{ height: 36, background: '#1A1D26', border: '1px solid #232638', fontSize: 13, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                            <Bell size={13} />
                            Уведомить
                          </button>
                        )}
                        {ns === 'sent' && (
                          <span style={{ fontSize: 12, color: '#EF9F27', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={13} />
                            Ожидание ответа...
                          </span>
                        )}
                        {ns === 'confirmed' && (
                          <button onClick={() => setConfirmed(c.id)}
                            className="flex items-center gap-1.5 px-4 rounded-xl"
                            style={{ height: 36, background: 'rgba(29,158,117,0.12)', border: '1px solid #1D9E75', fontSize: 13, fontWeight: 700, color: '#1D9E75', cursor: 'pointer' }}>
                            <CheckCircle2 size={13} />
                            Подтвердить замену
                          </button>
                        )}
                      </div>
                    )}
                    {confirmed === c.id && (
                      <CheckCircle2 size={20} color="#1D9E75" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerReplacement;
