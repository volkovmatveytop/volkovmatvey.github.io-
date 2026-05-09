// L-01 · Каталог курсов · P1
import React, { useState } from 'react';
import { Search, Award, ChevronRight, BookOpen, Star } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MY_COURSES = [
  {
    id: '1',
    title: 'Охрана труда и техника безопасности 2024',
    category: 'Безопасность',
    categoryColor: '#E24B4A',
    progress: 60,
    coins: 80,
    required: true,
    bg: '#1a0a0a',
    accent: '#E24B4A',
  },
  {
    id: '2',
    title: 'Работа с котельным оборудованием',
    category: 'Квалификация',
    categoryColor: '#378ADD',
    progress: 100,
    coins: 120,
    required: false,
    bg: '#0a0e1a',
    accent: '#378ADD',
  },
  {
    id: '3',
    title: 'Управление качеством на производстве',
    category: 'Менеджмент',
    categoryColor: '#1D9E75',
    progress: 0,
    coins: 100,
    required: false,
    bg: '#0a1a12',
    accent: '#1D9E75',
  },
];

const CATALOG_COURSES = [
  {
    id: '4',
    title: 'Сварочные работы: базовый курс',
    category: 'Квалификация',
    categoryColor: '#EF9F27',
    progress: -1,
    coins: 150,
    required: false,
    bg: '#1a130a',
    accent: '#EF9F27',
  },
  {
    id: '5',
    title: 'Первая помощь на производстве',
    category: 'Безопасность',
    categoryColor: '#E24B4A',
    progress: -1,
    coins: 60,
    required: true,
    bg: '#1a0a0a',
    accent: '#E24B4A',
  },
  {
    id: '6',
    title: 'Excel для рабочих: отчётность смены',
    category: 'Цифровые навыки',
    categoryColor: '#A78BFA',
    progress: -1,
    coins: 90,
    required: false,
    bg: '#100a1a',
    accent: '#A78BFA',
  },
];

const CERTS = [
  { id: '1', title: 'Охрана труда базовый', date: '12 янв 2024', score: 94, icon: '🛡️' },
  { id: '2', title: 'Котельное оборудование', date: '3 мар 2024', score: 88, icon: '⚙️' },
];

type Tab = 'my' | 'catalog' | 'certs';

interface TrainingProps {
  onNavigate: (s: Screen) => void;
}

const CourseCard = ({ course, onNavigate }: { course: typeof MY_COURSES[0]; onNavigate: (s: Screen) => void; key?: React.Key }) => (
  <button
    onClick={() => onNavigate('course-card')}
    className="w-full text-left rounded-2xl overflow-hidden"
    style={{ background: '#1A1D26', border: '1px solid #232638' }}
  >
    {/* Обложка 16:9 */}
    <div
      className="relative w-full flex items-end px-4 pb-3"
      style={{ height: 100, background: course.bg }}
    >
      {/* Градиент снизу */}
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(to bottom, transparent 30%, ${course.bg} 100%)` }}
      />
      {/* Декоративный акцент */}
      <div
        className="absolute top-3 right-3 w-12 h-12 rounded-full opacity-20"
        style={{ background: course.accent, filter: 'blur(16px)' }}
      />
      {/* ОБЯЗАТЕЛЬНО */}
      {course.required && (
        <span
          className="absolute top-3 left-3 px-2 py-0.5 rounded-md"
          style={{
            fontSize: 9,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            color: '#E24B4A',
            background: 'rgba(226,75,74,0.18)',
            border: '1px solid rgba(226,75,74,0.3)',
          }}
        >
          Обязательно
        </span>
      )}
      {/* Категория */}
      <span
        className="relative px-2 py-0.5 rounded-md"
        style={{
          fontSize: 10,
          fontWeight: 600,
          color: course.categoryColor,
          background: `${course.categoryColor}18`,
          border: `1px solid ${course.categoryColor}30`,
        }}
      >
        {course.category}
      </span>
    </div>

    {/* Контент */}
    <div className="px-4 pt-3 pb-4">
      <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4, marginBottom: 10 }}>
        {course.title}
      </p>

      <div className="flex items-center justify-between">
        {/* Статус / прогресс */}
        <div className="flex-1 mr-3">
          {course.progress === 100 ? (
            <span
              className="px-2 py-0.5 rounded-md"
              style={{ fontSize: 11, fontWeight: 700, color: '#1D9E75', background: 'rgba(29,158,117,0.12)' }}
            >
              ✓ Пройдено
            </span>
          ) : course.progress === -1 ? (
            <span
              className="px-2 py-0.5 rounded-md"
              style={{ fontSize: 11, fontWeight: 700, color: '#F97316', background: 'rgba(249,115,22,0.12)' }}
            >
              Новый
            </span>
          ) : (
            <div>
              <div className="flex justify-between mb-1">
                <span style={{ fontSize: 11, color: '#8B8FA8' }}>Прогресс</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#F97316' }}>{course.progress}%</span>
              </div>
              <div style={{ height: 4, background: '#232638', borderRadius: 99 }}>
                <div style={{ height: '100%', width: `${course.progress}%`, background: '#F97316', borderRadius: 99 }} />
              </div>
            </div>
          )}
        </div>

        {/* Монеты */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <span style={{ fontSize: 14 }}>🪙</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#EF9F27' }}>+{course.coins}</span>
        </div>
      </div>
    </div>
  </button>
);

const Training = ({ onNavigate }: TrainingProps) => {
  const [tab, setTab] = useState<Tab>('my');
  const [search, setSearch] = useState('');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'my',      label: 'Мои курсы' },
    { key: 'catalog', label: 'Каталог' },
    { key: 'certs',   label: 'Сертификаты' },
  ];

  const courses = tab === 'my' ? MY_COURSES : CATALOG_COURSES;
  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="px-5 pt-14 pb-4">
        <div className="flex items-center justify-between mb-1">
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Обучение</h1>
          <div className="flex items-center gap-1.5">
            <Award size={16} color="#EF9F27" />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#EF9F27' }}>2 сертификата</span>
          </div>
        </div>
      </div>

      {/* Поиск */}
      <div className="px-5 mb-4">
        <div
          className="flex items-center gap-3 rounded-2xl px-4"
          style={{ background: '#0F1119', border: '1px solid #232638', height: 48 }}
        >
          <Search size={18} color="#4B4F63" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Поиск курса или навыка..."
            className="flex-1 outline-none bg-transparent"
            style={{ fontSize: 15, color: '#FFFFFF', border: 'none' }}
          />
        </div>
      </div>

      {/* Вкладки */}
      <div className="px-5 mb-5">
        <div
          className="flex gap-1 p-1 rounded-2xl"
          style={{ background: '#1A1D26' }}
        >
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="flex-1 py-2 rounded-xl transition-all"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color:      tab === t.key ? '#FFFFFF' : '#8B8FA8',
                background: tab === t.key ? '#F97316' : 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Список курсов */}
      {tab !== 'certs' ? (
        <div className="px-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontSize: 15, color: '#4B4F63' }}>Ничего не найдено</p>
            </div>
          ) : (
            filtered.map(course => (
              <CourseCard key={course.id} course={course} onNavigate={onNavigate} />
            ))
          )}
        </div>
      ) : (
        /* Сертификаты */
        <div className="px-5 space-y-3">
          {CERTS.map(cert => (
            <div
              key={cert.id}
              className="flex items-center gap-4 rounded-2xl p-4"
              style={{ background: '#1A1D26', border: '1px solid #232638' }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(239,159,39,0.1)', border: '1px solid rgba(239,159,39,0.2)', fontSize: 24 }}
              >
                {cert.icon}
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 2 }}>{cert.title}</p>
                <p style={{ fontSize: 12, color: '#4B4F63' }}>{cert.date}</p>
              </div>
              <div className="text-right">
                <p style={{ fontSize: 18, fontWeight: 700, color: '#1D9E75' }}>{cert.score}</p>
                <div className="flex items-center gap-0.5 justify-end">
                  <Star size={10} color="#EF9F27" fill="#EF9F27" />
                  <span style={{ fontSize: 11, color: '#8B8FA8' }}>балл</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <BottomNavBar activeScreen="training" onNavigate={onNavigate} />
    </div>
  );
};

export default Training;
