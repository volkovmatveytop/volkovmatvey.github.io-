// M-10 · Рассылка в бригаду · P1
import React, { useState } from 'react';
import { ArrowLeft, Send, Users, CheckCircle2 } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const WORKERS = [
  'Петров Виктор А.', 'Громов Денис С.', 'Сидоров Иван П.',
  'Белов Артём К.', 'Козлов Михаил Н.', 'Волков Сергей А.',
  'Морозов Игорь В.', 'Фёдоров Олег Д.',
];

const HISTORY = [
  { date: '04.05 · 10:14', title: 'Смена переносится на 15 минут',        audience: 'Вся бригада',    reach: 8 },
  { date: '03.05 · 08:02', title: 'Обязательный инструктаж сегодня в 9:00', audience: 'Вся бригада',  reach: 8 },
  { date: '01.05 · 17:30', title: 'Изменение маршрута в цехе (зона B-12)', audience: 'Петров, Громов', reach: 2 },
];

interface ManagerBroadcastProps {
  onBack: () => void;
}

const ManagerBroadcast = ({ onBack }: ManagerBroadcastProps) => {
  const [title, setTitle]     = useState('');
  const [body, setBody]       = useState('');
  const [audience, setAudience] = useState<'all' | 'selected'>('all');
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent]       = useState(false);
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };

  const toggle = (name: string) =>
    setSelected(prev => prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]);

  const handleSend = () => {
    if (!title.trim() || !body.trim()) return;
    setSent(true);
    setTimeout(() => { setSent(false); setTitle(''); setBody(''); }, 2500);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-broadcast" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Рассылка в бригаду</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Сообщение получат рабочие в приложении</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Форма */}
          <div className="col-span-2">
            {sent ? (
              <div className="rounded-2xl p-10 flex flex-col items-center justify-center text-center"
                style={{ background: 'rgba(29,158,117,0.06)', border: '1px solid rgba(29,158,117,0.25)', minHeight: 300 }}>
                <CheckCircle2 size={48} color="#1D9E75" style={{ marginBottom: 16 }} />
                <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1D9E75', marginBottom: 8 }}>Рассылка отправлена!</h2>
                <p style={{ fontSize: 14, color: '#8B8FA8' }}>
                  {audience === 'all' ? 'Все рабочие бригады' : `${selected.length} рабочих`} получат уведомление
                </p>
              </div>
            ) : (
              <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="space-y-4">
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Заголовок</p>
                    <input
                      value={title} onChange={e => setTitle(e.target.value)}
                      placeholder="Краткое описание сообщения..."
                      className="w-full rounded-xl px-4 outline-none"
                      style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }}
                    />
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Текст сообщения</p>
                    <textarea
                      value={body} onChange={e => setBody(e.target.value)}
                      placeholder="Подробности для бригады..."
                      className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                      style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF', minHeight: 120 }}
                    />
                  </div>

                  {/* Аудитория */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 8 }}>Аудитория</p>
                    <div className="flex gap-2 mb-3">
                      {(['all', 'selected'] as const).map((k) => (
                        <button key={k} onClick={() => setAudience(k)}
                          className="px-4 py-2 rounded-xl"
                          style={{ fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', color: audience === k ? '#FFFFFF' : '#8B8FA8', background: audience === k ? '#F97316' : '#232638' }}>
                          {k === 'all' ? 'Вся бригада' : 'Выбрать'}
                        </button>
                      ))}
                    </div>
                    {audience === 'selected' && (
                      <div className="flex flex-wrap gap-2">
                        {WORKERS.map(name => (
                          <button key={name} onClick={() => toggle(name)}
                            className="px-3 py-1.5 rounded-xl"
                            style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none', color: selected.includes(name) ? '#FFFFFF' : '#8B8FA8', background: selected.includes(name) ? '#F97316' : '#232638' }}>
                            {name.split(' ')[0]} {name.split(' ')[1]?.[0]}.
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handleSend}
                    disabled={!title.trim() || !body.trim()}
                    className="w-full flex items-center justify-center gap-2 rounded-xl"
                    style={{
                      height: 48, border: 'none', fontSize: 14, fontWeight: 700,
                      cursor: title && body ? 'pointer' : 'not-allowed',
                      color: title && body ? '#FFFFFF' : '#4B4F63',
                      background: title && body ? '#F97316' : '#232638',
                    }}>
                    <Send size={16} />
                    Опубликовать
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
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', marginBottom: 4 }}>{h.title}</p>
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

export default ManagerBroadcast;
