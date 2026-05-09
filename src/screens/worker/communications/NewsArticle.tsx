// C-04 · Полная новость · P1
import React from 'react';
import { ArrowLeft, Share2 } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API — получать ID новости из стейта
const MOCK_NEWS = {
  category: 'Безопасность',
  categoryColor: '#E24B4A',
  title: 'Новый инструктаж по ТБ — обязателен до 10 мая',
  date: '4 мая 2025',
  emoji: '🦺',
  body: `Уважаемые сотрудники!

В связи с обновлением требований охраны труда и промышленной безопасности вводится обязательный инструктаж для всех категорий рабочих.

**Что изменилось:**
Обновлены требования к использованию средств индивидуальной защиты при работе в зоне повышенного шума (>85 дБ). Введён чеклист из 12 пунктов для проверки рабочего места перед началом смены.

**Как пройти:**
Курс доступен в разделе «Обучение» приложения. Продолжительность — около 20 минут. По итогам вы получите электронный сертификат.

**Срок:**
Все сотрудники обязаны завершить курс до **10 мая 2025** включительно.

За прохождение курса начисляется **+150 ISN** на ваш счёт в приложении.

По вопросам обращайтесь к мастеру смены или в HR-отдел через чат приложения.`,
};

interface NewsArticleProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const NewsArticle = ({ onBack, onNavigate }: NewsArticleProps) => {
  // Простой парсер **bold** → span
  const renderBody = (text: string) =>
    text.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={i} style={{ fontSize: 15, color: line.startsWith('**') ? '#FFFFFF' : '#E2E4EC', lineHeight: 1.7, fontWeight: line.trim() === '' ? undefined : 400, marginBottom: line.trim() === '' ? 8 : 0 }}>
          {parts.map((p, j) =>
            j % 2 === 1
              ? <strong key={j} style={{ color: '#FFFFFF', fontWeight: 700 }}>{p}</strong>
              : p
          )}
        </p>
      );
    });

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <Share2 size={18} color="#F97316" />
        </button>
      </div>

      <div className="px-5">
        {/* Превью */}
        <div className="rounded-2xl flex items-center justify-center mb-4"
          style={{ height: 180, background: `${MOCK_NEWS.categoryColor}10`, border: `1px solid ${MOCK_NEWS.categoryColor}25`, fontSize: 72 }}>
          {MOCK_NEWS.emoji}
        </div>

        {/* Мета */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-full"
            style={{ fontSize: 11, fontWeight: 700, color: MOCK_NEWS.categoryColor, background: `${MOCK_NEWS.categoryColor}15`, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {MOCK_NEWS.category}
          </span>
          <span style={{ fontSize: 12, color: '#4B4F63' }}>{MOCK_NEWS.date}</span>
        </div>

        {/* Заголовок */}
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3, marginBottom: 16 }}>
          {MOCK_NEWS.title}
        </h1>

        {/* Текст */}
        <div className="space-y-1">
          {renderBody(MOCK_NEWS.body)}
        </div>
      </div>

      <BottomNavBar activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
};

export default NewsArticle;
