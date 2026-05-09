// C-05 · FAQ / Вопросы · P2
import React, { useState } from 'react';
import { ArrowLeft, Search, ChevronDown, MessageCircle, X } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface FAQProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const CATEGORIES = ['Все', 'Зарплата', 'Смены', 'Обучение', 'Документы', 'Монеты', 'Профиль', 'Техника'];

const MOCK_FAQ = [
  {
    id: 'f1',
    category: 'Зарплата',
    question: 'Когда начисляется зарплата?',
    answer:
      'Заработная плата начисляется дважды в месяц: аванс — 20-го числа текущего месяца, основная выплата — 5-го числа следующего месяца. Расчётный лист доступен в разделе «Смены → Расчётный лист» сразу после начисления.',
  },
  {
    id: 'f2',
    category: 'Зарплата',
    question: 'Что влияет на размер моего оклада?',
    answer:
      'На итоговую выплату влияют: количество отработанных часов, рейтинг (A/B/C/D), процент выполнения задач, отсутствие опозданий, пройденные курсы и участие в инициативах. Подробнее — в «Мой рейтинг».',
  },
  {
    id: 'f3',
    category: 'Смены',
    question: 'Как отметить начало смены?',
    answer:
      'Используйте один из способов:\n1. Отсканируйте QR-код на турникете при входе\n2. Нажмите «Начать смену вручную» в разделе «Главная» (если нет QR-ридера)\n\nПри опоздании более 10 минут откроется форма с полем для причины.',
  },
  {
    id: 'f4',
    category: 'Смены',
    question: 'Что делать, если смена не закрылась?',
    answer:
      'Если смена не закрылась автоматически, обратитесь к мастеру — он может вручную подтвердить окончание через свой кабинет. Незакрытые смены влияют на расчётный лист.',
  },
  {
    id: 'f5',
    category: 'Обучение',
    question: 'Обязательно ли проходить курсы?',
    answer:
      'Курсы с пометкой «Обязательно» (красная полоска) необходимо пройти в указанный срок. Невыполнение снижает балл в категории «Обучение» рейтинга. Добровольные курсы повышают рейтинг и начисляют монеты ISN.',
  },
  {
    id: 'f6',
    category: 'Обучение',
    question: 'Что такое сертификат ТБ и сколько он действует?',
    answer:
      'Сертификат ТБ — документ о прохождении инструктажа по технике безопасности. Он действует 1 год с даты прохождения. При истечении вы получите уведомление за 30 дней. Сертификат доступен в разделе «Документы».',
  },
  {
    id: 'f7',
    category: 'Монеты',
    question: 'За что начисляются монеты ISN?',
    answer:
      'Монеты начисляются за:\n• Выполнение задач в срок (+10–30 ISN)\n• Прохождение курсов (+50–200 ISN)\n• Высокий рейтинг (ежемесячная аренда от A-уровня)\n• Одобренные инициативы (+50 ISN)\n• Победу в играх «Работай завод»',
  },
  {
    id: 'f8',
    category: 'Монеты',
    question: 'Как потратить монеты ISN?',
    answer:
      'Монеты ISN можно обменять в «Магазине наград»: дополнительные выходные, брендированные товары, скидки в партнёрских сервисах, повышенная премия. Новые награды появляются каждый месяц.',
  },
  {
    id: 'f9',
    category: 'Документы',
    question: 'Как подписать кадровый документ?',
    answer:
      'Перейдите в раздел «Документы» (раздел «Ещё»). На вкладке «На подпись» нажмите на нужный документ, ознакомьтесь с текстом, затем нажмите «Подписать» внизу экрана. Подпись фиксируется с датой и временем.',
  },
  {
    id: 'f10',
    category: 'Профиль',
    question: 'Как изменить номер телефона?',
    answer:
      'Самостоятельно изменить номер в приложении нельзя — обратитесь к HR-менеджеру. Это связано с требованиями безопасности: к номеру привязана авторизация через OTP.',
  },
  {
    id: 'f11',
    category: 'Техника',
    question: 'Приложение не открывается — что делать?',
    answer:
      'Попробуйте по порядку:\n1. Проверьте подключение к интернету\n2. Перезагрузите страницу или закройте/откройте PWA\n3. Очистите кэш браузера\n4. Удалите и заново добавьте на рабочий стол\n\nЕсли не помогло — напишите в «Поддержку» через раздел «Чаты».',
  },
  {
    id: 'f12',
    category: 'Техника',
    question: 'Работает ли приложение без интернета?',
    answer:
      'Частично. В офлайн-режиме доступны: расчётный лист, список задач (кэш), данные рейтинга. Для начала смены и новых данных необходимо подключение к сети.',
  },
];

const FAQ = ({ onBack, onNavigate }: FAQProps) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Все');
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = MOCK_FAQ.filter(item => {
    const matchCat = activeCategory === 'Все' || item.category === activeCategory;
    const matchSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: '#1A1D26',
            border: '1px solid #232638',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>
            Вопросы и ответы
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>
            {MOCK_FAQ.length} ответов на частые вопросы
          </p>
        </div>
      </div>

      {/* Поиск */}
      <div className="px-5" style={{ marginBottom: 14 }}>
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 14px',
            height: 44,
          }}
        >
          <Search size={16} color="#8B8FA8" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Поиск по вопросам..."
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontSize: 14,
              flex: 1,
            }}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#8B8FA8' }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Категории */}
      <div className="px-5" style={{ marginBottom: 16 }}>
        <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: 4 }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                height: 34,
                padding: '0 14px',
                borderRadius: 17,
                background: activeCategory === cat ? '#F97316' : '#1A1D26',
                border: `1px solid ${activeCategory === cat ? '#F97316' : '#232638'}`,
                color: activeCategory === cat ? '#fff' : '#8B8FA8',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Аккордеон */}
      <div className="px-5" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: '#1A1D26',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
              }}
            >
              <Search size={24} color="#4B4F63" />
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 14 }}>Ничего не найдено</div>
            <div style={{ color: '#4B4F63', fontSize: 12, marginTop: 4 }}>
              Попробуйте другой запрос или напишите HR
            </div>
          </div>
        ) : (
          filtered.map(item => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  background: '#1A1D26',
                  border: `1px solid ${isOpen ? '#F97316' : '#232638'}`,
                  borderRadius: 14,
                  overflow: 'hidden',
                  transition: 'border-color 0.2s',
                }}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  style={{
                    width: '100%',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {/* Категория-точка */}
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: isOpen ? '#F97316' : '#4B4F63',
                      flexShrink: 0,
                      marginTop: 6,
                      transition: 'background 0.2s',
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        color: '#8B8FA8',
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        marginBottom: 4,
                      }}
                    >
                      {item.category.toUpperCase()}
                    </div>
                    <div
                      style={{
                        color: isOpen ? '#fff' : '#E2E4EC',
                        fontSize: 14,
                        fontWeight: isOpen ? 700 : 500,
                        lineHeight: 1.4,
                      }}
                    >
                      {item.question}
                    </div>
                  </div>
                  <ChevronDown
                    size={18}
                    color={isOpen ? '#F97316' : '#8B8FA8'}
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s',
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      borderTop: '1px solid #232638',
                      padding: '14px 16px 16px 36px',
                    }}
                  >
                    {item.answer.split('\n').map((line, i) => (
                      <p
                        key={i}
                        style={{
                          color: '#8B8FA8',
                          fontSize: 13,
                          lineHeight: 1.6,
                          margin: i === 0 ? 0 : '4px 0 0',
                        }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Кнопка «Написать HR» */}
      <div className="px-5" style={{ marginTop: 24 }}>
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            padding: '16px 20px',
            textAlign: 'center',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 13, marginBottom: 12 }}>
            Не нашли ответ на свой вопрос?
          </div>
          <button
            onClick={() => onNavigate('chat-list')}
            style={{
              width: '100%',
              height: 52,
              borderRadius: 14,
              background: '#F97316',
              border: 'none',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <MessageCircle size={18} />
            Написать HR
          </button>
        </div>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default FAQ;
