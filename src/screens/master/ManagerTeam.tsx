// M-07 · Моя бригада · P1
import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, ClipboardList, ExternalLink } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const WORKERS = [
  { id: '1', name: 'Петров Виктор А.',  grade: 4, level: 'A', personality: 'Производитель', experience: '12 лет' },
  { id: '2', name: 'Громов Денис С.',   grade: 3, level: 'C', personality: 'Исполнитель',   experience: '5 лет'  },
  { id: '3', name: 'Сидоров Иван П.',   grade: 4, level: 'B', personality: 'Аналитик',      experience: '8 лет'  },
  { id: '4', name: 'Белов Артём К.',    grade: 3, level: 'C', personality: 'Коммуникатор',  experience: '3 года' },
  { id: '5', name: 'Козлов Михаил Н.',  grade: 5, level: 'A', personality: 'Лидер',         experience: '15 лет' },
  { id: '6', name: 'Орлов Павел Р.',    grade: 2, level: 'D', personality: 'Исполнитель',   experience: '1 год'  },
  { id: '7', name: 'Волков Сергей А.',  grade: 4, level: 'B', personality: 'Аналитик',      experience: '7 лет'  },
  { id: '8', name: 'Морозов Игорь В.',  grade: 3, level: 'B', personality: 'Производитель', experience: '4 года' },
  { id: '9', name: 'Фёдоров Олег Д.',   grade: 4, level: 'A', personality: 'Лидер',         experience: '10 лет' },
];

const LEVEL_COLOR: Record<string, string> = {
  A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A',
};

interface ManagerTeamProps {
  onBack: () => void;
  onNavigate?: (s: Screen) => void;
}

const ManagerTeam = ({ onBack, onNavigate }: ManagerTeamProps) => {
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [selected, setSelected] = useState<typeof WORKERS[0] | null>(null);

  const filtered = WORKERS.filter(w => {
    if (filterLevel !== 'all' && w.level !== filterLevel) return false;
    if (filterGrade !== 'all' && String(w.grade) !== filterGrade) return false;
    return true;
  });

  const nav = (s: Screen) => onNavigate ? onNavigate(s) : onBack();

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-team" onNavigate={nav} />

      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Моя бригада</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>{WORKERS.length} рабочих</p>
          </div>
        </div>

        {/* Фильтры */}
        <div className="flex gap-6 mb-6">
          <div>
            <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>Уровень</p>
            <div className="flex gap-2">
              {['all', 'A', 'B', 'C', 'D'].map(l => (
                <button key={l} onClick={() => setFilterLevel(l)}
                  className="px-3 py-1.5 rounded-xl"
                  style={{
                    fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                    color: filterLevel === l ? '#FFFFFF' : (l === 'all' ? '#8B8FA8' : LEVEL_COLOR[l] || '#8B8FA8'),
                    background: filterLevel === l ? (l === 'all' ? '#F97316' : LEVEL_COLOR[l]) : '#1A1D26',
                  }}>
                  {l === 'all' ? 'Все' : l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>Разряд</p>
            <div className="flex gap-2">
              {['all', '2', '3', '4', '5'].map(g => (
                <button key={g} onClick={() => setFilterGrade(g)}
                  className="px-3 py-1.5 rounded-xl"
                  style={{
                    fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                    color: filterGrade === g ? '#FFFFFF' : '#8B8FA8',
                    background: filterGrade === g ? '#F97316' : '#1A1D26',
                  }}>
                  {g === 'all' ? 'Все' : `${g} разр.`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Сетка */}
        <div className="grid grid-cols-3 gap-4">
          {filtered.map(w => {
            const lc = LEVEL_COLOR[w.level];
            return (
              <button key={w.id} onClick={() => setSelected(selected?.id === w.id ? null : w)}
                className="rounded-2xl p-5 text-left"
                style={{
                  background: '#1A1D26',
                  border: `1px solid ${selected?.id === w.id ? lc : '#232638'}`,
                  cursor: 'pointer',
                }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${lc}18`, fontSize: 16, fontWeight: 700, color: lc }}>
                    {w.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${lc}18`, fontSize: 20, fontWeight: 900, color: lc }}>
                    {w.level}
                  </div>
                </div>
                <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF', marginBottom: 6 }}>{w.name}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-md"
                    style={{ fontSize: 11, fontWeight: 600, color: '#F97316', background: 'rgba(249,115,22,0.1)' }}>
                    {w.grade} разряд
                  </span>
                  <span className="px-2 py-0.5 rounded-md"
                    style={{ fontSize: 11, color: '#8B8FA8', background: '#232638' }}>
                    {w.personality}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: '#4B4F63', marginTop: 8 }}>Стаж: {w.experience}</p>
              </button>
            );
          })}
        </div>
      </main>

      {/* Боковая панель профиля */}
      {selected && (
        <div className="w-72 border-l flex flex-col p-6"
          style={{ background: '#1A1D26', borderColor: '#232638', flexShrink: 0 }}>
          <div className="flex items-center justify-between mb-6">
            <p style={{ fontSize: 14, fontWeight: 600, color: '#8B8FA8' }}>Профиль рабочего</p>
            <button onClick={() => setSelected(null)}
              style={{ background: 'none', border: 'none', color: '#4B4F63', cursor: 'pointer', fontSize: 22, lineHeight: 1 }}>
              ×
            </button>
          </div>

          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 mx-auto"
            style={{ background: `${LEVEL_COLOR[selected.level]}18`, fontSize: 20, fontWeight: 700, color: LEVEL_COLOR[selected.level] }}>
            {selected.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
          </div>
          <h3 className="text-center mb-1" style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
            {selected.name}
          </h3>
          <p className="text-center mb-5" style={{ fontSize: 13, color: '#8B8FA8' }}>
            {selected.grade} разряд · {selected.personality} · {selected.experience}
          </p>

          {/* Уровень */}
          <div className="flex flex-col items-center mb-4">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{ background: `${LEVEL_COLOR[selected.level]}18`, border: `2px solid ${LEVEL_COLOR[selected.level]}40` }}>
              <span style={{ fontSize: 44, fontWeight: 900, color: LEVEL_COLOR[selected.level] }}>
                {selected.level}
              </span>
            </div>
            <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 8 }}>* Числовой балл скрыт от мастера</p>
          </div>

          <div className="space-y-2 mt-auto pt-4">
            <button
              onClick={() => onNavigate?.('manager-worker-profile')}
              className="w-full rounded-xl flex items-center justify-center gap-2"
              style={{ height: 44, background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.3)', fontSize: 14, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
              <ExternalLink size={16} />
              Открыть профиль
            </button>
            <button className="w-full rounded-xl flex items-center justify-center gap-2"
              style={{ height: 44, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
              <MessageSquare size={16} />
              Написать сообщение
            </button>
            <button className="w-full rounded-xl flex items-center justify-center gap-2"
              style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
              <ClipboardList size={16} />
              Назначить задачу
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerTeam;
