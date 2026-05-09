// A-06 · Онбординг-слайды (3 слайда, swipe) · P1
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface OnboardingSlidesProps {
  onNext: () => void;
}

const slides = [
  {
    emoji: '🔒',
    color: '#F97316',
    bg: 'rgba(249,115,22,0.1)',
    border: 'rgba(249,115,22,0.25)',
    title: 'Твой рейтинг — только твой',
    desc: 'Данные о твоей работе строго конфиденциальны. Никаких публичных рейтингов без согласия.',
  },
  {
    emoji: '🪙',
    color: '#EF9F27',
    bg: 'rgba(239,159,39,0.1)',
    border: 'rgba(239,159,39,0.25)',
    title: 'Зарабатывай за реальные достижения',
    desc: 'Монеты ISN за выполненные задачи, курсы и хорошие показатели. Обменивай на реальные призы.',
  },
  {
    emoji: '🏭',
    color: '#1D9E75',
    bg: 'rgba(29,158,117,0.1)',
    border: 'rgba(29,158,117,0.25)',
    title: 'Строй виртуальный завод',
    desc: 'Разблокируй станки и оборудование, выполняя рабочие задачи. Соревнуйся с коллегами.',
  },
];

const OnboardingSlides = ({ onNext }: OnboardingSlidesProps) => {
  const [current, setCurrent] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);

  const goNext = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else onNext();
  };

  const goPrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startX === null) return;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setStartX(null);
  };

  const slide = slides[current];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Слайд */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Иконка */}
        <div
          className="w-28 h-28 rounded-3xl flex items-center justify-center mb-10"
          style={{
            background: slide.bg,
            border: `1.5px solid ${slide.border}`,
          }}
        >
          <span style={{ fontSize: 56 }}>{slide.emoji}</span>
        </div>

        {/* Заголовок */}
        <h2
          className="text-center mb-4 leading-tight"
          style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}
        >
          {slide.title}
        </h2>

        {/* Описание */}
        <p
          className="text-center"
          style={{ fontSize: 16, color: '#8B8FA8', lineHeight: 1.65, maxWidth: 300 }}
        >
          {slide.desc}
        </p>
      </div>

      {/* Пагинация + кнопка */}
      <div className="px-5 pb-12 space-y-8">
        {/* Точки */}
        <div className="flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                borderRadius: 99,
                background: i === current ? '#F97316' : '#232638',
                border: 'none',
                cursor: 'pointer',
                transition: 'width 0.3s, background 0.3s',
              }}
            />
          ))}
        </div>

        {/* Кнопка */}
        <button
          onClick={goNext}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-transform active:scale-95"
          style={{
            height: 56,
            background: '#F97316',
            color: '#FFFFFF',
            fontSize: 17,
            fontWeight: 700,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {current < slides.length - 1 ? 'Далее' : 'Начать'}
          <ArrowRight size={20} />
        </button>

        {/* Пропустить */}
        {current < slides.length - 1 && (
          <button
            onClick={onNext}
            className="w-full text-center"
            style={{
              background: 'none',
              border: 'none',
              fontSize: 15,
              color: '#4B4F63',
              cursor: 'pointer',
            }}
          >
            Пропустить
          </button>
        )}
      </div>
    </div>
  );
};

export default OnboardingSlides;
