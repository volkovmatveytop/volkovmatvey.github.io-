// H-02 · Список сотрудников · P1
import React, { useState } from 'react';
import { ArrowLeft, Search, Download, ChevronUp, ChevronDown } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const EMPLOYEES = [
  { id: '1',  name: 'Петров Виктор А.',   shop: 'Цех №4',  grade: 4, level: 'A', lastActive: 'Сегодня, 08:00',  personality: 'Производитель', risk: false },
  { id: '2',  name: 'Громов Денис С.',     shop: 'Цех №4',  grade: 3, level: 'C', lastActive: 'Вчера, 19:45',   personality: 'Исполнитель',   risk: true  },
  { id: '3',  name: 'Сидоров Иван П.',     shop: 'Цех №4',  grade: 4, level: 'B', lastActive: 'Сегодня, 07:58', personality: 'Аналитик',      risk: false },
  { id: '4',  name: 'Белов Артём К.',      shop: 'Цех №2',  grade: 3, level: 'C', lastActive: 'Сегодня, 08:01', personality: 'Коммуникатор',  risk: false },
  { id: '5',  name: 'Козлов Михаил Н.',    shop: 'Цех №1',  grade: 5, level: 'A', lastActive: 'Сегодня, 07:55', personality: 'Лидер',         risk: false },
  { id: '6',  name: 'Орлов Павел Р.',      shop: 'Цех №3',  grade: 2, level: 'D', lastActive: '3 дня назад',    personality: 'Исполнитель',   risk: true  },
  { id: '7',  name: 'Волков Сергей А.',    shop: 'Цех №4',  grade: 4, level: 'B', lastActive: 'Сегодня, 08:04', personality: 'Аналитик',      risk: false },
  { id: '8',  name: 'Морозов Игорь В.',    shop: 'Цех №2',  grade: 3, level: 'B', lastActive: 'Сегодня, 08:10', personality: 'Производитель', risk: false },
  { id: '9',  name: 'Фёдоров Олег Д.',     shop: 'Цех №1',  grade: 4, level: 'A', lastActive: 'Сегодня, 07:59', personality: 'Лидер',         risk: false },
  { id: '10', name: 'Иванов Алексей В.',   shop: 'Цех №3',  grade: 3, level: 'C', lastActive: '5 дней назад',   personality: 'Коммуникатор',  risk: true  },
  { id: '11', name: 'Кузнецов Данила М.',  shop: 'Цех №2',  grade: 5, level: 'A', lastActive: 'Сегодня, 08:02', personality: 'Лидер',         risk: false },
  { id: '12', name: 'Новиков Артём Р.',    shop: 'Цех №4',  grade: 2, level: 'D', lastActive: '2 недели назад', personality: 'Исполнитель',   risk: true  },
];

const LEVEL_COLOR: Record<string, string> = { A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A' };
const SHOPS = ['Все', 'Цех №1', 'Цех №2', 'Цех №3', 'Цех №4'];
const GRADES = ['Все', '2', '3', '4', '5'];
const LEVELS = ['Все', 'A', 'B', 'C', 'D'];
const PAGE_SIZE = 10;

interface HREmployeesProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const HREmployees = ({ onBack, onNavigate }: HREmployeesProps) => {
  const [search, setSearch]     = useState('');
  const [shop, setShop]         = useState('Все');
  const [grade, setGrade]       = useState('Все');
  const [level, setLevel]       = useState('Все');
  const [page, setPage]         = useState(1);
  const [sortKey, setSortKey]   = useState<string>('name');
  const [sortAsc, setSortAsc]   = useState(true);

  const nav = (s: Screen) => onNavigate(s);

  const handleSort = (key: string) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const filtered = EMPLOYEES
    .filter(e => {
      if (shop !== 'Все' && e.shop !== shop) return false;
      if (grade !== 'Все' && String(e.grade) !== grade) return false;
      if (level !== 'Все' && e.level !== level) return false;
      if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      const av = (a as Record<string, string | number | boolean>)[sortKey];
      const bv = (b as Record<string, string | number | boolean>)[sortKey];
      if (av < bv) return sortAsc ? -1 : 1;
      if (av > bv) return sortAsc ? 1 : -1;
      return 0;
    });

  const total = filtered.length;
  const pages = Math.ceil(total / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const SortIcon = ({ k }: { k: string }) => (
    <span style={{ marginLeft: 4, opacity: sortKey === k ? 1 : 0.3 }}>
      {sortKey === k && !sortAsc ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
    </span>
  );

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-employees" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Сотрудники</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>{EMPLOYEES.length} рабочих в базе</p>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 44, background: '#1A1D26', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}
          >
            <Download size={16} />
            Экспорт Excel
          </button>
        </div>

        {/* Поиск + фильтры */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-2 rounded-xl px-3 flex-1" style={{ background: '#1A1D26', border: '1px solid #232638', height: 40, minWidth: 220 }}>
            <Search size={14} color="#4B4F63" />
            <input
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Поиск по ФИО..."
              className="outline-none bg-transparent flex-1"
              style={{ fontSize: 13, color: '#FFFFFF', border: 'none' }}
            />
          </div>
          {/* Цех */}
          <select value={shop} onChange={e => { setShop(e.target.value); setPage(1); }}
            className="rounded-xl px-3 outline-none"
            style={{ height: 40, background: '#1A1D26', border: '1px solid #232638', color: '#8B8FA8', fontSize: 13, cursor: 'pointer' }}>
            {SHOPS.map(s => <option key={s} value={s}>{s === 'Все' ? 'Все цеха' : s}</option>)}
          </select>
          {/* Разряд */}
          <select value={grade} onChange={e => { setGrade(e.target.value); setPage(1); }}
            className="rounded-xl px-3 outline-none"
            style={{ height: 40, background: '#1A1D26', border: '1px solid #232638', color: '#8B8FA8', fontSize: 13, cursor: 'pointer' }}>
            {GRADES.map(g => <option key={g} value={g}>{g === 'Все' ? 'Все разряды' : `${g} разряд`}</option>)}
          </select>
          {/* Уровень */}
          <div className="flex gap-1">
            {LEVELS.map(l => (
              <button key={l} onClick={() => { setLevel(l); setPage(1); }}
                className="px-3 py-1.5 rounded-xl"
                style={{
                  fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                  color: level === l ? '#FFFFFF' : (l !== 'Все' ? LEVEL_COLOR[l] : '#8B8FA8'),
                  background: level === l ? (l !== 'Все' ? LEVEL_COLOR[l] : '#F97316') : '#1A1D26',
                }}>
                {l === 'Все' ? 'Все' : l}
              </button>
            ))}
          </div>
        </div>

        {/* Таблица */}
        <div className="rounded-2xl overflow-hidden mb-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          {/* Заголовок */}
          <div className="grid px-6 py-3 border-b" style={{
            gridTemplateColumns: '1.8fr 100px 80px 80px 160px 130px 40px',
            borderColor: '#232638', background: '#13151C',
          }}>
            {[
              { k: 'name',        label: 'Имя'                },
              { k: 'shop',        label: 'Цех'                },
              { k: 'grade',       label: 'Разряд'             },
              { k: 'level',       label: 'Уровень'            },
              { k: 'lastActive',  label: 'Последняя активность' },
              { k: 'personality', label: 'Тип личности'       },
              { k: null,          label: ''                   },
            ].map((h, i) => (
              <button
                key={i}
                onClick={() => h.k && handleSort(h.k)}
                style={{
                  background: 'none', border: 'none', cursor: h.k ? 'pointer' : 'default',
                  fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase',
                  letterSpacing: 0.8, textAlign: 'left', display: 'flex', alignItems: 'center',
                }}
              >
                {h.label}{h.k && <SortIcon k={h.k} />}
              </button>
            ))}
          </div>

          {/* Строки */}
          {visible.map((emp, i) => (
            <div key={emp.id} className="grid px-6 py-3 items-center"
              onClick={() => onNavigate('hr-employee-profile')}
              style={{
                gridTemplateColumns: '1.8fr 100px 80px 80px 160px 130px 40px',
                borderTop: i > 0 ? '1px solid #232638' : 'none',
                cursor: 'pointer',
              }}>
              {/* Имя */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${LEVEL_COLOR[emp.level]}18`, fontSize: 10, fontWeight: 700, color: LEVEL_COLOR[emp.level] }}>
                  {emp.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <p style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>{emp.name}</p>
                  {emp.risk && <p style={{ fontSize: 11, color: '#E24B4A' }}>⚠ Риск ухода</p>}
                </div>
              </div>
              <span style={{ fontSize: 13, color: '#8B8FA8' }}>{emp.shop}</span>
              <span style={{ fontSize: 13, color: '#8B8FA8' }}>{emp.grade} разр.</span>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg"
                style={{ fontSize: 13, fontWeight: 700, color: LEVEL_COLOR[emp.level], background: `${LEVEL_COLOR[emp.level]}18` }}>
                {emp.level}
              </span>
              <span style={{ fontSize: 12, color: '#4B4F63' }}>{emp.lastActive}</span>
              <span className="px-2 py-1 rounded-md"
                style={{ fontSize: 11, color: '#8B8FA8', background: '#232638', display: 'inline-block' }}>
                {emp.personality}
              </span>
              <button style={{ background: 'none', border: 'none', color: '#4B4F63', cursor: 'pointer', fontSize: 18 }}>›</button>
            </div>
          ))}
        </div>

        {/* Пагинация */}
        <div className="flex items-center justify-between">
          <p style={{ fontSize: 13, color: '#4B4F63' }}>
            Показано {Math.min((page - 1) * PAGE_SIZE + 1, total)}–{Math.min(page * PAGE_SIZE, total)} из {total}
          </p>
          <div className="flex gap-1">
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className="w-8 h-8 rounded-lg"
                style={{
                  fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                  color: page === p ? '#FFFFFF' : '#8B8FA8',
                  background: page === p ? '#F97316' : '#1A1D26',
                }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HREmployees;
