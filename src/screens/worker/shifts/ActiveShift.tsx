// W-04 · Активная смена · P1
import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  startTime: '08:00',
  endTime: '20:00',
  shop: 'Цех №4',
  tasks: [
    { id: '1', title: 'Приёмка оборудования',       priority: 'high',   done: true  },
    { id: '2', title: 'Плановый обход сектора B-12', priority: 'low',    done: true  },
    { id: '3', title: 'Мониторинг давления в котле', priority: 'high',   done: false },
    { id: '4', title: 'Заполнение документации',     priority: 'medium', done: false },
    { id: '5', title: 'Проверка вентиляции',         priority: 'low',    done: false },
  ],
};

const PRIORITY_COLOR: Record<string, string> = {
  high: '#E24B4A', medium: '#EF9F27', low: '#1D9E75',
};

function useElapsed(): string {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    // Симулируем 3ч 42м прошедших с 08:00
    setElapsed(3 * 60 + 42);
    const t = setInterval(() => setElapsed(e => e + 1), 60000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(elapsed / 60);
  const m = elapsed % 60;
  return `${h}ч ${m.toString().padStart(2, '0')}м`;
}

interface ActiveShiftProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const ActiveShift = ({ onBack, onNavigate }: ActiveShiftProps) => {
  const [tasks, setTasks] = useState(MOCK.tasks);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const elapsed = useElapsed();

  const done = tasks.filter(t => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);

  const toggle = (id: string) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1 }}>Активная смена</p>
          <div className="flex items-center gap-2 mt-0.5">
            <MapPin size={13} color="#8B8FA8" />
            <span style={{ fontSize: 13, color: '#8B8FA8' }}>{MOCK.shop}</span>
          </div>
        </div>
      </div>

      {/* Таймер */}
      <div className="px-5 mb-6">
        <div className="rounded-2xl p-6 text-center" style={{ background: '#13151C', border: '1px solid #232638' }}>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Идёт смена · {MOCK.startTime} — {MOCK.endTime}
          </p>
          <p style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1, letterSpacing: -2 }}>
            {elapsed}
          </p>
          <p style={{ fontSize: 13, color: '#F97316', marginTop: 6, fontWeight: 600 }}>прошло</p>
        </div>
      </div>

      {/* Прогресс задач */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-2">
          <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>Задачи смены</p>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>{done}/{tasks.length}</span>
        </div>
        <div style={{ height: 6, borderRadius: 99, background: '#232638', overflow: 'hidden', marginBottom: 4 }}>
          <div style={{ width: `${pct}%`, height: '100%', background: '#F97316', borderRadius: 99, transition: 'width 0.4s' }} />
        </div>
        <p style={{ fontSize: 11, color: '#4B4F63' }}>{pct}% выполнено</p>
      </div>

      {/* Список задач */}
      <div className="px-5 space-y-2 mb-5">
        {tasks.slice(0, 3).map(task => (
          <div key={task.id} className="flex items-center gap-3 rounded-2xl p-4"
            style={{ background: '#1A1D26', border: `1px solid ${task.done ? '#1D9E7530' : '#232638'}` }}>
            <button onClick={() => toggle(task.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', flexShrink: 0 }}>
              {task.done
                ? <CheckCircle2 size={22} color="#1D9E75" />
                : <Circle size={22} color="#4B4F63" />
              }
            </button>
            <div className="flex-1">
              <p style={{ fontSize: 14, color: task.done ? '#4B4F63' : '#FFFFFF', fontWeight: task.done ? 400 : 600, textDecoration: task.done ? 'line-through' : 'none' }}>
                {task.title}
              </p>
            </div>
            <div className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: PRIORITY_COLOR[task.priority] }} />
          </div>
        ))}
        <button onClick={() => onNavigate('task-list')}
          className="w-full py-3 rounded-2xl flex items-center justify-center"
          style={{ background: 'none', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
          Все задачи →
        </button>
      </div>

      {/* Завершить смену */}
      <div className="px-5">
        <button onClick={() => setConfirmEnd(true)}
          className="w-full rounded-2xl flex items-center justify-center gap-2"
          style={{ height: 56, background: 'none', border: '1px solid rgba(226,75,74,0.4)', fontSize: 15, fontWeight: 700, color: '#E24B4A', cursor: 'pointer' }}>
          Завершить смену
        </button>
      </div>

      {/* Модал подтверждения */}
      {confirmEnd && (
        <div className="fixed inset-0 z-50 flex items-end"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setConfirmEnd(false)}>
          <div className="w-full rounded-t-3xl p-6"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={22} color="#EF9F27" />
              <p style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>Завершить смену?</p>
            </div>
            <p style={{ fontSize: 14, color: '#8B8FA8', marginBottom: 20, lineHeight: 1.5 }}>
              Выполнено {done} из {tasks.length} задач. Незавершённые будут перенесены на следующую смену.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmEnd(false)} className="flex-1 rounded-2xl"
                style={{ height: 52, background: '#232638', border: 'none', fontSize: 15, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Отмена
              </button>
              <button onClick={() => onNavigate('dashboard')} className="flex-1 rounded-2xl"
                style={{ height: 52, background: '#E24B4A', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                Завершить
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default ActiveShift;
