// M-01 · Дашборд смены · P1
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const MOCK = {
  shift: { start: '08:00', end: '20:00', shop: 'Цех №4', date: 'Понедельник, 5 мая 2025' },
  stats: { present: 43, late: 3, absent: 2 },
  workers: [
    { id: '1',  name: 'Петров Виктор А.',   time: '07:58', status: 'ok'  },
    { id: '2',  name: 'Громов Денис С.',     time: '08:22', status: 'late' },
    { id: '3',  name: 'Сидоров Иван П.',     time: '08:01', status: 'ok'  },
    { id: '4',  name: 'Белов Артём К.',      time: '07:55', status: 'ok'  },
    { id: '5',  name: 'Иванов Алексей В.',   time: '—',     status: 'absent' },
    { id: '6',  name: 'Козлов Михаил Н.',    time: '08:00', status: 'ok'  },
    { id: '7',  name: 'Орлов Павел Р.',      time: '08:33', status: 'late' },
    { id: '8',  name: 'Фёдоров Олег Д.',     time: '—',     status: 'absent' },
    { id: '9',  name: 'Волков Сергей А.',    time: '07:59', status: 'ok'  },
    { id: '10', name: 'Морозов Игорь В.',    time: '08:02', status: 'ok'  },
  ],
  alerts: [
    { level: 'red',    icon: '🔴', text: 'Громов опоздал на 22 мин — жди объяснения' },
    { level: 'yellow', icon: '🟡', text: 'Белов: 3 дня подряд снижение рейтинга задач' },
    { level: 'blue',   icon: '🔵', text: 'Иванов: больничный, нужна замена на смену' },
  ],
};

const STATUS_COLORS: Record<string, string> = {
  ok:     '#1D9E75',
  late:   '#EF9F27',
  absent: '#E24B4A',
};

interface ManagerDashboardProps {
  onNavigate: (s: Screen) => void;
}

type StatusFilter = 'all' | 'ok' | 'late' | 'absent';

const STATUS_FILTER_OPTIONS: Array<{ key: StatusFilter; label: string }> = [
  { key: 'all',    label: 'Все' },
  { key: 'ok',     label: 'В норме' },
  { key: 'late',   label: 'Опоздали' },
  { key: 'absent', label: 'Отсутствуют' },
];

const ManagerDashboard = ({ onNavigate }: ManagerDashboardProps) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filtered = MOCK.workers
    .filter(w => w.name.toLowerCase().includes(search.toLowerCase()))
    .filter(w => statusFilter === 'all' || w.status === statusFilter);

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-dashboard" onNavigate={onNavigate} />

      {/* Основной контент */}
      <main className="flex-1 ml-64 p-8">
        {/* Шапка */}
        <div className="mb-8">
          <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 4 }}>{MOCK.shift.date}</p>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>
            Смена {MOCK.shift.start} — {MOCK.shift.end} · {MOCK.shift.shop}
          </h1>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Левая колонка: метрики + список */}
          <div className="col-span-2 space-y-6">
            {/* Три метрики */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'На смене',  value: MOCK.stats.present, color: '#1D9E75', bg: 'rgba(29,158,117,0.1)' },
                { label: 'Опоздало', value: MOCK.stats.late,    color: '#EF9F27', bg: 'rgba(239,159,39,0.1)' },
                { label: 'Не пришло',value: MOCK.stats.absent,  color: '#E24B4A', bg: 'rgba(226,75,74,0.1)'  },
              ].map((m, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 text-center"
                  style={{ background: m.bg, border: `1px solid ${m.color}25` }}
                >
                  <p
                    style={{
                      fontSize: 56,
                      fontWeight: 900,
                      color: m.color,
                      lineHeight: 1,
                      animation: i > 0 && (i === 1 ? MOCK.stats.late : MOCK.stats.absent) > 0
                        ? 'pulse 2s infinite' : 'none',
                    }}
                  >
                    {m.value}
                  </p>
                  <p style={{ fontSize: 14, color: '#8B8FA8', marginTop: 8, fontWeight: 500 }}>{m.label}</p>
                </div>
              ))}
            </div>

            {/* Список рабочих */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              <div className="px-6 py-4 border-b" style={{ borderColor: '#232638' }}>
                <div className="flex items-center justify-between mb-3">
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Состав смены</h2>
                  <div
                    className="flex items-center gap-2 rounded-xl px-3"
                    style={{ background: '#0F1119', border: '1px solid #232638', height: 36 }}
                  >
                    <Search size={14} color="#4B4F63" />
                    <input
                      type="text"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Поиск по имени..."
                      className="outline-none bg-transparent"
                      style={{ fontSize: 13, color: '#FFFFFF', width: 160, border: 'none' }}
                    />
                  </div>
                </div>
                {/* Фильтр по статусу */}
                <div className="flex gap-2">
                  {STATUS_FILTER_OPTIONS.map(opt => {
                    const isActive = statusFilter === opt.key;
                    const accentColor = opt.key === 'ok' ? '#1D9E75' : opt.key === 'late' ? '#EF9F27' : opt.key === 'absent' ? '#E24B4A' : '#F97316';
                    return (
                      <button
                        key={opt.key}
                        onClick={() => setStatusFilter(opt.key)}
                        className="px-3 py-1.5 rounded-lg transition-all"
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: isActive ? (opt.key === 'all' ? '#F97316' : accentColor) : '#4B4F63',
                          background: isActive
                            ? (opt.key === 'all' ? 'rgba(249,115,22,0.12)' : `${accentColor}18`)
                            : '#0F1119',
                          border: isActive
                            ? `1px solid ${opt.key === 'all' ? 'rgba(249,115,22,0.3)' : `${accentColor}40`}`
                            : '1px solid #232638',
                          cursor: 'pointer',
                        }}
                      >
                        {opt.label}
                        {opt.key !== 'all' && (
                          <span style={{ marginLeft: 4, opacity: 0.7 }}>
                            ({MOCK.workers.filter(w => w.status === opt.key).length})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="divide-y" style={{ borderColor: '#232638' }}>
                {filtered.map(w => (
                  <div key={w.id} className="flex items-center gap-4 px-6 py-3">
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: STATUS_COLORS[w.status] }}
                    />
                    <p style={{ fontSize: 14, color: '#E2E4EC', flex: 1, fontWeight: 500 }}>{w.name}</p>
                    <span
                      style={{
                        fontSize: 13,
                        color: STATUS_COLORS[w.status],
                        fontWeight: 600,
                        minWidth: 80,
                        textAlign: 'right',
                      }}
                    >
                      {w.status === 'ok' ? w.time
                        : w.status === 'late' ? `⚠ ${w.time}`
                        : '✗ Отсутствует'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Правая колонка: алерты */}
          <div className="space-y-4">
            <h2 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 4 }}>Алерты</h2>
            {MOCK.alerts.map((a, i) => {
              const borderColor = a.level === 'red' ? '#E24B4A' : a.level === 'yellow' ? '#EF9F27' : '#378ADD';
              const bg = a.level === 'red' ? 'rgba(226,75,74,0.06)' : a.level === 'yellow' ? 'rgba(239,159,39,0.06)' : 'rgba(55,138,221,0.06)';
              return (
                <div
                  key={i}
                  className="rounded-2xl p-4 flex gap-3"
                  style={{ background: bg, border: `1px solid ${borderColor}30` }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{a.icon}</span>
                  <p style={{ fontSize: 13, color: '#E2E4EC', lineHeight: 1.5 }}>{a.text}</p>
                </div>
              );
            })}

            {/* Быстрые действия */}
            <div
              className="rounded-2xl p-4 space-y-2 mt-4"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              <p style={{ fontSize: 13, fontWeight: 600, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
                Быстрые действия
              </p>
              {[
                { label: 'Найти замену',            screen: 'manager-replacement'    as Screen },
                { label: 'Формирование смены',      screen: 'manager-formation'      as Screen },
                { label: 'Практические задания',    screen: 'manager-practical'      as Screen },
                { label: 'Расписание',              screen: 'manager-schedule'       as Screen },
                { label: 'Бригада',                 screen: 'manager-team'           as Screen },
                { label: 'Рассылка в бригаду',      screen: 'manager-broadcast'      as Screen },
              ].map((a, i) => (
                <button
                  key={i}
                  onClick={() => onNavigate(a.screen)}
                  className="w-full text-left px-4 py-2.5 rounded-xl transition-colors"
                  style={{
                    background: 'rgba(249,115,22,0.06)',
                    border: '1px solid rgba(249,115,22,0.15)',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#F97316',
                    cursor: 'pointer',
                  }}
                >
                  {a.label} →
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
