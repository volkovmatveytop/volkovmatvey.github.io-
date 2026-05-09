// A-04 · Согласие (первый вход) · P1
import React, { useState } from 'react';
import { Lock, EyeOff, Settings, ArrowRight } from 'lucide-react';

interface ConsentProps {
  onNext: () => void;
}

const Consent = ({ onNext }: ConsentProps) => {
  const [agreed, setAgreed] = useState(false);

  const items = [
    {
      icon: Lock,
      color: '#F97316',
      title: 'Твой рейтинг — только твой',
      desc: 'Руководство видит только агрегированные показатели цеха, не персональные данные',
    },
    {
      icon: EyeOff,
      color: '#378ADD',
      title: 'Коллеги не видят твои данные',
      desc: 'Никакой публичной информации без твоего согласия. Сравнение только анонимное',
    },
    {
      icon: Settings,
      color: '#1D9E75',
      title: 'Ты сам контролируешь',
      desc: 'В любой момент можно отозвать согласие или удалить аккаунт в настройках',
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Заголовок */}
      <div className="px-5 pt-16 pb-6">
        <p
          className="uppercase tracking-widest mb-4"
          style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500 }}
        >
          Первый вход · А-04
        </p>
        <h1
          className="leading-tight mb-2"
          style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}
        >
          Прежде чем начать
        </h1>
        <p style={{ fontSize: 15, color: '#8B8FA8' }}>
          Несколько важных моментов о конфиденциальности
        </p>
      </div>

      {/* Карточки */}
      <div className="flex-1 px-5 space-y-3">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex gap-4 rounded-2xl p-4"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
          >
            <div
              className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
            >
              <item.icon size={22} color={item.color} />
            </div>
            <div>
              <p
                className="mb-1"
                style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}
              >
                {item.title}
              </p>
              <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Чекбокс + кнопка */}
      <div className="px-5 pt-6 pb-12 space-y-4">
        {/* Чекбокс соглашения */}
        <button
          onClick={() => setAgreed(!agreed)}
          className="w-full flex items-start gap-3 text-left"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <div
            className="flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center mt-0.5 transition-all"
            style={{
              background: agreed ? '#F97316' : 'transparent',
              border: agreed ? '2px solid #F97316' : '2px solid #4B4F63',
            }}
          >
            {agreed && (
              <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                <path d="M1 4L4.5 7.5L11 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <p style={{ fontSize: 14, color: '#E2E4EC', lineHeight: 1.5 }}>
            Согласен с{' '}
            <span style={{ color: '#F97316', textDecoration: 'underline' }}>
              условиями использования
            </span>{' '}
            и политикой конфиденциальности
          </p>
        </button>

        {/* Кнопка */}
        <button
          onClick={() => agreed && onNext()}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-transform active:scale-95"
          style={{
            height: 56,
            background: agreed ? '#F97316' : '#232638',
            color: agreed ? '#FFFFFF' : '#4B4F63',
            fontSize: 17,
            fontWeight: 700,
            border: 'none',
            cursor: agreed ? 'pointer' : 'default',
            transition: 'background 0.2s',
          }}
        >
          Начать
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Consent;
