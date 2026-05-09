// T-03 · История задач · P2
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
type TaskStatus = 'done' | 'overdue' | 'canceled';
type Period = '7d' | '30d' | '90d';

interface HistTask {
  id: string;
  title: string;
  date: string;
  status: TaskStatus;
  priority: 'high' | 'medium' | 'low';
}

const HISTORY: HistTask[] = [
  { id: '1',  title: 'Приёмка оборудования цеха',           date: '04.05', status: 'done',     priority: 'high'   },
  { id: '2',  title: 'Плановый обход сектора B-12',          date: '04.05', status: 'done',     priority: 'low'    },
  { id: '3',  title: 'Мониторинг давления котла №4',         date: '03.05', status: 'done',     priority: 'high'   },
  { id: '4',  title: 'Заполнение документации смены',        date: '03.05', status: 'done',     priority: 'medium' },
  { id: '5',  title: 'Проверка вентиляции (просрочена)',     date: '02.05', status: 'overdue',  priority: 'low'    },
  { id: '6',  title: 'Инструктаж новой смены',               date: '02.05', status: 'done',     priority: 'high'   },
  { id: '7',  title: 'Техобслуживание насоса №2',            date: '01.05', status: 'done',     priority: 'medium' },
  { id: '8',  title: 'Ежедневный отчёт мастера',             date: '01.05', status: 'done',     priority: 'medium' },
  { id: '9',  title: 'Устранение течи в секции А',           date: '30.04', status: 'done',     priority: 'high'   },
  { id: '10', title: 'Калибровка станка ЧПУ-3',             date: '29.04', status: 'canceled', priority: 'medium' },
];

const STATUS_CONFIG: Record<TaskStatus, { icon: React.ElementType; color: string; label: string }> = {
  done:     { icon: CheckCircle2, color: '#1D9E75', label: 'Выполнено' },
  overdue:  { icon: XCircle,      color: '#E24B4A', label: 'Просрочено'},
  canceled: { icon: Clock,        color: '#8B8FA8', label: 'Отменено'  },
};

const PRIORITY_COLOR: Record<string, string> = {
  high: '#E24B4A', medium: '#EF9F27', low: '#1D9E75',
};

const PERIOD_LABELS: Record<Period, string> = { '7d': '7 дней', '30d': '30 дней', '90d': '3 месяца' };

interface TaskHistoryProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const TaskHistory = ({ onBack, onNavigate }: TaskHistoryProps) => {
  const [period, setPeriod] = useState<Period>('30d');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');

  const filtered = HISTORY.filter(t => statusFilter === 'all' || t.status === statusFilter);
  const donePct = Math.round((HISTORY.filter(t => t.status === 'done').length / HISTORY.length) * 100);

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>История задач</h1>
      </div>

      {/* Метрика */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-4 flex items-center gap-4"
          style={{ background: '#13151C', border: '1px solid #232638' }}>
          <div>
            <p style={{ fontSize: 42, fontWeight: 900, color: '#1D9E75', lineHeight: 1 }}>{donePct}%</p>
            <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 2 }}>выполнено в срок</p>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ height: 8, borderRadius: 99, background: '#232638', overflow: 'hidden' }}>
              <div style={{ width: `${donePct}%`, height: '100%', background: '#1D9E75', borderRadius: 99 }} />
            </div>
            <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 6 }}>
              {HISTORY.filter(t => t.status === 'done').length} из {HISTORY.length} задач
            </p>
          </div>
        </div>
      </div>

      {/* Период */}
      <div className="flex gap-2 px-5 mb-3">
        {(['7d', '30d', '90d'] as Period[]).map(p => (
          <button key={p} onClick={() => setPeriod(p)}
            className="px-3 py-1.5 rounded-2xl"
            style={{ background: period === p ? '#F97316' : '#1A1D26', border: `1px solid ${period === p ? '#F97316' : '#232638'}`, fontSize: 12, fontWeight: 600, color: period === p ? '#FFFFFF' : '#8B8FA8', cursor: 'pointer' }}>
            {PERIOD_LABELS[p]}
          </button>
        ))}
      </div>

      {/* Фильтр статуса */}
      <div className="flex gap-2 px-5 mb-4">
        {(['all', 'done', 'overdue', 'canceled'] as (TaskStatus | 'all')[]).map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className="px-3 py-1 rounded-2xl"
            style={{ background: statusFilter === s ? '#1A1D26' : 'none', border: `1px solid ${statusFilter === s ? '#232638' : 'transparent'}`, fontSize: 12, fontWeight: 600, color: s === 'all' ? (statusFilter === s ? '#FFFFFF' : '#4B4F63') : (STATUS_CONFIG[s] as { color: string }).color, cursor: 'pointer' }}>
            {s === 'all' ? 'Все' : (STATUS_CONFIG[s] as { label: string }).label}
          </button>
        ))}
      </div>

      {/* Список */}
      <div className="px-5 space-y-2">
        {filtered.map(task => {
          const sc = STATUS_CONFIG[task.status];
          const Icon = sc.icon;
          return (
            <div key={task.id} className="flex items-center gap-3 rounded-2xl p-4"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PRIORITY_COLOR[task.priority] }} />
              <p style={{ flex: 1, fontSize: 14, color: '#E2E4EC' }}>{task.title}</p>
              <span style={{ fontSize: 11, color: '#4B4F63' }}>{task.date}</span>
              <Icon size={18} color={sc.color} style={{ flexShrink: 0 }} />
            </div>
          );
        })}
      </div>

      <BottomNavBar activeScreen="task-list" onNavigate={onNavigate} />
    </div>
  );
};

export default TaskHistory;
