// M-05 · Задачи смены · P1
import React, { useState } from 'react';
import { ArrowLeft, Plus, ChevronRight } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const TASKS = [
  { id: '1', title: 'Приёмка оборудования',          worker: 'Петров В.',  priority: 'high',   deadline: '09:30', status: 'done'   },
  { id: '2', title: 'Плановый обход сектора B-12',    worker: 'Сидоров И.', priority: 'low',    deadline: '11:00', status: 'done'   },
  { id: '3', title: 'Мониторинг давления в котле №4', worker: 'Козлов М.',  priority: 'high',   deadline: '12:30', status: 'active' },
  { id: '4', title: 'Заполнение документации',        worker: 'Белов А.',   priority: 'medium', deadline: '14:00', status: 'queued' },
  { id: '5', title: 'Проверка систем вентиляции',     worker: 'Волков С.',  priority: 'low',    deadline: '15:30', status: 'queued' },
  { id: '6', title: 'Инструктаж новой смены',         worker: 'Громов Д.',  priority: 'high',   deadline: '16:00', status: 'queued' },
  { id: '7', title: 'Техобслуживание насоса №2',      worker: 'Морозов И.', priority: 'medium', deadline: '17:00', status: 'queued' },
  { id: '8', title: 'Ежедневный отчёт мастера',       worker: 'Фёдоров О.', priority: 'medium', deadline: '20:00', status: 'queued' },
];

const PRIORITY_COLOR: Record<string, string> = { high: '#E24B4A', medium: '#EF9F27', low: '#1D9E75' };
const STATUS_MAP: Record<string, { label: string; color: string; bg: string }> = {
  done:   { label: 'Выполнено', color: '#1D9E75', bg: 'rgba(29,158,117,0.12)' },
  active: { label: 'В работе',  color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  queued: { label: 'Новая',     color: '#8B8FA8', bg: 'rgba(139,143,168,0.1)' },
};

type Filter = 'all' | 'queued' | 'active' | 'done';

interface ManagerEquipmentProps {
  onBack: () => void;
}

const ManagerEquipment = ({ onBack }: ManagerEquipmentProps) => {
  const [filter, setFilter] = useState<Filter>('all');
  const [showModal, setShowModal] = useState(false);
  const nav = (s: Screen) => { if (s === 'dashboard') onBack(); };

  const done  = TASKS.filter(t => t.status === 'done').length;
  const total = TASKS.length;
  const pct   = Math.round((done / total) * 100);

  const visible = filter === 'all' ? TASKS : TASKS.filter(t => t.status === filter);

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-equipment" onNavigate={nav} />

      <main className="flex-1 ml-64 p-8">
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Задачи смены</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>
                {done} из {total} выполнено · {pct}%
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}
          >
            <Plus size={18} />
            Добавить задачу
          </button>
        </div>

        {/* Прогресс */}
        <div className="mb-6">
          <div style={{ height: 8, background: '#232638', borderRadius: 99 }}>
            <div style={{ height: '100%', width: `${pct}%`, background: '#F97316', borderRadius: 99, transition: 'width 0.3s' }} />
          </div>
        </div>

        {/* Фильтры */}
        <div className="flex gap-2 mb-6">
          {([['all', 'Все'], ['queued', 'Новые'], ['active', 'В работе'], ['done', 'Выполнены']] as [Filter, string][]).map(([k, l]) => (
            <button key={k} onClick={() => setFilter(k)}
              className="px-4 py-2 rounded-xl"
              style={{
                fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                color: filter === k ? '#FFFFFF' : '#8B8FA8',
                background: filter === k ? '#F97316' : '#1A1D26',
              }}>
              {l}
            </button>
          ))}
        </div>

        {/* Таблица */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <div className="grid px-6 py-3 border-b" style={{ gridTemplateColumns: '1fr 140px 100px 80px 120px', borderColor: '#232638', background: '#13151C' }}>
            {['Задача', 'Исполнитель', 'Приоритет', 'До', 'Статус'].map(h => (
              <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
            ))}
          </div>
          {visible.map((task, i) => {
            const sm = STATUS_MAP[task.status];
            return (
              <div key={task.id} className="grid px-6 py-3 items-center"
                style={{
                  gridTemplateColumns: '1fr 140px 100px 80px 120px',
                  borderTop: i > 0 ? '1px solid #232638' : 'none',
                }}>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 rounded-full flex-shrink-0"
                    style={{ background: PRIORITY_COLOR[task.priority] }} />
                  <span style={{ fontSize: 14, color: '#E2E4EC', fontWeight: 500 }}>{task.title}</span>
                </div>
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>{task.worker}</span>
                <span style={{ fontSize: 12, color: PRIORITY_COLOR[task.priority], fontWeight: 600 }}>
                  {task.priority === 'high' ? 'Высокий' : task.priority === 'medium' ? 'Средний' : 'Низкий'}
                </span>
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>{task.deadline}</span>
                <span className="px-3 py-1 rounded-lg inline-block"
                  style={{ fontSize: 12, fontWeight: 600, color: sm.color, background: sm.bg }}>
                  {sm.label}
                </span>
              </div>
            );
          })}
        </div>
      </main>

      {/* Модал добавления задачи */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.7)' }} onClick={() => setShowModal(false)}>
          <div className="w-full max-w-md rounded-3xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}
            onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 20 }}>Новая задача</h3>
            <div className="space-y-4">
              {[
                { label: 'Название задачи', placeholder: 'Опишите задачу...' },
                { label: 'Исполнитель',     placeholder: 'Выберите рабочего' },
                { label: 'Дедлайн',         placeholder: '14:00' },
              ].map(f => (
                <div key={f.label}>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>{f.label}</p>
                  <input placeholder={f.placeholder} className="w-full rounded-xl px-4 outline-none"
                    style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl"
                style={{ height: 44, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Отмена
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl"
                style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerEquipment;
