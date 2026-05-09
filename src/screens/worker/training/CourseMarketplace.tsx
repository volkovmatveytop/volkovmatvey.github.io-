// L-02 · Маркетплейс курсов · P2
import React, { useState } from 'react';
import {
  ArrowLeft, Search, Star, Filter, BookOpen,
  Coins, ShoppingCart, CheckCircle2, X, ChevronDown
} from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface CourseMarketplaceProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

type PriceFilter = 'all' | 'free' | 'coins' | 'rub';

// TODO: заменить на API
const MOCK_COURSES = [
  {
    id: 'm1',
    name: 'Повышение производительности: Lean-производство',
    author: 'Игорь Смирнов',
    authorRole: 'Эксперт по бережливому производству',
    rating: 4.9,
    reviewCount: 248,
    duration: '8 ч',
    lessons: 24,
    specialty: 'Производство',
    industry: 'Промышленность',
    priceCoins: 350,
    priceRub: null,
    badge: 'Хит',
    badgeColor: '#F97316',
    color: '#F97316',
    description: 'Принципы Lean и Kaizen на производстве. Устранение потерь, оптимизация потоков.',
  },
  {
    id: 'm2',
    name: 'Сварочное дело: MIG/MAG технологии',
    author: 'Алексей Козлов',
    authorRole: 'Мастер-сварщик 6 разряда',
    rating: 4.8,
    reviewCount: 183,
    duration: '12 ч',
    lessons: 36,
    specialty: 'Слесарное дело',
    industry: 'Металлообработка',
    priceCoins: null,
    priceRub: 2900,
    badge: 'Новинка',
    badgeColor: '#378ADD',
    color: '#378ADD',
    description: 'Современные методы полуавтоматической сварки. Теория + практические видео.',
  },
  {
    id: 'm3',
    name: 'Работа с пневмоинструментом',
    author: 'Центр ТБ «Промстандарт»',
    authorRole: 'Сертифицированный учебный центр',
    rating: 4.7,
    reviewCount: 92,
    duration: '3 ч',
    lessons: 9,
    specialty: 'Безопасность',
    industry: 'Промышленность',
    priceCoins: 0,
    priceRub: null,
    badge: 'Бесплатно',
    badgeColor: '#1D9E75',
    color: '#1D9E75',
    description: 'Безопасная эксплуатация пневматических инструментов. Обязательный курс.',
  },
  {
    id: 'm4',
    name: 'CNC-обработка: программирование G-кода',
    author: 'Технический университет',
    authorRole: 'Кафедра машиностроения',
    rating: 4.6,
    reviewCount: 67,
    duration: '20 ч',
    lessons: 48,
    specialty: 'CNC / ЧПУ',
    industry: 'Металлообработка',
    priceCoins: 800,
    priceRub: 4900,
    badge: null,
    badgeColor: '',
    color: '#A78BFA',
    description: 'От основ до сложных операций: программирование, наладка, диагностика ЧПУ.',
  },
  {
    id: 'm5',
    name: 'Управление временем на производстве',
    author: 'Елена Васильева',
    authorRole: 'Бизнес-тренер, 15 лет опыта',
    rating: 4.5,
    reviewCount: 154,
    duration: '4 ч',
    lessons: 12,
    specialty: 'Soft skills',
    industry: 'Любая',
    priceCoins: 0,
    priceRub: null,
    badge: 'Бесплатно',
    badgeColor: '#1D9E75',
    color: '#EF9F27',
    description: 'Приоритизация задач, работа без переработок, инструменты планирования смены.',
  },
  {
    id: 'm6',
    name: 'Гидравлические системы: монтаж и ремонт',
    author: 'Михаил Орлов',
    authorRole: 'Инженер-гидравлик, 20 лет',
    rating: 4.8,
    reviewCount: 41,
    duration: '16 ч',
    lessons: 40,
    specialty: 'Механика',
    industry: 'Тяжёлое машиностроение',
    priceCoins: 550,
    priceRub: 3500,
    badge: 'Топ автор',
    badgeColor: '#A78BFA',
    color: '#378ADD',
    description: 'Полный курс по гидросистемам: схемы, расчёты, поиск неисправностей.',
  },
];

const SPECIALTIES = ['Все', 'Производство', 'Слесарное дело', 'Безопасность', 'CNC / ЧПУ', 'Soft skills', 'Механика'];

const CourseMarketplace = ({ onBack, onNavigate }: CourseMarketplaceProps) => {
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('Все');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [purchasedId, setPurchasedId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const PRICE_OPTIONS: { value: PriceFilter; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'free', label: 'Бесплатные' },
    { value: 'coins', label: 'За монеты' },
    { value: 'rub', label: 'За ₽' },
  ];

  const filtered = MOCK_COURSES.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.author.toLowerCase().includes(search.toLowerCase());
    const matchSpecialty = specialty === 'Все' || c.specialty === specialty;
    const matchPrice =
      priceFilter === 'all' ||
      (priceFilter === 'free' && c.priceCoins === 0) ||
      (priceFilter === 'coins' && c.priceCoins !== null && c.priceCoins > 0) ||
      (priceFilter === 'rub' && c.priceRub !== null);
    return matchSearch && matchSpecialty && matchPrice;
  });

  const confirmCourse = MOCK_COURSES.find(c => c.id === confirmId);
  const userCoins = 4550; // TODO: заменить на API

  const handleBuy = (id: string) => {
    setPurchasedId(id);
    setConfirmId(null);
  };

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
            Отраслевые курсы
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>
            Авторские курсы от экспертов отрасли
          </p>
        </div>
        {/* Баланс монет */}
        <div
          style={{
            marginLeft: 'auto',
            background: 'rgba(249,115,22,0.12)',
            border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: 20,
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Coins size={14} color="#F97316" />
          <span style={{ color: '#F97316', fontSize: 13, fontWeight: 700 }}>
            {userCoins.toLocaleString()}
          </span>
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
            placeholder="Поиск по названию или автору..."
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

      {/* Фильтр цены */}
      <div className="px-5" style={{ marginBottom: 12 }}>
        <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: 4 }}>
          {PRICE_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setPriceFilter(opt.value)}
              style={{
                height: 34,
                padding: '0 14px',
                borderRadius: 17,
                background: priceFilter === opt.value ? '#F97316' : '#1A1D26',
                border: `1px solid ${priceFilter === opt.value ? '#F97316' : '#232638'}`,
                color: priceFilter === opt.value ? '#fff' : '#8B8FA8',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Специальности — горизонтальный скролл */}
      <div className="px-5" style={{ marginBottom: 16 }}>
        <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: 4 }}>
          {SPECIALTIES.map(s => (
            <button
              key={s}
              onClick={() => setSpecialty(s)}
              style={{
                height: 30,
                padding: '0 12px',
                borderRadius: 15,
                background: specialty === s ? 'rgba(249,115,22,0.15)' : 'transparent',
                border: `1px solid ${specialty === s ? '#F97316' : '#232638'}`,
                color: specialty === s ? '#F97316' : '#8B8FA8',
                fontSize: 12,
                fontWeight: specialty === s ? 700 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Результат */}
      <div className="px-5">
        <div style={{ color: '#8B8FA8', fontSize: 12, marginBottom: 12 }}>
          Найдено: {filtered.length} курсов
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(course => {
            const isPurchased = purchasedId === course.id;
            const isFree = course.priceCoins === 0;
            const hasCoins = course.priceCoins !== null && course.priceCoins > 0;
            const hasRub = course.priceRub !== null;

            return (
              <div
                key={course.id}
                style={{
                  background: '#1A1D26',
                  border: `1px solid ${isPurchased ? '#1D9E75' : '#232638'}`,
                  borderRadius: 16,
                  overflow: 'hidden',
                }}
              >
                {/* Цветная шапка */}
                <div
                  style={{
                    height: 6,
                    background: `linear-gradient(90deg, ${course.color}, ${course.color}80)`,
                  }}
                />

                <div style={{ padding: '14px 16px' }}>
                  {/* Верх: бейдж + рейтинг */}
                  <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                    <div className="flex items-center gap-6">
                      {course.badge && (
                        <span
                          style={{
                            background: `${course.badgeColor}20`,
                            color: course.badgeColor,
                            borderRadius: 6,
                            padding: '2px 8px',
                            fontSize: 10,
                            fontWeight: 700,
                          }}
                        >
                          {course.badge}
                        </span>
                      )}
                      <span
                        style={{
                          background: '#13151C',
                          color: '#8B8FA8',
                          borderRadius: 6,
                          padding: '2px 8px',
                          fontSize: 10,
                          fontWeight: 600,
                        }}
                      >
                        {course.specialty}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={12} color="#EF9F27" fill="#EF9F27" />
                      <span style={{ color: '#EF9F27', fontSize: 12, fontWeight: 700 }}>
                        {course.rating}
                      </span>
                      <span style={{ color: '#4B4F63', fontSize: 11 }}>
                        ({course.reviewCount})
                      </span>
                    </div>
                  </div>

                  {/* Название */}
                  <div style={{ color: '#fff', fontSize: 15, fontWeight: 700, marginBottom: 6, lineHeight: 1.3 }}>
                    {course.name}
                  </div>

                  {/* Описание */}
                  <div style={{ color: '#8B8FA8', fontSize: 12, marginBottom: 10, lineHeight: 1.5 }}>
                    {course.description}
                  </div>

                  {/* Автор */}
                  <div className="flex items-center gap-2" style={{ marginBottom: 12 }}>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: course.color + '30',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        fontWeight: 700,
                        color: course.color,
                        flexShrink: 0,
                      }}
                    >
                      {course.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ color: '#E2E4EC', fontSize: 12, fontWeight: 600 }}>
                        {course.author}
                      </div>
                      <div style={{ color: '#4B4F63', fontSize: 10 }}>{course.authorRole}</div>
                    </div>
                    <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                      <div style={{ color: '#8B8FA8', fontSize: 11 }}>
                        {course.duration} · {course.lessons} уроков
                      </div>
                    </div>
                  </div>

                  {/* Цена + кнопка */}
                  <div className="flex items-center gap-3">
                    {/* Цена */}
                    <div>
                      {isFree ? (
                        <span
                          style={{
                            background: 'rgba(29,158,117,0.15)',
                            color: '#1D9E75',
                            borderRadius: 8,
                            padding: '5px 12px',
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          Бесплатно
                        </span>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          {hasCoins && (
                            <div className="flex items-center gap-1">
                              <Coins size={13} color="#F97316" />
                              <span style={{ color: '#F97316', fontSize: 14, fontWeight: 700 }}>
                                {course.priceCoins} ISN
                              </span>
                            </div>
                          )}
                          {hasRub && (
                            <span style={{ color: '#8B8FA8', fontSize: 12 }}>
                              {hasCoins ? 'или ' : ''}{course.priceRub?.toLocaleString()} ₽
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Кнопка */}
                    {isPurchased ? (
                      <button
                        onClick={() => onNavigate('course-card')}
                        style={{
                          marginLeft: 'auto',
                          height: 40,
                          padding: '0 16px',
                          borderRadius: 10,
                          background: '#1D9E75',
                          border: 'none',
                          color: '#fff',
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <CheckCircle2 size={14} />
                        Начать
                      </button>
                    ) : isFree ? (
                      <button
                        onClick={() => onNavigate('course-card')}
                        style={{
                          marginLeft: 'auto',
                          height: 40,
                          padding: '0 16px',
                          borderRadius: 10,
                          background: '#1D9E75',
                          border: 'none',
                          color: '#fff',
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        Начать бесплатно
                      </button>
                    ) : hasCoins ? (
                      <button
                        onClick={() => setConfirmId(course.id)}
                        style={{
                          marginLeft: 'auto',
                          height: 40,
                          padding: '0 16px',
                          borderRadius: 10,
                          background: '#F97316',
                          border: 'none',
                          color: '#fff',
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <Coins size={13} />
                        Обменять
                      </button>
                    ) : (
                      <button
                        style={{
                          marginLeft: 'auto',
                          height: 40,
                          padding: '0 16px',
                          borderRadius: 10,
                          background: '#232638',
                          border: '1px solid #232638',
                          color: '#E2E4EC',
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <ShoppingCart size={13} />
                        Купить
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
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
              <BookOpen size={24} color="#4B4F63" />
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 14 }}>Курсы не найдены</div>
            <button
              onClick={() => { setSearch(''); setSpecialty('Все'); setPriceFilter('all'); }}
              style={{
                marginTop: 12,
                background: 'transparent',
                border: '1px solid #232638',
                borderRadius: 8,
                padding: '7px 16px',
                color: '#8B8FA8',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {/* Модальное окно подтверждения обмена */}
      {confirmId && confirmCourse && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'flex-end',
            zIndex: 100,
          }}
          onClick={() => setConfirmId(null)}
        >
          <div
            style={{
              background: '#1A1D26',
              borderRadius: '20px 20px 0 0',
              padding: '24px 20px 40px',
              width: '100%',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ color: '#fff', fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
              Обменять монеты на курс?
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 13, marginBottom: 20, lineHeight: 1.5 }}>
              {confirmCourse.name}
            </div>

            <div
              style={{
                background: '#13151C',
                borderRadius: 12,
                padding: '14px 16px',
                marginBottom: 20,
              }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                <span style={{ color: '#8B8FA8', fontSize: 13 }}>Ваш баланс</span>
                <div className="flex items-center gap-1">
                  <Coins size={14} color="#F97316" />
                  <span style={{ color: '#F97316', fontWeight: 700 }}>{userCoins.toLocaleString()} ISN</span>
                </div>
              </div>
              <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                <span style={{ color: '#8B8FA8', fontSize: 13 }}>Стоимость</span>
                <div className="flex items-center gap-1">
                  <Coins size={14} color="#E24B4A" />
                  <span style={{ color: '#E24B4A', fontWeight: 700 }}>−{confirmCourse.priceCoins} ISN</span>
                </div>
              </div>
              <div style={{ borderTop: '1px solid #232638', paddingTop: 8 }}>
                <div className="flex items-center justify-between">
                  <span style={{ color: '#8B8FA8', fontSize: 13 }}>Остаток</span>
                  <div className="flex items-center gap-1">
                    <Coins size={14} color="#1D9E75" />
                    <span style={{ color: '#1D9E75', fontWeight: 700 }}>
                      {(userCoins - (confirmCourse.priceCoins ?? 0)).toLocaleString()} ISN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => setConfirmId(null)}
                style={{
                  flex: 1,
                  height: 52,
                  borderRadius: 14,
                  background: '#232638',
                  border: 'none',
                  color: '#fff',
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Отмена
              </button>
              <button
                onClick={() => handleBuy(confirmId)}
                style={{
                  flex: 2,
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
                <Coins size={18} />
                Обменять {confirmCourse.priceCoins} ISN
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavBar activeScreen="training" onNavigate={onNavigate} />
    </div>
  );
};

export default CourseMarketplace;
