// H-08 · Отчёт Трудинспекции · P1
import React, { useState } from 'react';
import { ArrowLeft, FileDown, CheckCircle2, AlertTriangle, XCircle, Filter } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const RECORDS = [
  { id: '1',  name: 'Козлов Михаил Н.',   instruction: 'Вводный инструктаж',          date: '15.03.2025', expires: '15.03.2026', status: 'ok'      },
  { id: '2',  name: 'Петров Виктор А.',    instruction: 'Инструктаж на рабочем месте', date: '10.03.2025', expires: '10.03.2026', status: 'ok'      },
  { id: '3',  name: 'Громов Денис С.',     instruction: 'Пожарная безопасность',       date: '01.04.2024', expires: '01.04.2025', status: 'expired' },
  { id: '4',  name: 'Сидоров Иван П.',     instruction: 'Электробезопасность 2гр',     date: '20.05.2024', expires: '20.05.2025', status: 'expiring'},
  { id: '5',  name: 'Белов Артём К.',      instruction: 'Охрана труда 2024',           date: '12.01.2025', expires: '12.01.2026', status: 'ok'      },
  { id: '6',  name: 'Орлов Павел Р.',      instruction: 'Вводный инструктаж',          date: '05.02.2025', expires: '05.02.2026', status: 'ok'      },
  { id: '7',  name: 'Волков Сергей А.',    instruction: 'Пожарная безопасность',       date: '22.04.2024', expires: '22.04.2025', status: 'expired' },
  { id: '8',  name: 'Морозов Игорь В.',    instruction: 'Охрана труда 2024',           date: '18.03.2025', expires: '18.03.2026', status: 'ok'      },
  { id: '9',  name: 'Фёдоров Олег Д.',     instruction: 'Электробезопасность 2гр',     date: '10.05.2024', expires: '10.05.2025', status: 'expiring'},
  { id: '10', name: 'Кузнецов Пётр В.',    instruction: 'Инструктаж на рабочем месте', date: '01.06.2024', expires: '01.06.2025', status: 'expiring'},
  { id: '11', name: 'Зайцев Алексей М.',   instruction: 'Пожарная безопасность',       date: '14.04.2025', expires: '14.04.2026', status: 'ok'      },
  { id: '12', name: 'Новиков Дмитрий Г.',  instruction: 'Охрана труда 2024',           date: '03.03.2025', expires: '03.03.2026', status: 'ok'      },
];

type StatusFilter = 'all' | 'ok' | 'expiring' | 'expired';

const STATUS_CONFIG = {
  ok:       { label: 'Пройден',  icon: CheckCircle2, color: '#1D9E75', bg: 'rgba(29,158,117,0.1)',  border: 'rgba(29,158,117,0.3)'  },
  expiring: { label: 'Истекает', icon: AlertTriangle, color: '#EF9F27', bg: 'rgba(239,159,39,0.1)', border: 'rgba(239,159,39,0.3)'  },
  expired:  { label: 'Просрочен', icon: XCircle,     color: '#E24B4A', bg: 'rgba(226,75,74,0.1)',   border: 'rgba(226,75,74,0.3)'   },
};

interface HRLabourReportProps {
  onBack: () => void;
}

const HRLabourReport = ({ onBack }: HRLabourReportProps) => {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const filtered = filter === 'all' ? RECORDS : RECORDS.filter(r => r.status === filter);

  const counts = {
    ok:       RECORDS.filter(r => r.status === 'ok').length,
    expiring: RECORDS.filter(r => r.status === 'expiring').length,
    expired:  RECORDS.filter(r => r.status === 'expired').length,
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Отчёт Трудинспекции</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Инструктажи и аттестации сотрудников</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 48, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
            <FileDown size={18} />
            Экспорт PDF
          </button>
        </div>

        {/* Сводные счётчики */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {(Object.entries(STATUS_CONFIG) as [keyof typeof STATUS_CONFIG, typeof STATUS_CONFIG[keyof typeof STATUS_CONFIG]][]).map(([k, v]) => {
            const Icon = v.icon;
            return (
              <div key={k} className="rounded-2xl p-5 flex items-center gap-4"
                style={{ background: '#1A1D26', border: `1px solid ${filter === k ? v.border : '#232638'}`, cursor: 'pointer' }}
                onClick={() => setFilter(filter === k ? 'all' : k)}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: v.bg }}>
                  <Icon size={22} color={v.color} />
                </div>
                <div>
                  <p style={{ fontSize: 28, fontWeight: 800, color: v.color, lineHeight: 1 }}>{counts[k]}</p>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 2 }}>{v.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Фильтры */}
        <div className="flex items-center gap-3 mb-5">
          <Filter size={14} color="#4B4F63" />
          <div className="flex gap-2">
            {([
              ['all',      'Все записи'],
              ['ok',       'Пройден'],
              ['expiring', 'Истекает'],
              ['expired',  'Просрочен'],
            ] as [StatusFilter, string][]).map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                className="px-4 py-2 rounded-xl"
                style={{ fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                  color: filter === k ? '#FFFFFF' : '#8B8FA8',
                  background: filter === k ? '#F97316' : '#1A1D26' }}>
                {l}
                {k !== 'all' && (
                  <span style={{ marginLeft: 6, opacity: 0.7 }}>
                    ({counts[k as keyof typeof counts]})
                  </span>
                )}
              </button>
            ))}
          </div>
          <span style={{ fontSize: 12, color: '#4B4F63', marginLeft: 'auto' }}>
            Показано: {filtered.length} из {RECORDS.length}
          </span>
        </div>

        {/* Таблица */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <div className="grid px-5 py-3" style={{ gridTemplateColumns: '1fr 220px 110px 110px 120px', background: '#13151C', borderBottom: '1px solid #232638' }}>
            {['ФИО', 'Вид инструктажа', 'Дата', 'Срок до', 'Статус'].map(h => (
              <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
            ))}
          </div>

          {filtered.map((r, i) => {
            const sc = STATUS_CONFIG[r.status as keyof typeof STATUS_CONFIG];
            const Icon = sc.icon;
            return (
              <div key={r.id} className="grid px-5 py-3.5 items-center"
                style={{ gridTemplateColumns: '1fr 220px 110px 110px 120px', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>{r.name}</span>
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>{r.instruction}</span>
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>{r.date}</span>
                <span style={{ fontSize: 13, color: r.status === 'expired' ? '#E24B4A' : r.status === 'expiring' ? '#EF9F27' : '#8B8FA8' }}>
                  {r.expires}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl"
                  style={{ fontSize: 11, fontWeight: 600, color: sc.color, background: sc.bg, width: 'fit-content' }}>
                  <Icon size={12} />
                  {sc.label}
                </span>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="py-12 text-center">
              <p style={{ fontSize: 14, color: '#4B4F63' }}>Нет записей по выбранному фильтру</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HRLabourReport;
