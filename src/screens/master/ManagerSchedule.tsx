// M-11 · Расписание смен (недельный вид) · P1
import React, { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

const DAYS = ['Пн 5', 'Вт 6', 'Ср 7', 'Чт 8', 'Пт 9', 'Сб 10', 'Вс 11'];

const SHIFT_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  morning: { bg: 'rgba(249,115,22,0.15)', text: '#F97316', label: '☀ День' },
  night:   { bg: 'rgba(55,138,221,0.15)', text: '#378ADD',  label: '🌙 Ночь' },
  off:     { bg: 'rgba(75,79,99,0.1)',    text: '#4B4F63',  label: '— Выход.' },
};

// TODO: заменить на API
const SCHEDULE: Record<string, string[]> = {
  'Петров В.':   ['morning','morning','off','morning','morning','off','off'],
  'Громов Д.':   ['night','night','night','off','off','morning','morning'],
  'Сидоров И.':  ['morning','off','morning','morning','off','morning','night'],
  'Белов А.':    ['off','morning','morning','off','morning','morning','off'],
  'Козлов М.':   ['morning','morning','morning','morning','off','off','night'],
  'Орлов П.':    ['off','off','morning','night','night','morning','morning'],
  'Волков С.':   ['night','morning','off','morning','morning','off','morning'],
};

interface ManagerScheduleProps {
  onBack: () => void;
}

const ManagerSchedule = ({ onBack }: ManagerScheduleProps) => {
  const [week, setWeek] = useState('5–11 мая 2025');
  const [published, setPublished] = useState(false);
  const nav = (s: Screen) => { if (s === 'dashboard') onBack(); };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-schedule" onNavigate={nav} />

      <main className="flex-1 ml-64 p-8">
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Расписание смен</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Цех №4</p>
            </div>
          </div>

          {/* Навигация по неделе */}
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ChevronLeft size={18} color="#8B8FA8" />
            </button>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', minWidth: 130, textAlign: 'center' }}>
              {week}
            </span>
            <button className="w-9 h-9 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ChevronRight size={18} color="#8B8FA8" />
            </button>
          </div>

          <button
            onClick={() => setPublished(true)}
            className="flex items-center gap-2 px-5 rounded-xl transition-transform active:scale-95"
            style={{
              height: 44,
              background: published ? '#1D9E75' : '#F97316',
              border: 'none',
              fontSize: 14,
              fontWeight: 700,
              color: '#FFFFFF',
              cursor: 'pointer',
            }}
          >
            <Send size={16} />
            {published ? '✓ Опубликовано' : 'Опубликовать'}
          </button>
        </div>

        {/* Легенда */}
        <div className="flex gap-4 mb-4">
          {Object.entries(SHIFT_COLORS).map(([k, v]) => (
            <div key={k} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ background: v.bg, border: `1px solid ${v.text}40` }} />
              <span style={{ fontSize: 12, color: '#8B8FA8' }}>{v.label}</span>
            </div>
          ))}
        </div>

        {/* Таблица расписания */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          {/* Заголовок */}
          <div className="grid border-b" style={{ gridTemplateColumns: '160px repeat(7, 1fr)', borderColor: '#232638' }}>
            <div className="px-4 py-3" style={{ background: '#13151C' }}>
              <span style={{ fontSize: 12, color: '#4B4F63', fontWeight: 600 }}>Рабочий</span>
            </div>
            {DAYS.map(d => (
              <div key={d} className="px-3 py-3 text-center" style={{ background: '#13151C', borderLeft: '1px solid #232638' }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#E2E4EC' }}>{d}</span>
              </div>
            ))}
          </div>

          {/* Строки рабочих */}
          {Object.entries(SCHEDULE).map(([name, shifts], ri) => (
            <div
              key={name}
              className="grid"
              style={{
                gridTemplateColumns: '160px repeat(7, 1fr)',
                borderTop: ri > 0 ? '1px solid #232638' : 'none',
              }}
            >
              <div className="px-4 py-3 flex items-center">
                <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>{name}</span>
              </div>
              {shifts.map((shift, di) => {
                const sc = SHIFT_COLORS[shift];
                return (
                  <div
                    key={di}
                    className="px-2 py-3 flex items-center justify-center"
                    style={{ borderLeft: '1px solid #232638' }}
                  >
                    <span
                      className="px-2 py-1 rounded-lg text-center w-full"
                      style={{ fontSize: 11, fontWeight: 600, color: sc.text, background: sc.bg }}
                    >
                      {sc.label}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ManagerSchedule;
