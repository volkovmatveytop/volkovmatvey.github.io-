// M-04 · Формирование смены · P1
import React, { useState } from 'react';
import { ArrowLeft, Plus, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const ALL_WORKERS = [
  { id: '1', name: 'Петров Виктор А.',  grade: 4, level: 'A', personality: 'Производитель', available: true  },
  { id: '2', name: 'Громов Денис С.',   grade: 3, level: 'C', personality: 'Исполнитель',   available: true  },
  { id: '3', name: 'Сидоров Иван П.',   grade: 4, level: 'B', personality: 'Аналитик',      available: true  },
  { id: '4', name: 'Белов Артём К.',    grade: 3, level: 'C', personality: 'Коммуникатор',  available: false },
  { id: '5', name: 'Козлов Михаил Н.',  grade: 5, level: 'A', personality: 'Лидер',         available: true  },
  { id: '6', name: 'Орлов Павел Р.',    grade: 2, level: 'D', personality: 'Исполнитель',   available: true  },
  { id: '7', name: 'Волков Сергей А.',  grade: 4, level: 'B', personality: 'Аналитик',      available: true  },
  { id: '8', name: 'Морозов Игорь В.',  grade: 3, level: 'B', personality: 'Производитель', available: false },
  { id: '9', name: 'Фёдоров Олег Д.',   grade: 4, level: 'A', personality: 'Лидер',         available: true  },
];

const AI_SUGGESTION = ['1', '3', '5', '7', '9']; // ИИ-рекомендация: ID рабочих
const LEVEL_COLOR: Record<string, string> = { A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A' };

interface ManagerFormationProps {
  onBack: () => void;
}

const ManagerFormation = ({ onBack }: ManagerFormationProps) => {
  const [shift, setShift] = useState<string[]>([]);
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [showAI, setShowAI] = useState(false);
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };

  const available = ALL_WORKERS.filter(w => {
    if (!w.available) return false;
    if (filterGrade !== 'all' && String(w.grade) !== filterGrade) return false;
    return !shift.includes(w.id);
  });

  const inShift = ALL_WORKERS.filter(w => shift.includes(w.id));

  const applyAI = () => {
    setShift(AI_SUGGESTION);
    setShowAI(true);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Формирование смены</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>Завтра, среда 25 октября</p>
            </div>
          </div>
          <button onClick={applyAI}
            className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 44, background: showAI ? '#1D9E75' : '#1A1D26', border: `1px solid ${showAI ? '#1D9E75' : '#232638'}`, fontSize: 14, fontWeight: 600, color: showAI ? '#FFFFFF' : '#F97316', cursor: 'pointer' }}>
            <Sparkles size={16} />
            {showAI ? '✓ Применено' : 'Оптимальный состав (ИИ)'}
          </button>
        </div>

        {showAI && (
          <div className="mb-6 rounded-2xl p-4 flex items-start gap-3"
            style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.2)' }}>
            <Sparkles size={16} color="#F97316" style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#F97316', marginBottom: 2 }}>ИИ-рекомендация применена</p>
              <p style={{ fontSize: 13, color: '#8B8FA8' }}>Выбраны рабочие с хорошей совместимостью типов личности, все разряды покрыты (2–5). Баланс Производители/Аналитики/Лидеры оптимален для ночной смены.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          {/* Доступные рабочие */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p style={{ fontSize: 14, fontWeight: 600, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Доступны ({available.length})
              </p>
              <div className="flex gap-1">
                {['all', '2', '3', '4', '5'].map(g => (
                  <button key={g} onClick={() => setFilterGrade(g)}
                    className="px-2.5 py-1 rounded-lg"
                    style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none', color: filterGrade === g ? '#FFFFFF' : '#8B8FA8', background: filterGrade === g ? '#F97316' : '#1A1D26' }}>
                    {g === 'all' ? 'Все' : `${g}р`}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              {available.length === 0 ? (
                <div className="py-8 text-center">
                  <p style={{ fontSize: 13, color: '#4B4F63' }}>Все доступные добавлены</p>
                </div>
              ) : available.map((w, i) => {
                const lc = LEVEL_COLOR[w.level];
                return (
                  <div key={w.id} className="flex items-center gap-3 px-4 py-3"
                    style={{ borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${lc}18`, fontSize: 11, fontWeight: 700, color: lc }}>
                      {w.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p style={{ fontSize: 13, fontWeight: 500, color: '#E2E4EC' }}>{w.name}</p>
                      <div className="flex gap-1.5 mt-0.5">
                        <span style={{ fontSize: 10, color: '#F97316' }}>{w.grade}р</span>
                        <span style={{ fontSize: 10, color: lc, fontWeight: 700 }}>{w.level}</span>
                        <span style={{ fontSize: 10, color: '#4B4F63' }}>{w.personality}</span>
                      </div>
                    </div>
                    <button onClick={() => setShift(prev => [...prev, w.id])}
                      className="w-8 h-8 flex items-center justify-center rounded-lg"
                      style={{ background: 'rgba(249,115,22,0.1)', border: 'none', cursor: 'pointer' }}>
                      <Plus size={14} color="#F97316" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Состав смены */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p style={{ fontSize: 14, fontWeight: 600, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Состав смены ({inShift.length})
              </p>
              {inShift.length > 0 && (
                <button onClick={() => setShift([])}
                  style={{ fontSize: 12, color: '#E24B4A', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Очистить
                </button>
              )}
            </div>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638', minHeight: 120 }}>
              {inShift.length === 0 ? (
                <div className="py-12 text-center">
                  <Plus size={24} color="#232638" style={{ margin: '0 auto 8px' }} />
                  <p style={{ fontSize: 13, color: '#4B4F63' }}>Добавьте рабочих из левого списка</p>
                </div>
              ) : inShift.map((w, i) => {
                const lc = LEVEL_COLOR[w.level];
                const isAI = AI_SUGGESTION.includes(w.id) && showAI;
                return (
                  <div key={w.id} className="flex items-center gap-3 px-4 py-3"
                    style={{ borderTop: i > 0 ? '1px solid #232638' : 'none', background: isAI ? 'rgba(249,115,22,0.03)' : 'transparent' }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${lc}18`, fontSize: 11, fontWeight: 700, color: lc }}>
                      {w.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p style={{ fontSize: 13, fontWeight: 500, color: '#E2E4EC' }}>{w.name}</p>
                        {isAI && <Sparkles size={11} color="#F97316" />}
                      </div>
                      <div className="flex gap-1.5 mt-0.5">
                        <span style={{ fontSize: 10, color: '#F97316' }}>{w.grade}р</span>
                        <span style={{ fontSize: 10, color: lc, fontWeight: 700 }}>{w.level}</span>
                      </div>
                    </div>
                    <button onClick={() => setShift(prev => prev.filter(id => id !== w.id))}
                      className="w-8 h-8 flex items-center justify-center rounded-lg"
                      style={{ background: '#232638', border: 'none', cursor: 'pointer' }}>
                      <X size={14} color="#4B4F63" />
                    </button>
                  </div>
                );
              })}
            </div>

            {inShift.length > 0 && (
              <button className="w-full flex items-center justify-center gap-2 mt-3 rounded-xl"
                style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                <CheckCircle2 size={16} />
                Сохранить состав смены
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerFormation;
