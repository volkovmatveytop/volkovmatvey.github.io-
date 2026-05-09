// C-03 · Лента новостей · P1
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
interface NewsItem {
  id: string;
  category: string;
  categoryColor: string;
  title: string;
  date: string;
  preview: string;
  emoji: string;
}

const NEWS: NewsItem[] = [
  { id: '1', category: 'Безопасность',   categoryColor: '#E24B4A', title: 'Новый инструктаж по ТБ — обязателен до 10 мая',             date: '4 мая',     preview: 'Все сотрудники обязаны пройти обновлённый курс по технике безопасности до 10 мая.',          emoji: '🦺' },
  { id: '2', category: 'Мероприятия',    categoryColor: '#378ADD', title: 'День завода — корпоратив 15 мая в 18:00',                    date: '3 мая',     preview: 'Приглашаем всех сотрудников на ежегодный корпоратив. Место: актовый зал главного корпуса.', emoji: '🏭' },
  { id: '3', category: 'Геймификация',   categoryColor: '#F97316', title: 'Стартовал турнир между цехами — призовой фонд 500 монет',    date: '2 мая',     preview: 'Цех с наивысшим средним рейтингом к 31 мая получит 500 ISN каждому участнику.',            emoji: '🏆' },
  { id: '4', category: 'Технологии',     categoryColor: '#1D9E75', title: 'Обновление приложения v4.1 — новые функции',                 date: '1 мая',     preview: 'В новой версии: расчётный лист, личные сертификаты и улучшенный магазин наград.',           emoji: '📱' },
  { id: '5', category: 'Кадры',          categoryColor: '#EF9F27', title: 'Открыта запись на аттестацию по 4-му разряду',               date: '28 апреля', preview: 'Подайте заявку в разделе «Профиль → Путь к следующему разряду» до 20 мая.',                  emoji: '📋' },
];

interface NewsFeedProps {
  onNewsOpen: (s: Screen) => void;
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const NewsFeed = ({ onNewsOpen, onBack, onNavigate }: NewsFeedProps) => {
  const [active, setActive] = useState<string | null>(null);

  const categories = ['Все', ...Array.from(new Set(NEWS.map(n => n.category)))];

  const filtered = active && active !== 'Все'
    ? NEWS.filter(n => n.category === active)
    : NEWS;

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Новости</h1>
      </div>

      {/* Категории-теги */}
      <div className="flex gap-2 px-5 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
        {categories.map(cat => {
          const isActive = (!active && cat === 'Все') || active === cat;
          const item = NEWS.find(n => n.category === cat);
          const color = item?.categoryColor ?? '#F97316';
          return (
            <button key={cat} onClick={() => setActive(cat === 'Все' ? null : cat)}
              className="flex-shrink-0 px-3 py-1.5 rounded-2xl"
              style={{ background: isActive ? color : '#1A1D26', border: `1px solid ${isActive ? color : '#232638'}`, fontSize: 12, fontWeight: 600, color: isActive ? '#FFFFFF' : '#8B8FA8', cursor: 'pointer' }}>
              {cat}
            </button>
          );
        })}
      </div>

      {/* Карточки новостей */}
      <div className="px-5 space-y-3">
        {filtered.map(news => (
          <button key={news.id} onClick={() => onNewsOpen('news-article')}
            className="w-full text-left rounded-2xl p-4"
            style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}>
            <div className="flex items-start gap-3">
              {/* Эмодзи-превью */}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${news.categoryColor}15`, fontSize: 24 }}>
                {news.emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full"
                    style={{ fontSize: 10, fontWeight: 700, color: news.categoryColor, background: `${news.categoryColor}15`, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {news.category}
                  </span>
                  <span style={{ fontSize: 11, color: '#4B4F63' }}>{news.date}</span>
                </div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3, marginBottom: 4 }}>
                  {news.title}
                </p>
                <p style={{ fontSize: 12, color: '#8B8FA8', lineHeight: 1.5, WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {news.preview}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default NewsFeed;
