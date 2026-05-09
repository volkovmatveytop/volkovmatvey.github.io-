// HM-02 · Рассылка новостей · P1
import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, Users, Calendar, CheckCircle2, Building2, X } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const HISTORY = [
  { date: '04.05 · 10:30', title: 'Изменение графика на майские праздники', audience: 'Весь завод',   reach: 487, planned: false },
  { date: '30.04 · 09:00', title: 'Поздравляем с Днём Труда!',               audience: 'Весь завод',   reach: 487, planned: false },
  { date: '28.04 · 14:15', title: 'Обязательный инструктаж 02.05 в 8:00',    audience: 'Цех №4',       reach: 63,  planned: false },
  { date: '25.04 · 11:00', title: 'Новые правила пропускного режима',         audience: 'Весь завод',   reach: 487, planned: false },
  { date: '10.05 · 08:00', title: 'Плановое техническое обслуживание',        audience: 'Цех №2, №3',  reach: 124, planned: true  },
];

type Audience = 'factory' | 'shop' | 'brigade' | 'custom';

const AUDIENCE_OPTIONS: { key: Audience; label: string; icon: React.ElementType }[] = [
  { key: 'factory', label: 'Весь завод',  icon: Building2 },
  { key: 'shop',    label: 'Цех',         icon: Building2 },
  { key: 'brigade', label: 'Бригада',     icon: Users     },
  { key: 'custom',  label: 'Выбрать лично', icon: Users   },
];

interface HRBroadcastProps {
  onBack: () => void;
}

const HRBroadcast = ({ onBack }: HRBroadcastProps) => {
  const [title, setTitle]       = useState('');
  const [body, setBody]         = useState('');
  const [audience, setAudience] = useState<Audience>('factory');
  const [scheduled, setScheduled] = useState(false);
  const [schedDate, setSchedDate] = useState('');
  const [schedTime, setSchedTime] = useState('');
  const [attachName, setAttachName] = useState<string | null>(null);
  const [sent, setSent]         = useState(false);
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const canSend = title.trim().length > 0 && body.trim().length > 0;

  const handleSend = () => {
    if (!canSend) return;
    setSent(true);
    setTimeout(() => { setSent(false); setTitle(''); setBody(''); setAttachName(null); }, 3000);
  };

  const handleAttach = () => setAttachName('фото_завод.jpg');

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
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Рассылка новостей</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Сообщение получат рабочие в приложении</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Форма */}
          <div className="col-span-2">
            {sent ? (
              <div className="rounded-2xl p-12 flex flex-col items-center justify-center text-center"
                style={{ background: 'rgba(29,158,117,0.06)', border: '1px solid rgba(29,158,117,0.25)', minHeight: 340 }}>
                <CheckCircle2 size={52} color="#1D9E75" style={{ marginBottom: 16 }} />
                <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1D9E75', marginBottom: 8 }}>
                  {scheduled ? 'Рассылка запланирована!' : 'Рассылка отправлена!'}
                </h2>
                <p style={{ fontSize: 14, color: '#8B8FA8' }}>
                  {scheduled
                    ? `Будет отправлена ${schedDate} в ${schedTime}`
                    : `Сотрудники получат уведомление в течение минуты`}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="space-y-5">
                  {/* Заголовок */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Заголовок *</p>
                    <input
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      placeholder="Краткий заголовок новости..."
                      className="w-full rounded-xl px-4 outline-none"
                      style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }}
                    />
                  </div>

                  {/* Текст */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Текст сообщения *</p>
                    <textarea
                      value={body}
                      onChange={e => setBody(e.target.value)}
                      placeholder="Подробности для сотрудников..."
                      className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                      style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF', minHeight: 130 }}
                    />
                  </div>

                  {/* Прикрепить фото */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Вложение (необязательно)</p>
                    {attachName ? (
                      <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
                        style={{ background: '#0F1119', border: '1px solid #232638' }}>
                        <Paperclip size={14} color="#F97316" />
                        <span style={{ fontSize: 13, color: '#E2E4EC', flex: 1 }}>{attachName}</span>
                        <button onClick={() => setAttachName(null)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                          <X size={14} color="#8B8FA8" />
                        </button>
                      </div>
                    ) : (
                      <button onClick={handleAttach}
                        className="flex items-center gap-2 px-4 rounded-xl"
                        style={{ height: 40, background: '#0F1119', border: '1px dashed #232638', fontSize: 13, color: '#8B8FA8', cursor: 'pointer', width: '100%', justifyContent: 'center' }}>
                        <Paperclip size={14} />
                        Прикрепить фото
                      </button>
                    )}
                  </div>

                  {/* Аудитория */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 8 }}>Аудитория</p>
                    <div className="grid grid-cols-4 gap-2">
                      {AUDIENCE_OPTIONS.map(({ key, label, icon: Icon }) => (
                        <button key={key} onClick={() => setAudience(key)}
                          className="flex flex-col items-center gap-1.5 py-3 rounded-xl"
                          style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: `1px solid ${audience === key ? '#F97316' : '#232638'}`,
                            color: audience === key ? '#F97316' : '#8B8FA8',
                            background: audience === key ? 'rgba(249,115,22,0.08)' : '#0F1119' }}>
                          <Icon size={16} />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Планирование */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <button
                        onClick={() => setScheduled(s => !s)}
                        style={{
                          width: 40, height: 22, borderRadius: 11, border: 'none', cursor: 'pointer',
                          background: scheduled ? '#F97316' : '#232638',
                          transition: 'background 0.2s',
                          position: 'relative',
                        }}>
                        <div style={{
                          width: 18, height: 18, borderRadius: '50%', background: '#FFFFFF',
                          position: 'absolute', top: 2,
                          left: scheduled ? 20 : 2,
                          transition: 'left 0.2s',
                        }} />
                      </button>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} color="#8B8FA8" />
                        <span style={{ fontSize: 13, color: '#8B8FA8' }}>Запланировать отправку</span>
                      </div>
                    </div>
                    {scheduled && (
                      <div className="flex gap-3">
                        <input type="date" value={schedDate} onChange={e => setSchedDate(e.target.value)}
                          className="flex-1 rounded-xl px-4 outline-none"
                          style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                        <input type="time" value={schedTime} onChange={e => setSchedTime(e.target.value)}
                          className="rounded-xl px-4 outline-none"
                          style={{ height: 44, width: 130, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                      </div>
                    )}
                  </div>

                  {/* Кнопка */}
                  <button onClick={handleSend} disabled={!canSend}
                    className="w-full flex items-center justify-center gap-2 rounded-xl"
                    style={{
                      height: 52, border: 'none', fontSize: 15, fontWeight: 700,
                      cursor: canSend ? 'pointer' : 'not-allowed',
                      color: canSend ? '#FFFFFF' : '#4B4F63',
                      background: canSend ? '#F97316' : '#232638',
                    }}>
                    <Send size={17} />
                    {scheduled ? 'Запланировать рассылку' : 'Опубликовать сейчас'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* История */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
              История рассылок
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              {HISTORY.map((h, i) => (
                <div key={i} className="px-4 py-4"
                  style={{ borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', lineHeight: 1.4 }}>{h.title}</p>
                    {h.planned && (
                      <span className="px-2 py-0.5 rounded-lg flex-shrink-0"
                        style={{ fontSize: 10, fontWeight: 600, color: '#378ADD', background: 'rgba(55,138,221,0.1)' }}>
                        Запланировано
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Users size={11} color="#4B4F63" />
                      <span style={{ fontSize: 11, color: '#4B4F63' }}>{h.audience} · {h.reach}</span>
                    </div>
                    <span style={{ fontSize: 11, color: '#4B4F63' }}>{h.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRBroadcast;
