// W-05 · История смен · P1
import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, CheckCircle2, AlertTriangle, XCircle, Clock, ChevronDown, Loader, RefreshCw } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';
import { getShiftHistory, type Shift, type ShiftSummary } from '../../../api/shifts';

// ── Утилиты дат ───────────────────────────────────────────

/** Генерирует последние N месяцев начиная с текущего */
function buildMonthOptions(count = 6): Array<{ label: string; month: number; year: number }> {
  const options: Array<{ label: string; month: number; year: number }> = [];
  const now = new Date();
  const RU_MONTHS = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
  ];
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    options.push({
      label: `${RU_MONTHS[d.getMonth()]} ${d.getFullYear()}`,
      month: d.getMonth() + 1, // 1-based
      year:  d.getFullYear(),
    });
  }
  return options;
}

const MONTH_OPTIONS = buildMonthOptions(6);

// ── Маппинг статусов ──────────────────────────────────────

type DisplayStatus = 'ok' | 'late' | 'absent' | 'cancelled' | 'other';

function getDisplayStatus(shift: Shift): DisplayStatus {
  if (shift.status === 'MISSED')    return 'absent';
  if (shift.status === 'CANCELLED') return 'cancelled';
  if (shift.status === 'COMPLETED') return shift.lateMinutes > 0 ? 'late' : 'ok';
  return 'other';
}

function formatShiftTime(iso: string | null, fallback: string): string {
  if (!iso) return fallback;
  return new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function calcHours(shift: Shift): number {
  const start = shift.actualStart ?? shift.startTime;
  const end   = shift.actualEnd   ?? shift.endTime;
  if (!start || !end) return 0;
  const ms = new Date(end).getTime() - new Date(start).getTime();
  return Math.round(ms / 3_600_000 * 10) / 10; // один десятичный
}

function formatDay(iso: string): { day: string; dayOfWeek: string } {
  const d = new Date(iso);
  const day = d.getDate();
  const dayOfWeek = d.toLocaleDateString('ru-RU', { weekday: 'short' });
  return { day: String(day), dayOfWeek: dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1, 3) };
}

// ── Sub-компоненты ────────────────────────────────────────

const StatusIcon = ({ status }: { status: DisplayStatus }) => {
  if (status === 'ok')        return <CheckCircle2 size={20} color="#1D9E75" />;
  if (status === 'late')      return <AlertTriangle size={20} color="#EF9F27" />;
  if (status === 'absent')    return <XCircle size={20} color="#E24B4A" />;
  if (status === 'cancelled') return <XCircle size={20} color="#8B8FA8" />;
  return null;
};

const STATUS_CONFIG: Record<DisplayStatus, { label: string; color: string }> = {
  ok:        { label: 'Вовремя',     color: '#1D9E75' },
  late:      { label: 'Опоздание',   color: '#EF9F27' },
  absent:    { label: 'Прогул',      color: '#E24B4A' },
  cancelled: { label: 'Отменена',    color: '#8B8FA8' },
  other:     { label: 'В процессе',  color: '#8B8FA8' },
};

const StatusLabel = ({ status }: { status: DisplayStatus }) => {
  const s = STATUS_CONFIG[status];
  return <span style={{ fontSize: 12, color: s.color, fontWeight: 600 }}>{s.label}</span>;
};

// ── Главный компонент ─────────────────────────────────────

interface HistoryProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const History = ({ onBack, onNavigate }: HistoryProps) => {
  const [monthIdx, setMonthIdx]   = useState(0); // индекс в MONTH_OPTIONS
  const [dropOpen, setDropOpen]   = useState(false);
  const [shifts, setShifts]       = useState<Shift[]>([]);
  const [summary, setSummary]     = useState<ShiftSummary | null>(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState<string | null>(null);

  const selected = MONTH_OPTIONS[monthIdx]!;

  const load = useCallback(async (month: number, year: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getShiftHistory({ month, year });
      setShifts(res.shifts);
      setSummary(res.summary);
    } catch {
      setError('Не удалось загрузить историю смен');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(selected.month, selected.year);
  }, [load, selected.month, selected.year]);

  // Вычисляем статистику из списка смен
  const onTimeCount  = shifts.filter(s => getDisplayStatus(s) === 'ok').length;
  const lateCount    = shifts.filter(s => getDisplayStatus(s) === 'late').length;
  const totalHours   = summary?.totalHours ?? shifts.reduce((acc, s) => acc + calcHours(s), 0);
  const totalShifts  = summary?.totalShifts ?? shifts.length;

  const handleMonthSelect = (idx: number) => {
    setMonthIdx(idx);
    setDropOpen(false);
  };

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>История смен</h1>
        <div className="flex-1" />
        <button
          onClick={() => void load(selected.month, selected.year)}
          className="w-10 h-10 flex items-center justify-center rounded-xl"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <RefreshCw
            size={16}
            color={loading ? '#F97316' : '#8B8FA8'}
            style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }}
          />
        </button>
      </div>

      <div className="px-5 space-y-4">
        {/* Дропдаун месяца */}
        <div className="relative">
          <button
            onClick={() => setDropOpen(v => !v)}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5"
            style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>{selected.label}</span>
            <ChevronDown
              size={16}
              color="#8B8FA8"
              style={{ transform: dropOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
            />
          </button>
          {dropOpen && (
            <div
              className="absolute top-full left-0 mt-1 rounded-2xl overflow-hidden z-10"
              style={{ background: '#1A1D26', border: '1px solid #232638', minWidth: 180 }}
            >
              {MONTH_OPTIONS.map((opt, i) => (
                <button
                  key={opt.label}
                  onClick={() => handleMonthSelect(i)}
                  className="w-full text-left px-4 py-3"
                  style={{
                    fontSize: 14,
                    color:      i === monthIdx ? '#F97316' : '#E2E4EC',
                    background: 'none',
                    border:     'none',
                    cursor:     'pointer',
                    fontWeight: i === monthIdx ? 600 : 400,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Итоги месяца */}
        <div className="flex gap-3">
          {[
            { label: 'Смен',       value: loading ? '…' : String(totalShifts),               color: '#FFFFFF' },
            { label: 'Часов',      value: loading ? '…' : String(Math.round(totalHours)),     color: '#F97316' },
            { label: 'Вовремя',    value: loading ? '…' : String(onTimeCount),                color: '#1D9E75' },
            { label: 'Опозданий', value:  loading ? '…' : String(lateCount),                  color: '#EF9F27' },
          ].map((s, i) => (
            <div
              key={i}
              className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              <p style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</p>
              <p style={{ fontSize: 10, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Загрузка */}
        {loading && (
          <div className="flex flex-col items-center py-16 gap-3">
            <Loader size={32} color="#F97316" className="animate-spin" />
            <p style={{ fontSize: 14, color: '#4B4F63' }}>Загружаем историю…</p>
          </div>
        )}

        {/* Ошибка */}
        {!loading && error && (
          <div
            className="rounded-2xl p-5 text-center"
            style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}
          >
            <p style={{ fontSize: 14, color: '#E24B4A', marginBottom: 12 }}>{error}</p>
            <button
              onClick={() => void load(selected.month, selected.year)}
              className="px-5 py-2 rounded-xl"
              style={{ background: '#F97316', border: 'none', fontSize: 13, fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}
            >
              Повторить
            </button>
          </div>
        )}

        {/* Пустой список */}
        {!loading && !error && shifts.length === 0 && (
          <div className="py-16 text-center">
            <Clock size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 14, color: '#4B4F63' }}>Нет смен за этот месяц</p>
          </div>
        )}

        {/* Список смен */}
        {!loading && !error && shifts.length > 0 && (
          <div className="space-y-2">
            {shifts.map(shift => {
              const ds = getDisplayStatus(shift);
              const startIso = shift.actualStart ?? shift.startTime;
              const endIso   = shift.actualEnd   ?? shift.endTime;
              const startStr = formatShiftTime(startIso, '—');
              const endStr   = formatShiftTime(endIso, '—');
              const hours    = calcHours(shift);
              const { day, dayOfWeek } = formatDay(shift.date);
              return (
                <div
                  key={shift.id}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3"
                  style={{ background: '#1A1D26', border: '1px solid #232638' }}
                >
                  {/* День */}
                  <div className="text-center w-10 flex-shrink-0">
                    <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{day}</p>
                    <p style={{ fontSize: 11, color: '#4B4F63' }}>{dayOfWeek}</p>
                  </div>

                  <div style={{ width: 1, height: 32, background: '#232638', flexShrink: 0 }} />

                  {/* Время */}
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Clock size={12} color="#4B4F63" />
                      <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>
                        {startStr} — {endStr}
                      </span>
                    </div>
                    <StatusLabel status={ds} />
                  </div>

                  {/* Часы */}
                  <div className="text-right flex-shrink-0">
                    <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
                      {hours > 0 ? `${hours}ч` : '—'}
                    </p>
                  </div>

                  {/* Иконка */}
                  <StatusIcon status={ds} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default History;
