// T-01 · Список задач · P1
import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, Clock, AlertCircle, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK_TASKS = [
  { id: '1', title: 'Приёмка оборудования', desc: 'Проверка соответствия накладных и фактического наличия', time: '08:00–09:30', status: 'done', priority: 'medium', location: 'Склад №2' },
  { id: '2', title: 'Плановый обход сектора B-12', desc: 'Визуальный осмотр креплений и герметичности соединений', time: '09:30–11:00', status: 'done', priority: 'low', location: 'Цех №4' },
  { id: '3', title: 'Мониторинг давления в котле №4', desc: 'Контроль показателей манометра каждые 15 минут', time: '11:00–12:30', status: 'active', priority: 'high', location: 'Котельная' },
  { id: '4', title: 'Заполнение документации', desc: 'Внесение данных в электронный журнал смены', time: '12:30–14:00', status: 'queued', priority: 'medium', location: 'Каб. мастера' },
  { id: '5', title: 'Проверка систем вентиляции', desc: 'Тестирование аварийных вытяжек в секторе Г', time: '14:00–15:30', status: 'queued', priority: 'low', location: 'Цех №4' },
  { id: '6', title: 'Инструктаж новой смены', desc: 'Передача текущих статусов и особых распоряжений', time: '15:30–16:00', status: 'queued', priority: 'high', location: 'Цех №4' },
];

type Filter = 'all' | 'queued' | 'active' | 'done';

const PRIORITY_COLOR: Record<string, string> = {
  high:   '#E24B4A',
  medium: '#EF9F27',
  low:    '#1D9E75',
};

const STATUS_LABEL: Record<string, string> = {
  done:   'Выполнено',
  active: 'В работе',
  queued: 'Новая',
};

interface TaskListProps {
  onNavigate: (s: Screen) => void;
}

const TaskList = ({ onNavigate }: TaskListProps) => {
  const [filter, setFilter] = useState<Filter>('all');

  const filters: { key: Filter; label: string }[] = [
    { key: 'all',    label: 'Все' },
    { key: 'queued', label: 'Новые' },
    { key: 'active', label: 'В работе' },
    { key: 'done',   label: 'Выполнены' },
  ];

  const visible = filter === 'all'
    ? MOCK_TASKS
    : MOCK_TASKS.filter(t => t.status === filter);

  const done  = MOCK_TASKS.filter(t => t.status === 'done').length;
  const total = MOCK_TASKS.length;
  const pct   = Math.round((done / total) * 100);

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
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>
            Задачи на сегодня
          </h1>
          <p style={{ fontSize: 13, color: '#8B8FA8' }}>
            {done} из {total} выполнено
          </p>
        </div>
      </div>

      {/* Прогресс */}
      <div className="px-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span style={{ fontSize: 12, color: '#8B8FA8' }}>Прогресс дня</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#F97316' }}>{pct}%</span>
        </div>
        <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
          <div style={{ height: '100%', width: `${pct}%`, background: '#F97316', borderRadius: 99, transition: 'width 0.3s' }} />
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
                fontSize: 13,
                fontWeight: 600,
                color:      filter === f.key ? '#FFFFFF' : '#8B8FA8',
                background: filter === f.key ? '#F97316' : 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Список задач */}
      <div className="px-5 space-y-3">
        {visible.map(task => (
          <button
            key={task.id}
            onClick={() => onNavigate('task-detail')}
            className="w-full flex gap-0 rounded-2xl overflow-hidden text-left"
            style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
          >
            {/* Цветной бар приоритета */}
            <div
              className="w-1 flex-shrink-0"
              style={{ background: PRIORITY_COLOR[task.priority] }}
            />

            <div className="flex-1 px-4 py-4">
              {/* Статус + время */}
              <div className="flex items-center justify-between mb-2">
                <span
                  className="px-2 py-0.5 rounded-md"
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                    color: task.status === 'done'   ? '#1D9E75'
                         : task.status === 'active' ? '#F97316'
                         : '#8B8FA8',
                    background: task.status === 'done'   ? 'rgba(29,158,117,0.12)'
                              : task.status === 'active' ? 'rgba(249,115,22,0.12)'
                              : 'rgba(139,143,168,0.1)',
                  }}
                >
                  {STATUS_LABEL[task.status]}
                </span>
                <div className="flex items-center gap-1">
                  <Clock size={11} color="#4B4F63" />
                  <span style={{ fontSize: 11, color: '#4B4F63' }}>{task.time}</span>
                </div>
              </div>

              {/* Название */}
              <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 4, lineHeight: 1.3 }}>
                {task.title}
              </p>

              {/* Описание */}
              <p
                className="line-clamp-1"
                style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}
              >
                {task.desc}
              </p>

              {/* Нижняя строка */}
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 12, color: '#4B4F63' }}>{task.location}</span>
                <ChevronRight size={16} color="#4B4F63" />
              </div>
            </div>
          </button>
        ))}
      </div>

      <BottomNavBar activeScreen="task-list" onNavigate={onNavigate} />
    </div>
  );
};

export default TaskList;
