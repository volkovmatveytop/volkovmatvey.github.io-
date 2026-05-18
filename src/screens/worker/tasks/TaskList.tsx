// T-01 · Список задач · P1
import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ChevronRight, Clock, Loader, RefreshCw } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';
import { getTasks, TASK_STATUS_LABEL, TASK_PRIORITY_COLOR, type Task, type TaskStatus } from '../../../api/tasks';
import { useApp } from '../../../contexts/AppContext';

type Filter = 'all' | 'queued' | 'active' | 'done';

// Маппинг между фильтром и API-статусами
const FILTER_TO_STATUSES: Record<Filter, TaskStatus[]> = {
  all:    [],
  queued: ['QUEUED'],
  active: ['IN_PROGRESS'],
  done:   ['DONE'],
};

interface TaskListProps {
  onNavigate: (s: Screen) => void;
}

const TaskList = ({ onNavigate }: TaskListProps) => {
  const { setTaskId } = useApp();
  const [filter, setFilter]   = useState<Filter>('all');
  const [tasks, setTasks]     = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getTasks();
      setTasks(res.tasks);
    } catch {
      setError('Не удалось загрузить задачи. Проверьте соединение.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filters: { key: Filter; label: string }[] = [
    { key: 'all',    label: 'Все' },
    { key: 'queued', label: 'Новые' },
    { key: 'active', label: 'В работе' },
    { key: 'done',   label: 'Выполнены' },
  ];

  const visible = filter === 'all'
    ? tasks
    : tasks.filter(t => (FILTER_TO_STATUSES[filter] as string[]).includes(t.status));

  const done  = tasks.filter(t => t.status === 'DONE').length;
  const total = tasks.length;
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0;

  // Форматируем дедлайн как время
  const formatDeadline = (deadline: string | null): string => {
    if (!deadline) return '';
    return new Date(deadline).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const getStatusColor = (status: TaskStatus): { text: string; bg: string } => {
    switch (status) {
      case 'DONE':        return { text: '#1D9E75', bg: 'rgba(29,158,117,0.12)' };
      case 'IN_PROGRESS': return { text: '#F97316', bg: 'rgba(249,115,22,0.12)' };
      case 'OVERDUE':     return { text: '#E24B4A', bg: 'rgba(226,75,74,0.12)' };
      default:            return { text: '#8B8FA8', bg: 'rgba(139,143,168,0.1)' };
    }
  };

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button
          onClick={() => onNavigate('dashboard')}
          className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
        <div className="flex-1">
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>
            Задачи на сегодня
          </h1>
          <p style={{ fontSize: 13, color: '#8B8FA8' }}>
            {loading ? 'Загрузка…' : `${done} из ${total} выполнено`}
          </p>
        </div>
        <button
          onClick={() => void load()}
          className="w-10 h-10 flex items-center justify-center rounded-xl"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <RefreshCw size={16} color={loading ? '#F97316' : '#8B8FA8'}
            style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
        </button>
      </div>

      {/* Прогресс */}
      <div className="px-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span style={{ fontSize: 12, color: '#8B8FA8' }}>Прогресс дня</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#F97316' }}>{pct}%</span>
        </div>
        <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
          <div style={{ height: '100%', width: `${pct}%`, background: '#F97316', borderRadius: 99, transition: 'width 0.6s ease' }} />
        </div>
      </div>

      {/* Фильтры */}
      <div className="px-5 mb-5">
        <div
          className="flex gap-2 p-1 rounded-2xl"
          style={{ background: '#1A1D26' }}
        >
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="flex-1 py-2 rounded-xl transition-all"
              style={{
                fontSize: 13, fontWeight: 600,
                color:      filter === f.key ? '#FFFFFF' : '#8B8FA8',
                background: filter === f.key ? '#F97316' : 'transparent',
                border: 'none', cursor: 'pointer',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Состояния загрузки / ошибки */}
      {loading && (
        <div className="flex flex-col items-center py-16 gap-3">
          <Loader size={32} color="#F97316" className="animate-spin" />
          <p style={{ fontSize: 14, color: '#4B4F63' }}>Загружаем задачи…</p>
        </div>
      )}

      {!loading && error && (
        <div className="px-5">
          <div className="rounded-2xl p-5 text-center"
            style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}>
            <p style={{ fontSize: 14, color: '#E24B4A', marginBottom: 12 }}>{error}</p>
            <button onClick={() => void load()}
              className="px-5 py-2 rounded-xl"
              style={{ background: '#F97316', border: 'none', fontSize: 13, fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}>
              Повторить
            </button>
          </div>
        </div>
      )}

      {/* Список задач */}
      {!loading && !error && (
        <div className="px-5 space-y-3">
          {visible.length === 0 ? (
            <div className="py-16 text-center">
              <p style={{ fontSize: 15, color: '#4B4F63' }}>
                {filter === 'all' ? 'Нет задач на сегодня' : 'Нет задач в этой категории'}
              </p>
            </div>
          ) : (
            visible.map(task => {
              const sc = getStatusColor(task.status);
              const prColor = TASK_PRIORITY_COLOR[task.priority] ?? '#8B8FA8';
              const deadline = formatDeadline(task.deadline);
              return (
                <button
                  key={task.id}
                  onClick={() => { setTaskId(task.id); onNavigate('task-detail'); }}
                  className="w-full flex gap-0 rounded-2xl overflow-hidden text-left"
                  style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
                >
                  {/* Цветной бар приоритета */}
                  <div className="w-1 flex-shrink-0" style={{ background: prColor }} />

                  <div className="flex-1 px-4 py-4">
                    {/* Статус + время */}
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="px-2 py-0.5 rounded-md"
                        style={{
                          fontSize: 10, fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: 0.5,
                          color: sc.text, background: sc.bg,
                        }}
                      >
                        {TASK_STATUS_LABEL[task.status]}
                      </span>
                      {deadline && (
                        <div className="flex items-center gap-1">
                          <Clock size={11} color="#4B4F63" />
                          <span style={{ fontSize: 11, color: '#4B4F63' }}>{deadline}</span>
                        </div>
                      )}
                    </div>

                    {/* Название */}
                    <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 4, lineHeight: 1.3 }}>
                      {task.title}
                    </p>

                    {/* Описание */}
                    {task.description && (
                      <p
                        className="line-clamp-1"
                        style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}
                      >
                        {task.description}
                      </p>
                    )}

                    {/* Нижняя строка */}
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 12, color: '#4B4F63' }}>{task.location ?? ''}</span>
                      <ChevronRight size={16} color="#4B4F63" />
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      <BottomNavBar activeScreen="task-list" onNavigate={onNavigate} />
    </div>
  );
};

export default TaskList;
