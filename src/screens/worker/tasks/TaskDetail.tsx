// T-02 · Детальная карточка задачи · P1
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, MapPin, Clock, AlertCircle, CheckCircle2, Loader } from 'lucide-react';
import {
  getTask,
  updateTaskStatus,
  addTaskComment,
  TASK_PRIORITY_LABEL,
  TASK_PRIORITY_COLOR,
  TASK_STATUS_LABEL,
  type Task,
  type TaskStatus,
} from '../../../api/tasks';
import { useApp } from '../../../contexts/AppContext';

const STATUS_COLOR: Record<TaskStatus, { text: string; bg: string }> = {
  QUEUED:      { text: '#8B8FA8', bg: 'rgba(139,143,168,0.1)'  },
  IN_PROGRESS: { text: '#F97316', bg: 'rgba(249,115,22,0.15)'  },
  DONE:        { text: '#1D9E75', bg: 'rgba(29,158,117,0.15)'  },
  OVERDUE:     { text: '#E24B4A', bg: 'rgba(226,75,74,0.15)'   },
  CANCELLED:   { text: '#8B8FA8', bg: 'rgba(139,143,168,0.1)'  },
};

function formatDeadline(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

interface TaskDetailProps {
  onBack: () => void;
}

const TaskDetail = ({ onBack }: TaskDetailProps) => {
  const { taskId } = useApp();

  const [task, setTask]         = useState<Task | null>(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);
  const [comment, setComment]   = useState('');
  const [saving, setSaving]     = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getTask(id);
      setTask(res.task);
      setComment(res.task.workerComment ?? '');
    } catch {
      setError('Не удалось загрузить задачу');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (taskId) {
      void load(taskId);
    } else {
      setLoading(false);
      setError('Задача не выбрана');
    }
  }, [load, taskId]);

  // Автосохранение комментария через 1 с после последнего нажатия
  const handleCommentChange = (value: string) => {
    setComment(value);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    if (!task) return;
    saveTimer.current = setTimeout(() => {
      void (async () => {
        setSaving(true);
        try {
          await addTaskComment(task.id, value);
        } finally {
          setSaving(false);
        }
      })();
    }, 1000);
  };

  const handleStatusChange = async (newStatus: 'IN_PROGRESS' | 'DONE') => {
    if (!task) return;
    // Оптимистичное обновление
    setTask(prev => prev ? { ...prev, status: newStatus } : prev);
    try {
      const res = await updateTaskStatus(task.id, newStatus);
      setTask(res.task);
    } catch {
      // Откатываем при ошибке
      setTask(prev => prev ? { ...prev, status: task.status } : prev);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
      >
        <div className="flex flex-col items-center gap-3">
          <Loader size={32} color="#F97316" className="animate-spin" />
          <p style={{ fontSize: 14, color: '#4B4F63' }}>Загрузка задачи…</p>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
      >
        <div className="flex items-center gap-3 px-5 pt-14 pb-5">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <p style={{ fontSize: 13, color: '#8B8FA8' }}>Задача</p>
        </div>
        <div className="flex-1 flex items-center justify-center px-5">
          <div className="rounded-2xl p-6 text-center w-full"
            style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}>
            <p style={{ fontSize: 14, color: '#E24B4A', marginBottom: 12 }}>{error ?? 'Задача не найдена'}</p>
            {taskId && (
              <button onClick={() => void load(taskId)}
                className="px-5 py-2 rounded-xl"
                style={{ background: '#F97316', border: 'none', fontSize: 13, fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}>
                Повторить
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const sc = STATUS_COLOR[task.status];
  const prColor = TASK_PRIORITY_COLOR[task.priority] ?? '#8B8FA8';
  const deadline = formatDeadline(task.deadline);
  const isDone = task.status === 'DONE' || task.status === 'CANCELLED';

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
        <p style={{ fontSize: 13, color: '#8B8FA8' }}>Задача</p>
        {saving && <Loader size={14} color="#8B8FA8" className="animate-spin ml-auto" />}
      </div>

      <div className="px-5 space-y-4">
        {/* Статус-таблетка */}
        <div className="flex items-center gap-2">
          <span
            className="px-3 py-1 rounded-full"
            style={{
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              color: sc.text,
              background: sc.bg,
            }}
          >
            {TASK_STATUS_LABEL[task.status]}
          </span>
        </div>

        {/* Название */}
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3 }}>
          {task.title}
        </h1>

        {/* Описание */}
        {task.description && (
          <p style={{ fontSize: 15, color: '#E2E4EC', lineHeight: 1.6 }}>
            {task.description}
          </p>
        )}

        {/* Пилюли: приоритет + дедлайн + локация */}
        <div className="flex gap-2 flex-wrap">
          <span
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: prColor,
              background: `${prColor}18`,
              border: `1px solid ${prColor}30`,
            }}
          >
            <AlertCircle size={13} />
            {TASK_PRIORITY_LABEL[task.priority]} приоритет
          </span>
          {deadline && (
            <span
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                fontSize: 12, fontWeight: 600, color: '#8B8FA8',
                background: '#1A1D26', border: '1px solid #232638',
              }}
            >
              <Clock size={13} />
              До {deadline}
            </span>
          )}
          {task.location && (
            <span
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                fontSize: 12, fontWeight: 600, color: '#8B8FA8',
                background: '#1A1D26', border: '1px solid #232638',
              }}
            >
              <MapPin size={13} />
              {task.location}
            </span>
          )}
        </div>

        {/* Комментарий мастера */}
        {task.masterComment && (
          <div
            className="rounded-2xl p-4"
            style={{ background: '#13151C', border: '1px solid #232638' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#378ADD22', border: '1px solid #378ADD30' }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: '#378ADD' }}>М</span>
              </div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#378ADD' }}>
                Комментарий мастера
              </p>
            </div>
            <p style={{ fontSize: 14, color: '#E2E4EC', lineHeight: 1.5 }}>
              {task.masterComment}
            </p>
          </div>
        )}

        {/* Textarea комментария */}
        <div>
          <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}>Ваш комментарий</p>
          <textarea
            value={comment}
            onChange={e => handleCommentChange(e.target.value)}
            placeholder="Опишите что сделано или возникшие проблемы..."
            rows={3}
            className="w-full rounded-2xl px-4 py-3 outline-none resize-none"
            style={{
              background: '#0F1119',
              border: '1px solid #232638',
              fontSize: 15,
              color: '#FFFFFF',
              fontFamily: 'Inter, sans-serif',
            }}
            onFocus={e => (e.target.style.border = '1px solid #F97316')}
            onBlur={e => (e.target.style.border = '1px solid #232638')}
          />
        </div>

        {/* Кнопки действий */}
        <div className="flex gap-3 pt-2">
          {!isDone && (
            <button
              onClick={() => void handleStatusChange('IN_PROGRESS')}
              disabled={task.status === 'IN_PROGRESS'}
              className="flex-1 rounded-2xl transition-transform active:scale-95"
              style={{
                height: 52,
                background: 'transparent',
                border: `1.5px solid ${task.status === 'IN_PROGRESS' ? '#3A3D4E' : '#F97316'}`,
                color: task.status === 'IN_PROGRESS' ? '#4B4F63' : '#F97316',
                fontSize: 15,
                fontWeight: 700,
                cursor: task.status === 'IN_PROGRESS' ? 'default' : 'pointer',
              }}
            >
              В работе
            </button>
          )}
          {!isDone && (
            <button
              onClick={() => void handleStatusChange('DONE')}
              className="flex-1 rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-95"
              style={{
                height: 52,
                background: '#F97316',
                border: 'none',
                color: '#FFFFFF',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <CheckCircle2 size={18} />
              Выполнено
            </button>
          )}
          {isDone && (
            <div
              className="flex-1 rounded-2xl flex items-center justify-center gap-2"
              style={{ height: 52, background: 'rgba(29,158,117,0.12)', border: '1px solid rgba(29,158,117,0.25)' }}
            >
              <CheckCircle2 size={18} color="#1D9E75" />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#1D9E75' }}>
                {TASK_STATUS_LABEL[task.status]}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
