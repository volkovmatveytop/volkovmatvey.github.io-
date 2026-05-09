// CL-01 · Список клубов · P3
import React, { useState } from 'react';
import { ArrowLeft, Plus, Users, Clock, ChevronRight, Search } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface ClubListProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onClub: (id: string) => void;
  onCreate: () => void;
}

type Tab = 'mine' | 'all';

interface Club {
  id: string;
  name: string;
  description: string;
  category: string;
  members: number;
  lastActivity: string;
  cover: string; // emoji or gradient key
  isMember: boolean;
  posts: number;
}

// TODO: заменить на API
const CLUBS: Club[] = [
  {
    id: 'c1',
    name: 'Рыбалка и отдых',
    description: 'Обсуждаем места, снасти, делимся уловом',
    category: 'Хобби',
    members: 47,
    lastActivity: '5 мин назад',
    cover: '🎣',
    isMember: true,
    posts: 234,
  },
  {
    id: 'c2',
    name: 'Автомобилисты цеха',
    description: 'Помощь с машинами, совместные поездки, советы',
    category: 'Транспорт',
    members: 31,
    lastActivity: '2 часа назад',
    cover: '🚗',
    isMember: true,
    posts: 118,
  },
  {
    id: 'c3',
    name: 'Спорт и здоровье',
    description: 'Тренировки, питание, соревнования между цехами',
    category: 'Спорт',
    members: 89,
    lastActivity: '1 день назад',
    cover: '💪',
    isMember: false,
    posts: 512,
  },
  {
    id: 'c4',
    name: 'Молодые специалисты',
    description: 'Стажёры и новички — вопросы, советы, адаптация',
    category: 'Профессия',
    members: 22,
    lastActivity: '3 дня назад',
    cover: '⭐',
    isMember: false,
    posts: 76,
  },
  {
    id: 'c5',
    name: 'Кулинарный клуб',
    description: 'Рецепты, обед на работе, корпоративный стол',
    category: 'Хобби',
    members: 38,
    lastActivity: '30 мин назад',
    cover: '🍳',
    isMember: false,
    posts: 189,
  },
  {
    id: 'c6',
    name: 'Родители-коллеги',
    description: 'Советы по воспитанию, детские секции, школы',
    category: 'Семья',
    members: 55,
    lastActivity: '4 часа назад',
    cover: '👨‍👩‍👧',
    isMember: false,
    posts: 301,
  },
];

const COVER_GRADIENTS: Record<string, string> = {
  '🎣': 'linear-gradient(135deg, #0E6648, #1D9E75)',
  '🚗': 'linear-gradient(135deg, #144A7A, #378ADD)',
  '💪': 'linear-gradient(135deg, #B54E0C, #F97316)',
  '⭐': 'linear-gradient(135deg, #A06B1A, #EF9F27)',
  '🍳': 'linear-gradient(135deg, #881337, #F43F5E)',
  '👨‍👩‍👧': 'linear-gradient(135deg, #5040A0, #A78BFA)',
};

const ClubList = ({ onBack, onNavigate, onClub, onCreate }: ClubListProps) => {
  const [tab, setTab] = useState<Tab>('mine');
  const [search, setSearch] = useState('');

  const base = tab === 'mine' ? CLUBS.filter(c => c.isMember) : CLUBS;
  const filtered = search
    ? base.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase())
      )
    : base;

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: '#1A1D26', border: '1px solid #232638',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Клубы</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>{CLUBS.length} клубов на предприятии</p>
        </div>
        <button
          onClick={onCreate}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: '#F97316', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0,
          }}
        >
          <Plus size={18} color="#fff" />
        </button>
      </div>

      <div className="px-5 space-y-3">
        {/* Поиск */}
        <div style={{ position: 'relative' }}>
          <Search
            size={15}
            color="#4B4F63"
            style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Поиск клубов..."
            style={{
              width: '100%',
              height: 44,
              background: '#1A1D26',
              border: '1px solid #232638',
              borderRadius: 12,
              padding: '0 14px 0 38px',
              color: '#fff',
              fontSize: 14,
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* Табы */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: '#1A1D26',
            borderRadius: 12,
            padding: 4,
          }}
        >
          {(['mine', 'all'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                height: 36,
                borderRadius: 9,
                background: tab === t ? '#F97316' : 'transparent',
                border: 'none',
                color: tab === t ? '#fff' : '#8B8FA8',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
            >
              {t === 'mine' ? `Мои (${CLUBS.filter(c => c.isMember).length})` : `Все (${CLUBS.length})`}
            </button>
          ))}
        </div>

        {/* Список */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#4B4F63', fontSize: 14 }}>
              {tab === 'mine' ? 'Вы ещё не вступили ни в один клуб' : 'Клубы не найдены'}
            </div>
          )}
          {filtered.map(club => (
            <button
              key={club.id}
              onClick={() => onClub(club.id)}
              style={{
                width: '100%',
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
                overflow: 'hidden',
              }}
            >
              {/* Обложка */}
              <div
                style={{
                  height: 72,
                  background: COVER_GRADIENTS[club.cover] ?? 'linear-gradient(135deg, #1A1D26, #232638)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <span style={{ fontSize: 32 }}>{club.cover}</span>
                {/* Категория */}
                <div
                  style={{
                    position: 'absolute',
                    top: 8,
                    left: 10,
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: 6,
                    padding: '2px 8px',
                    color: '#fff',
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {club.category}
                </div>
                {/* Член клуба */}
                {club.isMember && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      right: 10,
                      background: 'rgba(29,158,117,0.8)',
                      borderRadius: 6,
                      padding: '2px 8px',
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    ✓ Участник
                  </div>
                )}
              </div>

              {/* Контент */}
              <div style={{ padding: '12px 14px' }}>
                <div className="flex items-start justify-between" style={{ marginBottom: 4 }}>
                  <span style={{ color: '#fff', fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>
                    {club.name}
                  </span>
                  <ChevronRight size={16} color="#4B4F63" style={{ flexShrink: 0, marginLeft: 8 }} />
                </div>
                <p style={{ color: '#8B8FA8', fontSize: 12, margin: '0 0 10px', lineHeight: 1.4 }}>
                  {club.description}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Users size={12} color="#4B4F63" />
                    <span style={{ color: '#4B4F63', fontSize: 11 }}>{club.members} участников</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} color="#4B4F63" />
                    <span style={{ color: '#4B4F63', fontSize: 11 }}>{club.lastActivity}</span>
                  </div>
                  <span style={{ color: '#4B4F63', fontSize: 11, marginLeft: 'auto' }}>
                    {club.posts} постов
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Кнопка создать */}
        <button
          onClick={onCreate}
          style={{
            width: '100%', height: 52, borderRadius: 16,
            background: 'transparent', border: '1px dashed #232638',
            color: '#8B8FA8', fontSize: 14, fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 8,
          }}
        >
          <Plus size={16} />
          Создать новый клуб
        </button>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default ClubList;
