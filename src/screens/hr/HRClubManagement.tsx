// HM-06 · Управление клубами (HR) · P3
import React, { useState } from 'react';
import { Users, Activity, CheckCircle2, XCircle, Clock, Coins, Search, ChevronDown } from 'lucide-react';
import HRSidebar from '../../components/layout/HRSidebar';
import { Screen } from '../../types';

interface HRClubManagementProps {
  onNavigate: (s: Screen) => void;
}

type ClubStatus = 'active' | 'moderation' | 'blocked';

interface ManagedClub {
  id: string;
  name: string;
  category: string;
  cover: string;
  members: number;
  activity: number; // посты/мес
  budget: number;   // ISN выделено
  creator: string;
  created: string;
  status: ClubStatus;
}

// TODO: заменить на API
const CLUBS: ManagedClub[] = [
  {
    id: 'c1', name: 'Рыбалка и отдых',       category: 'Хобби',      cover: '🎣',
    members: 47, activity: 28, budget: 500, creator: 'Иванов В.', created: '12 янв 2026', status: 'active',
  },
  {
    id: 'c2', name: 'Автомобилисты цеха',     category: 'Транспорт',  cover: '🚗',
    members: 31, activity: 15, budget: 0,   creator: 'Смирнов А.', created: '3 фев 2026', status: 'active',
  },
  {
    id: 'c3', name: 'Спорт и здоровье',       category: 'Спорт',      cover: '💪',
    members: 89, activity: 52, budget: 1200, creator: 'Козлов Н.', created: '20 дек 2025', status: 'active',
  },
  {
    id: 'c4', name: 'Книжный клуб',           category: 'Хобби',      cover: '📚',
    members: 12, activity: 4,  budget: 0,   creator: 'Новикова М.', created: '15 апр 2026', status: 'moderation',
  },
  {
    id: 'c5', name: 'Молодые специалисты',    category: 'Профессия',  cover: '⭐',
    members: 22, activity: 8,  budget: 300, creator: 'Попов Д.', created: '10 мар 2026', status: 'active',
  },
  {
    id: 'c6', name: 'Дискуссионный клуб',     category: 'Другое',     cover: '💬',
    members: 5,  activity: 0,  budget: 0,   creator: 'Лебедев Р.', created: '1 мая 2026', status: 'moderation',
  },
];

const STATUS_CONFIG: Record<ClubStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  active:     { label: 'Активный',       color: '#1D9E75', bg: 'rgba(29,158,117,0.1)', icon: <CheckCircle2 size={13} color="#1D9E75" /> },
  moderation: { label: 'На модерации',   color: '#EF9F27', bg: 'rgba(239,159,39,0.1)', icon: <Clock size={13} color="#EF9F27" /> },
  blocked:    { label: 'Заблокирован',   color: '#E24B4A', bg: 'rgba(226,75,74,0.1)',  icon: <XCircle size={13} color="#E24B4A" /> },
};

const HRClubManagement = ({ onNavigate }: HRClubManagementProps) => {
  const [clubs, setClubs] = useState(CLUBS);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<ClubStatus | 'all'>('all');
  const [editBudgetId, setEditBudgetId] = useState<string | null>(null);
  const [budgetInputs, setBudgetInputs] = useState<Record<string, string>>({});

  const filtered = clubs.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const approve = (id: string) => {
    setClubs(prev => prev.map(c => c.id === id ? { ...c, status: 'active' } : c));
  };

  const block = (id: string) => {
    setClubs(prev => prev.map(c => c.id === id ? { ...c, status: 'blocked' } : c));
  };

  const unblock = (id: string) => {
    setClubs(prev => prev.map(c => c.id === id ? { ...c, status: 'active' } : c));
  };

  const saveBudget = (id: string) => {
    const value = parseInt(budgetInputs[id] ?? '0', 10) || 0;
    setClubs(prev => prev.map(c => c.id === id ? { ...c, budget: value } : c));
    setEditBudgetId(null);
  };

  const totals = {
    active: clubs.filter(c => c.status === 'active').length,
    moderation: clubs.filter(c => c.status === 'moderation').length,
    budget: clubs.reduce((sum, c) => sum + c.budget, 0),
    members: clubs.filter(c => c.status === 'active').reduce((sum, c) => sum + c.members, 0),
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-initiatives" onNavigate={onNavigate} />

      <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        {/* Заголовок */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 800, margin: 0 }}>Управление клубами</h1>
          <p style={{ color: '#8B8FA8', fontSize: 14, margin: '4px 0 0' }}>
            Модерация, бюджеты и статистика клубов предприятия
          </p>
        </div>

        {/* Сводные карточки */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {[
            { label: 'Активных клубов', value: totals.active,     color: '#1D9E75', icon: <CheckCircle2 size={18} /> },
            { label: 'На модерации',    value: totals.moderation, color: '#EF9F27', icon: <Clock size={18} /> },
            { label: 'Участников всего',value: totals.members,    color: '#378ADD', icon: <Users size={18} /> },
            { label: 'Бюджет (ISN)',    value: totals.budget,     color: '#F97316', icon: <Coins size={18} /> },
          ].map(({ label, value, color, icon }) => (
            <div
              key={label}
              style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '16px' }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                <span style={{ color: '#8B8FA8', fontSize: 12 }}>{label}</span>
                <div style={{ color }}>{icon}</div>
              </div>
              <div style={{ color: '#fff', fontSize: 26, fontWeight: 900 }}>{value.toLocaleString()}</div>
            </div>
          ))}
        </div>

        {/* Фильтры */}
        <div className="flex items-center gap-3" style={{ marginBottom: 20 }}>
          {/* Поиск */}
          <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
            <Search size={14} color="#4B4F63" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Поиск по названию..."
              style={{
                width: '100%',
                height: 40,
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 10,
                padding: '0 14px 0 34px',
                color: '#fff',
                fontSize: 13,
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
          {/* Фильтр статуса */}
          <div style={{ position: 'relative' }}>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as ClubStatus | 'all')}
              style={{
                height: 40,
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 10,
                padding: '0 32px 0 14px',
                color: '#fff',
                fontSize: 13,
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                appearance: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="all">Все статусы</option>
              <option value="active">Активные</option>
              <option value="moderation">На модерации</option>
              <option value="blocked">Заблокированные</option>
            </select>
            <ChevronDown size={14} color="#4B4F63" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>

        {/* Таблица */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {/* Заголовок таблицы */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 120px 80px 80px 140px 160px 180px',
              gap: 0,
              padding: '12px 20px',
              borderBottom: '1px solid #232638',
            }}
          >
            {['Клуб', 'Статус', 'Участники', 'Активность', 'Бюджет (ISN)', 'Создан', 'Действия'].map(col => (
              <span key={col} style={{ color: '#4B4F63', fontSize: 11, fontWeight: 700, letterSpacing: '0.04em' }}>
                {col.toUpperCase()}
              </span>
            ))}
          </div>

          {/* Строки */}
          {filtered.map(club => {
            const cfg = STATUS_CONFIG[club.status];
            const isEditingBudget = editBudgetId === club.id;
            return (
              <div
                key={club.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 120px 80px 80px 140px 160px 180px',
                  gap: 0,
                  padding: '14px 20px',
                  borderBottom: '1px solid #232638',
                  alignItems: 'center',
                }}
              >
                {/* Клуб */}
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{club.cover}</span>
                  <div>
                    <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{club.name}</div>
                    <div style={{ color: '#4B4F63', fontSize: 11 }}>{club.category} · {club.creator}</div>
                  </div>
                </div>

                {/* Статус */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    background: cfg.bg,
                    color: cfg.color,
                    borderRadius: 6,
                    padding: '3px 8px',
                    fontSize: 11,
                    fontWeight: 700,
                    width: 'fit-content',
                  }}
                >
                  {cfg.icon}
                  {cfg.label}
                </div>

                {/* Участники */}
                <div className="flex items-center gap-1">
                  <Users size={12} color="#4B4F63" />
                  <span style={{ color: '#E2E4EC', fontSize: 13 }}>{club.members}</span>
                </div>

                {/* Активность */}
                <div className="flex items-center gap-1">
                  <Activity size={12} color="#4B4F63" />
                  <span style={{ color: '#E2E4EC', fontSize: 13 }}>{club.activity}/мес</span>
                </div>

                {/* Бюджет */}
                <div>
                  {isEditingBudget ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={budgetInputs[club.id] ?? String(club.budget)}
                        onChange={e => setBudgetInputs(prev => ({ ...prev, [club.id]: e.target.value }))}
                        onKeyDown={e => { if (e.key === 'Enter') saveBudget(club.id); if (e.key === 'Escape') setEditBudgetId(null); }}
                        autoFocus
                        style={{
                          width: 80,
                          height: 30,
                          background: '#232638',
                          border: '1px solid rgba(249,115,22,0.4)',
                          borderRadius: 6,
                          padding: '0 8px',
                          color: '#fff',
                          fontSize: 12,
                          fontFamily: 'Inter, sans-serif',
                          outline: 'none',
                        }}
                      />
                      <button
                        onClick={() => saveBudget(club.id)}
                        style={{
                          background: '#F97316',
                          border: 'none',
                          borderRadius: 6,
                          padding: '4px 8px',
                          color: '#fff',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        ✓
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setEditBudgetId(club.id); setBudgetInputs(prev => ({ ...prev, [club.id]: String(club.budget) })); }}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        textAlign: 'left',
                      }}
                    >
                      <div className="flex items-center gap-1">
                        <Coins size={12} color={club.budget > 0 ? '#F97316' : '#4B4F63'} />
                        <span style={{ color: club.budget > 0 ? '#F97316' : '#4B4F63', fontSize: 13, fontWeight: club.budget > 0 ? 700 : 400 }}>
                          {club.budget > 0 ? club.budget : '—'}
                        </span>
                        <span style={{ color: '#232638', fontSize: 10 }}>✎</span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Дата создания */}
                <span style={{ color: '#4B4F63', fontSize: 12 }}>{club.created}</span>

                {/* Действия */}
                <div className="flex items-center gap-2">
                  {club.status === 'moderation' && (
                    <>
                      <button
                        onClick={() => approve(club.id)}
                        style={{
                          height: 30,
                          padding: '0 10px',
                          borderRadius: 6,
                          background: 'rgba(29,158,117,0.1)',
                          border: '1px solid rgba(29,158,117,0.3)',
                          color: '#1D9E75',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        ✓ Одобрить
                      </button>
                      <button
                        onClick={() => block(club.id)}
                        style={{
                          height: 30,
                          padding: '0 10px',
                          borderRadius: 6,
                          background: 'rgba(226,75,74,0.1)',
                          border: '1px solid rgba(226,75,74,0.3)',
                          color: '#E24B4A',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        ✕ Отклонить
                      </button>
                    </>
                  )}
                  {club.status === 'active' && (
                    <button
                      onClick={() => block(club.id)}
                      style={{
                        height: 30,
                        padding: '0 10px',
                        borderRadius: 6,
                        background: 'transparent',
                        border: '1px solid #232638',
                        color: '#8B8FA8',
                        fontSize: 11,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Заблокировать
                    </button>
                  )}
                  {club.status === 'blocked' && (
                    <button
                      onClick={() => unblock(club.id)}
                      style={{
                        height: 30,
                        padding: '0 10px',
                        borderRadius: 6,
                        background: 'rgba(55,138,221,0.1)',
                        border: '1px solid rgba(55,138,221,0.3)',
                        color: '#378ADD',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Разблокировать
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: '#4B4F63', fontSize: 14 }}>
              Клубы не найдены
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HRClubManagement;
