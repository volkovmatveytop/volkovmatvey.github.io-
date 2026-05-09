// P-06 · Результат теста личности · P2
import React from 'react';
import { CheckCircle2, ArrowRight, Users, Lightbulb, Zap, Heart } from 'lucide-react';
import { BottomNavBar } from '../../../components/layout';

const TRAITS = [
  { label: 'Открытость',      score: 78, color: '#378ADD' },
  { label: 'Добросовестность', score: 91, color: '#1D9E75' },
  { label: 'Экстраверсия',    score: 42, color: '#EF9F27' },
  { label: 'Доброжелательность', score: 85, color: '#F97316' },
  { label: 'Нейротизм',       score: 28, color: '#E24B4A' },
];

const PersonalityResult = () => (
  <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ padding: '24px 20px 0', maxWidth: 480, margin: '0 auto' }}>

      {/* Тип личности */}
      <div style={{ background: 'rgba(29,158,117,0.08)', border: '1px solid rgba(29,158,117,0.2)', borderRadius: 20, padding: '24px 20px', marginBottom: 20, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 0%, rgba(29,158,117,0.08), transparent 70%)' }} />
        <div style={{ position: 'relative' }}>
          <CheckCircle2 size={40} color="#1D9E75" style={{ margin: '0 auto 12px' }} />
          <p style={{ fontSize: 11, color: '#1D9E75', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Ваш тип личности
          </p>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', marginBottom: 6 }}>
            Производитель
          </h1>
          <p style={{ fontSize: 14, color: '#8B8FA8', lineHeight: 1.5 }}>
            Ответственный, системный, нацеленный на результат. Работает методично и доводит задачи до конца.
          </p>
        </div>
      </div>

      {/* Описание */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '16px 18px', marginBottom: 20 }}>
        <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Ключевые характеристики
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { icon: CheckCircle2, text: 'Высокая дисциплина', color: '#1D9E75' },
            { icon: Zap,          text: 'Эффективность',      color: '#F97316' },
            { icon: Users,        text: 'Командный игрок',    color: '#378ADD' },
            { icon: Lightbulb,    text: 'Аналитическое мышление', color: '#EF9F27' },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <t.icon size={14} color={t.color} />
              <span style={{ fontSize: 12, color: '#E2E4EC' }}>{t.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Большая пятёрка */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '16px 18px', marginBottom: 20 }}>
        <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
          Большая пятёрка
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {TRAITS.map(t => (
            <div key={t.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: '#E2E4EC' }}>{t.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: t.color }}>{t.score}%</span>
              </div>
              <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
                <div style={{ height: '100%', width: `${t.score}%`, background: t.color, borderRadius: 99, transition: 'width 0.5s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Совместимость */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '16px 18px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Heart size={16} color="#F97316" />
          <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>Хорошая совместимость с</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Аналитик', 'Лидер', 'Коммуникатор'].map(t => (
            <span key={t} style={{ fontSize: 12, fontWeight: 600, color: '#F97316', background: 'rgba(249,115,22,0.1)', padding: '4px 10px', borderRadius: 20 }}>{t}</span>
          ))}
        </div>
      </div>
    </div>

    <BottomNavBar activeScreen="profile" onNavigate={() => {}} />
  </div>
);

export default PersonalityResult;
