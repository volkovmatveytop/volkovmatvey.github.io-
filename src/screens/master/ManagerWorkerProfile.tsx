// M-08 · Профиль рабочего (вид мастера) · P1
import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, ClipboardList, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const WORKER = {
  name: 'Козлов Михаил Н.',
  grade: 5,
  level: 'A',
  personality: 'Лидер',
  experience: '15 лет',
  shop: 'Цех №4',
  topPercent: 15,
};

const SHIFTS = [
  { date: '05.05', hours: 12, status: 'ok'     },
  { date: '03.05', hours: 12, status: 'ok'     },
  { date: '01.05', hours: 11, status: 'late'   },
  { date: '29.04', hours: 12, status: 'ok'     },
  { date: '27.04', hours: 0,  status: 'absent' },
  { date: '25.04', hours: 12, status: 'ok'     },
];

const TASKS = [
  { title: 'Мониторинг давления в котле №4', status: 'active',  deadline: '12:30' },
  { title: 'Проверка систем вентиляции',      status: 'queued',  deadline: '15:30' },
  { title: 'Ежедневный отчёт мастера',        status: 'done',    deadline: '20:00' },
];

const STATUS_ICON: Record<string, React.ReactElement> = {
  ok:     <CheckCircle2 size={14} color="#1D9E75" />,
  late:   <AlertTriangle size={14} color="#EF9F27" />,
  absent: <XCircle size={14} color="#E24B4A" />,
};

const LEVEL_COLOR: Record<string, string> = { A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A' };
const TASK_STATUS: Record<string, { label: string; color: string; bg: string }> = {
  done:   { label: 'Выполнено', color: '#1D9E75', bg: 'rgba(29,158,117,0.12)' },
  active: { label: 'В работе',  color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  queued: { label: 'Новая',     color: '#8B8FA8', bg: 'rgba(139,143,168,0.1)' },
};

interface ManagerWorkerProfileProps {
  onBack: () => void;
}

const ManagerWorkerProfile = ({ onBack }: ManagerWorkerProfileProps) => {
  const [tab, setTab] = useState<'shifts'|'tasks'>('shifts');
  const lc = LEVEL_COLOR[WORKER.level];
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-team" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Профиль рабочего</h1>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Левая колонка */}
          <div className="col-span-1">
            <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              {/* Аватар */}
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: `${lc}18`, fontSize: 24, fontWeight: 700, color: lc }}>
                {WORKER.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
              </div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', textAlign: 'center', marginBottom: 4 }}>
                {WORKER.name}
              </h2>
              <p style={{ fontSize: 13, color: '#8B8FA8', textAlign: 'center', marginBottom: 16 }}>
                {WORKER.grade} разряд · {WORKER.personality} · {WORKER.experience}
              </p>

              {/* Уровень */}
              <div style={{ background: `${lc}18`, border: `1px solid ${lc}40`, borderRadius: 14, padding: '16px', textAlign: 'center', marginBottom: 12 }}>
                <p style={{ fontSize: 56, fontWeight: 900, color: lc, lineHeight: 1 }}>{WORKER.level}</p>
                <p style={{ fontSize: 12, color: lc, marginTop: 4 }}>Топ {WORKER.topPercent}% цеха</p>
              </div>

              <p style={{ fontSize: 11, color: '#4B4F63', textAlign: 'center', marginBottom: 16 }}>
                * Числовой балл скрыт от мастера
              </p>

              {/* Действия */}
              <div className="space-y-2">
                <button className="w-full rounded-xl flex items-center justify-center gap-2"
                  style={{ height: 44, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
                  <MessageSquare size={16} />
                  Написать сообщение
                </button>
                <button className="w-full rounded-xl flex items-center justify-center gap-2"
                  style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                  <ClipboardList size={16} />
                  Назначить задачу
                </button>
              </div>
            </div>
          </div>

          {/* Правая колонка */}
          <div className="col-span-2">
            {/* Вкладки */}
            <div className="flex gap-2 mb-5">
              {([['shifts', 'История смен'], ['tasks', 'Текущие задачи']] as const).map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)}
                  className="px-4 py-2 rounded-xl"
                  style={{ fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', color: tab === k ? '#FFFFFF' : '#8B8FA8', background: tab === k ? '#F97316' : '#1A1D26' }}>
                  {l}
                </button>
              ))}
            </div>

            {tab === 'shifts' && (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="grid px-5 py-3 border-b" style={{ gridTemplateColumns: '80px 1fr 80px 80px', borderColor: '#232638', background: '#13151C' }}>
                  {['Дата', 'Статус', 'Часов', ''].map(h => (
                    <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
                  ))}
                </div>
                {SHIFTS.map((s, i) => (
                  <div key={i} className="grid px-5 py-3 items-center"
                    style={{ gridTemplateColumns: '80px 1fr 80px 80px', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                    <span style={{ fontSize: 13, color: '#8B8FA8' }}>{s.date}</span>
                    <div className="flex items-center gap-2">
                      {STATUS_ICON[s.status]}
                      <span style={{ fontSize: 13, color: s.status === 'ok' ? '#1D9E75' : s.status === 'late' ? '#EF9F27' : '#E24B4A' }}>
                        {s.status === 'ok' ? 'Вовремя' : s.status === 'late' ? 'Опоздание' : 'Отсутствие'}
                      </span>
                    </div>
                    <span style={{ fontSize: 13, color: '#8B8FA8' }}>{s.hours > 0 ? `${s.hours}ч` : '—'}</span>
                    <span></span>
                  </div>
                ))}
              </div>
            )}

            {tab === 'tasks' && (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="grid px-5 py-3 border-b" style={{ gridTemplateColumns: '1fr 80px 100px', borderColor: '#232638', background: '#13151C' }}>
                  {['Задача', 'До', 'Статус'].map(h => (
                    <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
                  ))}
                </div>
                {TASKS.map((t, i) => {
                  const sm = TASK_STATUS[t.status];
                  return (
                    <div key={i} className="grid px-5 py-3 items-center"
                      style={{ gridTemplateColumns: '1fr 80px 100px', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                      <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>{t.title}</span>
                      <span style={{ fontSize: 12, color: '#8B8FA8' }}>{t.deadline}</span>
                      <span className="px-2 py-1 rounded-lg inline-block"
                        style={{ fontSize: 11, fontWeight: 600, color: sm.color, background: sm.bg }}>
                        {sm.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerWorkerProfile;
