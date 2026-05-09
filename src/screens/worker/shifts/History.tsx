// W-05 · История смен · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertTriangle, XCircle, Clock, ChevronDown } from 'lucide-react';

// TODO: заменить на API
const ALL_SHIFTS = [
  { id: '1',  date: '4 мая',    day: 'Пн', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '2',  date: '3 мая',    day: 'Вс', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '3',  date: '2 мая',    day: 'Сб', hours: 12, status: 'late', start: '08:22', end: '20:00' },
  { id: '4',  date: '30 апр',   day: 'Ср', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '5',  date: '29 апр',   day: 'Вт', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '6',  date: '28 апр',   day: 'Пн', hours: 11, status: 'early',start: '08:00', end: '19:00' },
  { id: '7',  date: '27 апр',   day: 'Вс', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '8',  date: '26 апр',   day: 'Сб', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '9',  date: '25 апр',   day: 'Пт', hours: 12, status: 'late', start: '08:14', end: '20:00' },
  { id: '10', date: '24 апр',   day: 'Чт', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '11', date: '23 апр',   day: 'Ср', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
  { id: '12', date: '22 апр',   day: 'Вт', hours: 12, status: 'ok',   start: '08:00', end: '20:00' },
];

const MONTHS = ['Май 2025', 'Апрель 2025', 'Март 2025'];

const StatusIcon = ({ status }: { status: string }) => {
  if (status === 'ok')    return <CheckCircle2 size={20} color="#1D9E75" />;
  if (status === 'late')  return <AlertTriangle size={20} color="#EF9F27" />;
  if (status === 'early') return <XCircle size={20} color="#E24B4A" />;
  return null;
};

const StatusLabel = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; color: string }> = {
    ok:    { label: 'Вовремя',        color: '#1D9E75' },
    late:  { label: 'Опоздание',      color: '#EF9F27' },
    early: { label: 'Ранний уход',    color: '#E24B4A' },
  };
  const s = map[status] || { label: status, color: '#8B8FA8' };
  return <span style={{ fontSize: 12, color: s.color, fontWeight: 600 }}>{s.label}</span>;
};

const History = () => {
  const [month, setMonth] = useState(MONTHS[0]);
  const [open, setOpen]   = useState(false);

  const shifts = ALL_SHIFTS;
  const totalHours  = shifts.reduce((s, sh) => s + sh.hours, 0);
  const onTime      = shifts.filter(s => s.status === 'ok').length;
  const lateCount   = shifts.filter(s => s.status === 'late').length;

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-xl"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>История смен</h1>
      </div>

      <div className="px-5 space-y-4">
        {/* Дропдаун месяца */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5"
            style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>{month}</span>
            <ChevronDown
              size={16}
              color="#8B8FA8"
              style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
            />
          </button>
          {open && (
            <div
              className="absolute top-full left-0 mt-1 rounded-2xl overflow-hidden z-10"
              style={{ background: '#1A1D26', border: '1px solid #232638', minWidth: 160 }}
            >
              {MONTHS.map(m => (
                <button
                  key={m}
                  onClick={() => { setMonth(m); setOpen(false); }}
                  className="w-full text-left px-4 py-3"
                  style={{
                    fontSize: 14,
                    color: m === month ? '#F97316' : '#E2E4EC',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: m === month ? 600 : 400,
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Итоги месяца */}
        <div className="flex gap-3">
          {[
            { label: 'Смен',       value: `${shifts.length}`,  color: '#FFFFFF' },
            { label: 'Часов',      value: `${totalHours}`,      color: '#F97316' },
            { label: 'Вовремя',    value: `${onTime}`,          color: '#1D9E75' },
            { label: 'Опозданий', value: `${lateCount}`,        color: '#EF9F27' },
          ].map((s, i) => (
            <div
              key={i}
              className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              <p style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</p>
              <p style={{ fontSize: 10, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Список смен */}
        <div className="space-y-2">
          {shifts.map(shift => (
            <div
              key={shift.id}
              className="flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              {/* День */}
              <div className="text-center w-10 flex-shrink-0">
                <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{shift.date.split(' ')[0]}</p>
                <p style={{ fontSize: 11, color: '#4B4F63' }}>{shift.day}</p>
              </div>

              <div style={{ width: 1, height: 32, background: '#232638', flexShrink: 0 }} />

              {/* Время */}
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Clock size={12} color="#4B4F63" />
                  <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>
                    {shift.start} — {shift.end}
                  </span>
                </div>
                <StatusLabel status={shift.status} />
              </div>

              {/* Часы */}
              <div className="text-right flex-shrink-0">
                <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{shift.hours}ч</p>
              </div>

              {/* Иконка */}
              <StatusIcon status={shift.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default History;
