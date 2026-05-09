// HM-08 · Настройки геймификации · P2
import React, { useState } from 'react';
import { ArrowLeft, Coins, Gift, Sliders, Trophy, Edit2, Eye, EyeOff, Plus, Check, ToggleLeft, ToggleRight } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
interface AccrualRow {
  id: string;
  action: string;
  coins: number;
  editing: boolean;
}

interface RewardCard {
  id: string;
  name: string;
  category: string;
  price: number;
  visible: boolean;
}

const INITIAL_ACCRUALS: AccrualRow[] = [
  { id: '1', action: 'Завершить курс',           coins: 150, editing: false },
  { id: '2', action: 'Пройти тест на 100%',       coins: 50,  editing: false },
  { id: '3', action: 'Выполнить задачу вовремя',  coins: 30,  editing: false },
  { id: '4', action: 'Выход без опозданий (7 дней подряд)', coins: 100, editing: false },
  { id: '5', action: 'Прочитать новость',          coins: 5,   editing: false },
  { id: '6', action: 'Повысить разряд',            coins: 500, editing: false },
  { id: '7', action: 'Одобрена инициатива',        coins: 300, editing: false },
  { id: '8', action: 'Приветствие при входе (СКУД)', coins: 10, editing: false },
];

const INITIAL_REWARDS: RewardCard[] = [
  { id: '1', name: 'Чай / Кофе',             category: 'Буфет',        price: 50,   visible: true },
  { id: '2', name: 'Ланч в столовой',         category: 'Буфет',        price: 200,  visible: true },
  { id: '3', name: 'День удалённой работы',   category: 'Привилегии',   price: 500,  visible: true },
  { id: '4', name: 'Доп. выходной',           category: 'Привилегии',   price: 1200, visible: true },
  { id: '5', name: 'Фирменный мерч',          category: 'Подарки',      price: 800,  visible: false },
  { id: '6', name: 'Сертификат магазина',     category: 'Подарки',      price: 2000, visible: true },
];

interface HRGamificationSettingsProps {
  onBack: () => void;
}

const HRGamificationSettings = ({ onBack }: HRGamificationSettingsProps) => {
  const [accruals, setAccruals] = useState<AccrualRow[]>(INITIAL_ACCRUALS);
  const [rewards, setRewards]   = useState<RewardCard[]>(INITIAL_REWARDS);
  const [rentCourse, setRentCourse]   = useState(80);
  const [rentRank, setRentRank]       = useState(120);
  const [tourEnabled, setTourEnabled] = useState(true);
  const [tourFreq, setTourFreq]       = useState<'monthly' | 'quarterly'>('monthly');
  const [saved, setSaved] = useState(false);

  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const startEdit = (id: string) =>
    setAccruals(prev => prev.map(r => ({ ...r, editing: r.id === id })));

  const updateCoins = (id: string, val: string) => {
    const n = parseInt(val);
    if (!isNaN(n) && n >= 0)
      setAccruals(prev => prev.map(r => r.id === id ? { ...r, coins: n } : r));
  };

  const finishEdit = (id: string) =>
    setAccruals(prev => prev.map(r => r.id === id ? { ...r, editing: false } : r));

  const toggleReward = (id: string) =>
    setRewards(prev => prev.map(r => r.id === id ? { ...r, visible: !r.visible } : r));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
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
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Настройки геймификации</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Начисления ISN, магазин наград, рента, турниры</p>
            </div>
          </div>
          <button onClick={handleSave} className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 44, background: saved ? '#1D9E75' : '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer', transition: 'background 0.3s' }}>
            {saved ? <><Check size={16} /> Сохранено!</> : 'Сохранить изменения'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* ── Таблица начислений ── */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center gap-2 mb-4">
              <Coins size={16} color="#F97316" />
              <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Таблица начислений ISN</p>
            </div>
            <div className="space-y-1">
              {accruals.map(row => (
                <div key={row.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                  style={{ background: '#0F1119' }}>
                  <span style={{ fontSize: 13, color: '#E2E4EC', flex: 1 }}>{row.action}</span>
                  {row.editing ? (
                    <div className="flex items-center gap-2">
                      <input
                        autoFocus
                        type="number"
                        value={row.coins}
                        onChange={e => updateCoins(row.id, e.target.value)}
                        onBlur={() => finishEdit(row.id)}
                        onKeyDown={e => e.key === 'Enter' && finishEdit(row.id)}
                        className="rounded-lg px-2 text-center outline-none"
                        style={{ width: 64, height: 30, background: '#1A1D26', border: '1px solid #F97316', fontSize: 13, fontWeight: 700, color: '#F97316' }}
                      />
                      <span style={{ fontSize: 11, color: '#8B8FA8' }}>ISN</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>+{row.coins}</span>
                      <span style={{ fontSize: 11, color: '#4B4F63' }}>ISN</span>
                      <button onClick={() => startEdit(row.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
                        <Edit2 size={13} color="#4B4F63" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── Магазин наград ── */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Gift size={16} color="#F97316" />
                <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Магазин наград</p>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                style={{ background: 'rgba(249,115,22,0.1)', border: 'none', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                <Plus size={12} />
                Добавить
              </button>
            </div>
            <div className="space-y-2">
              {rewards.map(r => (
                <div key={r.id} className="flex items-center gap-3 px-3 py-3 rounded-xl"
                  style={{ background: '#0F1119', opacity: r.visible ? 1 : 0.5 }}>
                  <div className="flex-1">
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>{r.name}</p>
                    <p style={{ fontSize: 11, color: '#4B4F63' }}>{r.category}</p>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>{r.price} ✦</span>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => toggleReward(r.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
                      {r.visible
                        ? <Eye size={14} color="#8B8FA8" />
                        : <EyeOff size={14} color="#4B4F63" />
                      }
                    </button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
                      <Edit2 size={14} color="#4B4F63" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Параметры ренты ── */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center gap-2 mb-5">
              <Sliders size={16} color="#F97316" />
              <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Параметры ренты</p>
            </div>
            <div className="space-y-6">
              {/* Рента за курс */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span style={{ fontSize: 13, color: '#E2E4EC' }}>Рента за пройденный курс</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#F97316' }}>{rentCourse} ISN / мес</span>
                </div>
                <input type="range" min={0} max={300} step={10} value={rentCourse}
                  onChange={e => setRentCourse(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#F97316', cursor: 'pointer' }} />
                <div className="flex justify-between mt-1">
                  <span style={{ fontSize: 10, color: '#4B4F63' }}>0</span>
                  <span style={{ fontSize: 10, color: '#4B4F63' }}>300</span>
                </div>
              </div>
              {/* Рента за разряд */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span style={{ fontSize: 13, color: '#E2E4EC' }}>Рента за каждый разряд</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#F97316' }}>{rentRank} ISN / мес</span>
                </div>
                <input type="range" min={0} max={500} step={10} value={rentRank}
                  onChange={e => setRentRank(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#F97316', cursor: 'pointer' }} />
                <div className="flex justify-between mt-1">
                  <span style={{ fontSize: 10, color: '#4B4F63' }}>0</span>
                  <span style={{ fontSize: 10, color: '#4B4F63' }}>500</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Игра «Работай завод» ── */}
          <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
            <div className="flex items-center gap-2 mb-5">
              <Trophy size={16} color="#F97316" />
              <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Игра «Работай завод»</p>
            </div>

            {/* Переключатель турниров */}
            <div className="flex items-center justify-between px-4 py-3 rounded-xl mb-4"
              style={{ background: '#0F1119' }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>Межзаводские турниры</p>
                <p style={{ fontSize: 11, color: '#8B8FA8', marginTop: 2 }}>Соревнования с другими предприятиями платформы</p>
              </div>
              <button onClick={() => setTourEnabled(p => !p)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                {tourEnabled
                  ? <ToggleRight size={32} color="#F97316" />
                  : <ToggleLeft size={32} color="#4B4F63" />
                }
              </button>
            </div>

            {/* Частота */}
            {tourEnabled && (
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 10 }}>Частота турниров</p>
                <div className="grid grid-cols-2 gap-3">
                  {(['monthly', 'quarterly'] as const).map(f => (
                    <button key={f} onClick={() => setTourFreq(f)}
                      className="py-3 rounded-xl"
                      style={{
                        background: tourFreq === f ? 'rgba(249,115,22,0.12)' : '#0F1119',
                        border: `1px solid ${tourFreq === f ? '#F97316' : '#232638'}`,
                        fontSize: 13, fontWeight: 600,
                        color: tourFreq === f ? '#F97316' : '#8B8FA8',
                        cursor: 'pointer',
                      }}>
                      {f === 'monthly' ? 'Ежемесячно' : 'Ежеквартально'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!tourEnabled && (
              <div className="px-4 py-3 rounded-xl"
                style={{ background: 'rgba(226,75,74,0.06)', border: '1px solid rgba(226,75,74,0.2)' }}>
                <p style={{ fontSize: 12, color: '#E24B4A' }}>
                  Межзаводские турниры отключены. Участники соревнуются только внутри предприятия.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRGamificationSettings;
