// H-04 · Автотабель · P1
import React, { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const EMPLOYEES = [
  'Козлов М.Н.', 'Петров В.А.', 'Громов Д.С.', 'Сидоров И.П.',
  'Белов А.К.', 'Орлов П.Р.', 'Волков С.А.', 'Морозов И.В.',
];

type CellStatus = 'ok' | 'late' | 'absent' | 'sick' | 'vacation';

interface CellData {
  status: CellStatus;
  minutes?: number; // для опоздания
}

// Генерируем заглушки для мая 2025 (31 день)
const generateMockData = (): Record<string, Record<number, CellData>> => {
  const data: Record<string, Record<number, CellData>> = {};
  const statuses: CellStatus[] = ['ok', 'ok', 'ok', 'ok', 'ok', 'late', 'absent', 'sick', 'vacation'];
  EMPLOYEES.forEach((emp, ei) => {
    data[emp] = {};
    for (let d = 1; d <= 31; d++) {
      const weekday = new Date(2025, 4, d).getDay();
      if (weekday === 0 || weekday === 6) continue; // выходные пропускаем
      const idx = (ei * 7 + d) % statuses.length;
      data[emp][d] = { status: statuses[idx], minutes: statuses[idx] === 'late' ? (15 + (d % 3) * 10) : undefined };
    }
  });
  return data;
};

const MOCK_DATA = generateMockData();

const CELL_STYLE: Record<CellStatus, { label: string; bg: string; color: string; text: string }> = {
  ok:       { label: '✓', bg: 'rgba(29,158,117,0.15)',  color: '#1D9E75', text: 'Норма'    },
  late:     { label: '~', bg: 'rgba(239,159,39,0.15)',  color: '#EF9F27', text: 'Опоздание'},
  absent:   { label: '✗', bg: 'rgba(226,75,74,0.15)',   color: '#E24B4A', text: 'Прогул'   },
  sick:     { label: 'Б', bg: 'rgba(139,143,168,0.15)', color: '#8B8FA8', text: 'Больничный'},
  vacation: { label: 'О', bg: 'rgba(55,138,221,0.15)',  color: '#378ADD', text: 'Отпуск'   },
};

const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

interface PopupState { emp: string; day: number; data: CellData }

interface HRTimesheetProps {
  onBack: () => void;
}

const HRTimesheet = ({ onBack }: HRTimesheetProps) => {
  const [monthIdx, setMonthIdx] = useState(4); // май = 4
  const [year] = useState(2025);
  const [popup, setPopup] = useState<PopupState | null>(null);
  const [popupReason, setPopupReason] = useState('');
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const visibleDays = days.filter(d => {
    const wd = new Date(year, monthIdx, d).getDay();
    return wd !== 0 && wd !== 6;
  });

  const getHours = (emp: string): { total: number; norm: number } => {
    const total = Object.values(MOCK_DATA[emp] || {}).reduce((sum, c) => {
      if (c.status === 'ok') return sum + 12;
      if (c.status === 'late') return sum + 11;
      return sum;
    }, 0);
    return { total, norm: visibleDays.length * 12 };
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
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Автотабель</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Данные СКУД · синхронизировано 5 мин назад</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Навигация по месяцам */}
            <div className="flex items-center gap-2 rounded-xl px-4"
              style={{ height: 44, background: '#1A1D26', border: '1px solid #232638' }}>
              <button onClick={() => setMonthIdx(m => Math.max(0, m - 1))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                <ChevronLeft size={18} color="#8B8FA8" />
              </button>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#E2E4EC', minWidth: 110, textAlign: 'center' }}>
                {MONTHS[monthIdx]} {year}
              </span>
              <button onClick={() => setMonthIdx(m => Math.min(11, m + 1))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                <ChevronRight size={18} color="#8B8FA8" />
              </button>
            </div>

            <button className="flex items-center gap-2 px-4 rounded-xl"
              style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
              <Download size={16} />
              Экспорт в 1С
            </button>
          </div>
        </div>

        {/* Легенда */}
        <div className="flex gap-4 mb-5">
          {Object.entries(CELL_STYLE).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold"
                style={{ background: v.bg, color: v.color, fontSize: 12 }}>{v.label}</div>
              <span style={{ fontSize: 12, color: '#8B8FA8' }}>{v.text}</span>
            </div>
          ))}
        </div>

        {/* Таблица */}
        <div style={{ overflowX: 'auto' }}>
          <div style={{ minWidth: 1100 }}>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              {/* Заголовок */}
              <div className="flex" style={{ background: '#13151C', borderBottom: '1px solid #232638' }}>
                <div style={{ width: 140, flexShrink: 0, padding: '10px 16px' }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>Сотрудник</span>
                </div>
                {visibleDays.map(d => {
                  const wd = new Date(year, monthIdx, d).getDay();
                  const dayNames = ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
                  return (
                    <div key={d} style={{ width: 44, flexShrink: 0, textAlign: 'center', padding: '6px 0' }}>
                      <div style={{ fontSize: 10, color: '#4B4F63' }}>{dayNames[wd]}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#8B8FA8' }}>{d}</div>
                    </div>
                  );
                })}
                <div style={{ width: 80, flexShrink: 0, padding: '10px 8px', textAlign: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>Итог</span>
                </div>
              </div>

              {/* Строки */}
              {EMPLOYEES.map((emp, ei) => {
                const hours = getHours(emp);
                const diff = hours.total - hours.norm;
                return (
                  <div key={emp} className="flex items-center"
                    style={{ borderTop: ei > 0 ? '1px solid #232638' : 'none', minHeight: 44 }}>
                    <div style={{ width: 140, flexShrink: 0, padding: '0 16px' }}>
                      <span style={{ fontSize: 12, fontWeight: 500, color: '#E2E4EC' }}>{emp}</span>
                    </div>
                    {visibleDays.map(d => {
                      const cell = MOCK_DATA[emp]?.[d];
                      if (!cell) return <div key={d} style={{ width: 44, flexShrink: 0 }} />;
                      const cs = CELL_STYLE[cell.status];
                      return (
                        <div key={d} style={{ width: 44, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
                          <button
                            onClick={() => { setPopup({ emp, day: d, data: cell }); setPopupReason(''); }}
                            title={cell.status === 'late' ? `Опоздание ${cell.minutes} мин` : cs.text}
                            style={{
                              width: 30, height: 30, borderRadius: 6, background: cs.bg,
                              border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700,
                              color: cs.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>{cs.label}</button>
                        </div>
                      );
                    })}
                    <div style={{ width: 80, flexShrink: 0, textAlign: 'center', padding: '0 8px' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E4EC' }}>{hours.total}ч</div>
                      <div style={{ fontSize: 10, color: diff >= 0 ? '#1D9E75' : '#E24B4A' }}>
                        {diff >= 0 ? '+' : ''}{diff}ч
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Попап корректировки */}
      {popup && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={() => setPopup(null)}>
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638', width: 360 }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
                Корректировка
              </h3>
              <button onClick={() => setPopup(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                <X size={18} color="#8B8FA8" />
              </button>
            </div>
            <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 4 }}>
              {popup.emp} · {popup.day} {MONTHS[monthIdx]}
            </p>
            <div className="flex items-center gap-2 mb-4 p-3 rounded-xl"
              style={{ background: CELL_STYLE[popup.data.status].bg }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: CELL_STYLE[popup.data.status].color }}>
                {CELL_STYLE[popup.data.status].label}
              </span>
              <span style={{ fontSize: 13, color: CELL_STYLE[popup.data.status].color }}>
                {CELL_STYLE[popup.data.status].text}
                {popup.data.minutes ? ` · ${popup.data.minutes} мин` : ''}
              </span>
            </div>

            <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 8 }}>Причина корректировки</p>
            <textarea
              value={popupReason}
              onChange={e => setPopupReason(e.target.value)}
              placeholder="Укажите причину изменения..."
              className="w-full rounded-xl px-4 py-3 outline-none resize-none"
              style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF', minHeight: 80 }}
            />
            <div className="flex gap-2 mt-4">
              <button onClick={() => setPopup(null)}
                className="flex-1 rounded-xl"
                style={{ height: 44, background: '#232638', border: 'none', fontSize: 14, color: '#8B8FA8', cursor: 'pointer', fontWeight: 600 }}>
                Отмена
              </button>
              <button onClick={() => setPopup(null)}
                className="flex-1 rounded-xl"
                style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                Подтвердить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HRTimesheet;
