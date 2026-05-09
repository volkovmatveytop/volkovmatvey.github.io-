// W-06 · Расчётный лист · P1
import React, { useState } from 'react';
import { ArrowLeft, Download, ChevronDown } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MONTHS = ['Апрель 2025', 'Март 2025', 'Февраль 2025'];

const PAY_DATA: Record<string, {
  total: number;
  accruals: { name: string; amount: number }[];
  deductions: { name: string; amount: number }[];
  history: { month: string; amount: number }[];
}> = {
  'Апрель 2025': {
    total: 48350,
    accruals: [
      { name: 'Оклад', amount: 38000 },
      { name: 'Надбавка за разряд', amount: 5500 },
      { name: 'Ночные смены (×2)', amount: 4850 },
    ],
    deductions: [
      { name: 'НДФЛ 13%', amount: 4960 },
      { name: 'Страховые взносы', amount: 4080 },
    ],
    history: [
      { month: 'Март 2025',    amount: 46200 },
      { month: 'Февраль 2025', amount: 44800 },
      { month: 'Январь 2025',  amount: 42100 },
    ],
  },
  'Март 2025': {
    total: 46200,
    accruals: [
      { name: 'Оклад', amount: 38000 },
      { name: 'Надбавка за разряд', amount: 5500 },
      { name: 'Праздничные смены', amount: 2700 },
    ],
    deductions: [
      { name: 'НДФЛ 13%', amount: 4748 },
      { name: 'Страховые взносы', amount: 3900 },
    ],
    history: [],
  },
  'Февраль 2025': {
    total: 44800,
    accruals: [
      { name: 'Оклад', amount: 38000 },
      { name: 'Надбавка за разряд', amount: 5500 },
      { name: 'Переработки', amount: 1300 },
    ],
    deductions: [
      { name: 'НДФЛ 13%', amount: 4580 },
      { name: 'Страховые взносы', amount: 3798 },
    ],
    history: [],
  },
};

interface PaySlipProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const PaySlip = ({ onBack, onNavigate }: PaySlipProps) => {
  const [selectedMonth, setSelectedMonth] = useState('Апрель 2025');
  const [showPicker, setShowPicker] = useState(false);
  const data = PAY_DATA[selectedMonth];

  const totalAccruals   = data.accruals.reduce((s, r) => s + r.amount, 0);
  const totalDeductions = data.deductions.reduce((s, r) => s + r.amount, 0);

  const fmt = (n: number) => n.toLocaleString('ru') + ' ₽';

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center justify-between px-5 pt-14 pb-5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <ArrowLeft size={20} color="#E2E4EC" />
          </button>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Расчётный лист</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <Download size={18} color="#F97316" />
        </button>
      </div>

      {/* Выбор месяца */}
      <div className="px-5 mb-4">
        <button onClick={() => setShowPicker(p => !p)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
          {selectedMonth}
          <ChevronDown size={14} color="#8B8FA8" style={{ transform: showPicker ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
        </button>
        {showPicker && (
          <div className="mt-2 rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            {MONTHS.map(m => (
              <button key={m} onClick={() => { setSelectedMonth(m); setShowPicker(false); }}
                className="w-full text-left px-4 py-3"
                style={{ background: m === selectedMonth ? 'rgba(249,115,22,0.08)' : 'none', border: 'none', fontSize: 14, color: m === selectedMonth ? '#F97316' : '#E2E4EC', cursor: 'pointer' }}>
                {m}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Итоговая сумма */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl p-5 text-center" style={{ background: '#13151C', border: '1px solid #232638' }}>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            К выплате за {selectedMonth}
          </p>
          <p style={{ fontSize: 40, fontWeight: 900, color: '#F97316', lineHeight: 1 }}>
            {fmt(data.total)}
          </p>
        </div>
      </div>

      {/* Начисления */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <div className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: '1px solid #232638' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Начисления
            </p>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#1D9E75' }}>{fmt(totalAccruals)}</p>
          </div>
          {data.accruals.map((r, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: i < data.accruals.length - 1 ? '1px solid #0F1119' : 'none' }}>
              <span style={{ fontSize: 14, color: '#E2E4EC' }}>{r.name}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#1D9E75' }}>+{fmt(r.amount)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Удержания */}
      <div className="px-5 mb-4">
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <div className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: '1px solid #232638' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Удержания
            </p>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#E24B4A' }}>–{fmt(totalDeductions)}</p>
          </div>
          {data.deductions.map((r, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: i < data.deductions.length - 1 ? '1px solid #0F1119' : 'none' }}>
              <span style={{ fontSize: 14, color: '#E2E4EC' }}>{r.name}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#E24B4A' }}>–{fmt(r.amount)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* История выплат */}
      {data.history.length > 0 && (
        <div className="px-5">
          <p style={{ fontSize: 12, fontWeight: 700, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
            История выплат
          </p>
          <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            {data.history.map((h, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3.5"
                style={{ borderBottom: i < data.history.length - 1 ? '1px solid #0F1119' : 'none' }}>
                <span style={{ fontSize: 14, color: '#8B8FA8' }}>{h.month}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#E2E4EC' }}>{fmt(h.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};

export default PaySlip;
