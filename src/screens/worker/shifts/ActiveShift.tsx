// W-04 · Активная смена · P1
import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, MapPin, CheckCircle2, Circle, AlertTriangle, Loader } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';
import { getTodayShift, endShift, formatElapsed, type Shift, type ShiftTask } from '../../../api/shifts';
import { updateTaskStatus } from '../../../api/tasks';

// ── Маппинг приоритета ShiftTask ─────────────────────────

const PRIORITY_COLOR: Record<string, string> = {
  LOW:      '#1D9E75',
  MEDIUM:   '#EF9F27',
  HIGH:     '#E24B4A',
  CRITICAL: '#B91C1C',
};

function isTaskDone(status: ShiftTask['status']): boolean {
  return status === 'DONE';
}

// ── Компонент ─────────────────────────────────────────────

interface ActiveShiftProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const ActiveShift = ({ onBack, onNavigate }: ActiveShiftProps) => {
  const [shift, setShift]           = useState<Shift | null>(null);
  const [loading, setLoading]       = useState(true);
  const [ending, setEnding]         = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [elapsed, setElapsed]       = useState('');
  // Локальное состояние выполненности задач для оптимистичного UI
  const [taskDoneMap, setTaskDoneMap] = useState<Record<string, boolean>>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTodayShift();
      if (res.shift) {
        setShift(res.shift);
        // Инициализируем карту из API-данных
        const map: Record<string, boolean> = {};
        for (const t of (res.shift.tasks ?? [])) {
          map[t.id] = isTaskDone(t.status);
        }
        setTaskDoneMap(map);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  // Обновляем таймер каждую минуту
  useEffect(() => {
    if (!shift?.actualStart) return;
    const update = () => setElapsed(formatElapsed(shift.actualStart!));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [shift?.actualStart]);

  const toggleTask = async (taskId: string) => {
    const isDone = taskDoneMap[taskId] ?? false;
    // Оптимистичное обновление
    setTaskDoneMap(prev => ({ ...prev, [taskId]: !isDone }));
    try {
      await updateTaskStatus(taskId, isDone ? 'IN_PROGRESS' : 'DONE');
    } catch {
      // Откатываем при ошибке
      setTaskDoneMap(prev => ({ ...prev, [taskId]: isDone }));
    }
  };

  const handleEndShift = async () => {
    if (!shift) return;
    setEnding(true);
    try {
      await endShift(shift.id);
      onNavigate('dashboard');
    } catch {
      setEnding(false);
      setConfirmEnd(false);
    }
  };

  const tasks = shift?.tasks ?? [];
  const doneCount = tasks.filter(t => taskDoneMap[t.id] ?? isTaskDone(t.status)).length;
  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const startStr = shift?.actualStart
    ? new Date(shift.actualStart).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    : shift?.startTime
    ? new Date(shift.startTime).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    : '—';
  const endStr = shift?.endTime
    ? new Date(shift.endTime).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    : '—';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
        <div className="flex flex-col items-center gap-3">
          <Loader size={32} color="#F97316" className="animate-spin" />
          <p style={{ fontSize: 14, color: '#4B4F63' }}>Загрузка смены…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1 }}>
            Активная смена
          </p>
          {shift && (
            <div className="flex items-center gap-2 mt-0.5">
              <MapPin size={13} color="#8B8FA8" />
              <span style={{ fontSize: 13, color: '#8B8FA8' }}>
                {/* TODO: заменить на API — имя подразделения */}
                Цех
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Таймер */}
      <div className="px-5 mb-6">
        <div className="rounded-2xl p-6 text-center" style={{ background: '#13151C', border: '1px solid #232638' }}>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Идёт смена · {startStr} — {endStr}
          </p>
          <p style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1, letterSpacing: -2 }}>
            {elapsed || '—'}
          </p>
          <p style={{ fontSize: 13, color: '#F97316', marginTop: 6, fontWeight: 600 }}>прошло</p>
        </div>
      </div>

      {/* Прогресс задач */}
      {tasks.length > 0 && (
        <div className="px-5 mb-4">
          <div className="flex items-center justify-between mb-2">
            <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>Задачи смены</p>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>{doneCount}/{tasks.length}</span>
          </div>
          <div style={{ height: 6, borderRadius: 99, background: '#232638', overflow: 'hidden', marginBottom: 4 }}>
            <div style={{ width: `${pct}%`, height: '100%', background: '#F97316', borderRadius: 99, transition: 'width 0.4s' }} />
          </div>
          <p style={{ fontSize: 11, color: '#4B4F63' }}>{pct}% выполнено</p>
        </div>
      )}

      {/* Список задач */}
      {tasks.length > 0 && (
        <div className="px-5 space-y-2 mb-5">
          {tasks.slice(0, 3).map(task => {
            const done = taskDoneMap[task.id] ?? isTaskDone(task.status);
            return (
              <div key={task.id} className="flex items-center gap-3 rounded-2xl p-4"
                style={{ background: '#1A1D26', border: `1px solid ${done ? '#1D9E7530' : '#232638'}` }}>
                <button
                  onClick={() => void toggleTask(task.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', flexShrink: 0 }}
                >
                  {done
                    ? <CheckCircle2 size={22} color="#1D9E75" />
                    : <Circle size={22} color="#4B4F63" />
                  }
                </button>
                <div className="flex-1">
                  <p style={{
                    fontSize: 14,
                    color: done ? '#4B4F63' : '#FFFFFF',
                    fontWeight: done ? 400 : 600,
                    textDecoration: done ? 'line-through' : 'none',
                  }}>
                    {task.title}
                  </p>
                </div>
                <div className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: PRIORITY_COLOR[task.priority] ?? '#8B8FA8' }} />
              </div>
            );
          })}
          <button onClick={() => onNavigate('task-list')}
            className="w-full py-3 rounded-2xl flex items-center justify-center"
            style={{ background: 'none', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
            Все задачи →
          </button>
        </div>
      )}

      {/* Нет задач */}
      {tasks.length === 0 && (
        <div className="px-5 mb-5">
          <div className="rounded-2xl py-8 text-center"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <p style={{ fontSize: 14, color: '#4B4F63' }}>Задач на эту смену нет</p>
          </div>
        </div>
      )}

      {/* Завершить смену */}
      <div className="px-5">
        <button
          onClick={() => setConfirmEnd(true)}
          className="w-full rounded-2xl flex items-center justify-center gap-2"
          style={{ height: 56, background: 'none', border: '1px solid rgba(226,75,74,0.4)', fontSize: 15, fontWeight: 700, color: '#E24B4A', cursor: 'pointer' }}>
          Завершить смену
        </button>
      </div>

      {/* Модал подтверждения */}
      {confirmEnd && (
        <div className="fixed inset-0 z-50 flex items-end"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => !ending && setConfirmEnd(false)}>
          <div className="w-full rounded-t-3xl p-6"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={22} color="#EF9F27" />
              <p style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>Завершить смену?</p>
            </div>
            <p style={{ fontSize: 14, color: '#8B8FA8', marginBottom: 20, lineHeight: 1.5 }}>
              Выполнено {doneCount} из {tasks.length} задач.
              {tasks.length - doneCount > 0
                ? ' Незавершённые будут перенесены на следующую смену.'
                : ''}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmEnd(false)}
                disabled={ending}
                className="flex-1 rounded-2xl"
                style={{ height: 52, background: '#232638', border: 'none', fontSize: 15, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Отмена
              </button>
              <button
                onClick={() => void handleEndShift()}
                disabled={ending}
                className="flex-1 rounded-2xl flex items-center justify-center gap-2"
                style={{ height: 52, background: '#E24B4A', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: ending ? 'default' : 'pointer' }}>
                {ending ? <Loader size={16} color="#FFFFFF" className="animate-spin" /> : 'Завершить'}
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
