// T-02 · Детальная карточка задачи · P1
import React, { useState } from 'react';
import { ArrowLeft, MapPin, Clock, AlertCircle, CheckCircle2, MessageSquare, ChevronRight } from 'lucide-react';

// TODO: заменить на API
const MOCK_TASK = {
  id: '3',
  title: 'Мониторинг давления в котле №4',
  desc: 'Контроль показателей манометра каждые 15 минут. При превышении 4.5 атм — немедленно сообщить мастеру и снизить нагрузку.',
  status: 'active' as const,
  priority: 'high' as const,
  deadline: '12:30',
  location: 'Котельная, сектор А',
  time: '11:00–12:30',
  masterComment: 'Обрати особое внимание на клапан №3 — вчера был нестабильным. Если давление выше 4 атм — звони сразу.',
  masterName: 'Иванов А.В.',
};

const PRIORITY_LABEL: Record<string, string> = { high: 'Высокий', medium: 'Средний', low: 'Низкий' };
const PRIORITY_COLOR: Record<string, string> = { high: '#E24B4A', medium: '#EF9F27', low: '#1D9E75' };

interface TaskDetailProps {
  onBack: () => void;
}

const TaskDetail = ({ onBack }: TaskDetailProps) => {
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<'queued' | 'active' | 'done'>(MOCK_TASK.status);

  const handleDone = () => setStatus('done');
  const handleActive = () => setStatus('active');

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
              color: status === 'done'   ? '#1D9E75'
                   : status === 'active' ? '#F97316'
                   : '#8B8FA8',
              background: status === 'done'   ? 'rgba(29,158,117,0.15)'
                        : status === 'active' ? 'rgba(249,115,22,0.15)'
                        : 'rgba(139,143,168,0.1)',
            }}
          >
            {status === 'done' ? 'Выполнено' : status === 'active' ? 'В работе' : 'Новая'}
          </span>
        </div>

        {/* Название */}
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3 }}>
          {MOCK_TASK.title}
        </h1>

        {/* Описание */}
        <p style={{ fontSize: 15, color: '#E2E4EC', lineHeight: 1.6 }}>
          {MOCK_TASK.desc}
        </p>

        {/* Пилюли приоритет + дедлайн */}
        <div className="flex gap-2 flex-wrap">
          <span
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: PRIORITY_COLOR[MOCK_TASK.priority],
              background: `${PRIORITY_COLOR[MOCK_TASK.priority]}18`,
              border: `1px solid ${PRIORITY_COLOR[MOCK_TASK.priority]}30`,
            }}
          >
            <AlertCircle size={13} />
            {PRIORITY_LABEL[MOCK_TASK.priority]} приоритет
          </span>
          <span
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: '#8B8FA8',
              background: '#1A1D26',
              border: '1px solid #232638',
            }}
          >
            <Clock size={13} />
            До {MOCK_TASK.deadline}
          </span>
          <span
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: '#8B8FA8',
              background: '#1A1D26',
              border: '1px solid #232638',
            }}
          >
            <MapPin size={13} />
            {MOCK_TASK.location}
          </span>
        </div>

        {/* Комментарий мастера */}
        {MOCK_TASK.masterComment && (
          <div
            className="rounded-2xl p-4"
            style={{ background: '#13151C', border: '1px solid #232638' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#378ADD22', border: '1px solid #378ADD30' }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: '#378ADD' }}>
                  {MOCK_TASK.masterName.charAt(0)}
                </span>
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#378ADD' }}>
                  Комментарий мастера
                </p>
                <p style={{ fontSize: 11, color: '#4B4F63' }}>{MOCK_TASK.masterName}</p>
              </div>
            </div>
            <p style={{ fontSize: 14, color: '#E2E4EC', lineHeight: 1.5 }}>
              {MOCK_TASK.masterComment}
            </p>
          </div>
        )}

        {/* Textarea комментария */}
        <div>
          <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}>Ваш комментарий</p>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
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
          {status !== 'active' && (
            <button
              onClick={handleActive}
              className="flex-1 rounded-2xl transition-transform active:scale-95"
              style={{
                height: 52,
                background: 'transparent',
                border: '1.5px solid #F97316',
                color: '#F97316',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              В работе
            </button>
          )}
          {status !== 'done' && (
            <button
              onClick={handleDone}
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
          {status === 'done' && (
            <div
              className="flex-1 rounded-2xl flex items-center justify-center gap-2"
              style={{ height: 52, background: 'rgba(29,158,117,0.12)', border: '1px solid rgba(29,158,117,0.25)' }}
            >
              <CheckCircle2 size={18} color="#1D9E75" />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#1D9E75' }}>Выполнено</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
