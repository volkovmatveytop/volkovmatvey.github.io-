// P-04 · Приглашение к тесту личности · P2
import React from 'react';
import { Clock, Brain, Shield, ArrowRight } from 'lucide-react';

interface PersonalityInviteProps {
  onStart: () => void;
  onSkip: () => void;
}

const PersonalityInvite = ({ onStart, onSkip }: PersonalityInviteProps) => (
  <div className="min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ padding: '24px 20px 120px', maxWidth: 480, margin: '0 auto' }}>

      {/* Баннер */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 20, padding: '20px', marginBottom: 24, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(249,115,22,0.08)' }} />
        <span style={{ fontSize: 10, fontWeight: 700, color: '#F97316', textTransform: 'uppercase', letterSpacing: 0.8, background: 'rgba(249,115,22,0.12)', padding: '3px 10px', borderRadius: 20, display: 'inline-block', marginBottom: 12 }}>
          Новое обновление
        </span>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3, marginBottom: 12 }}>
          Узнай свой <span style={{ color: '#F97316' }}>тип личности</span>
        </h1>
        <p style={{ fontSize: 14, color: '#8B8FA8', lineHeight: 1.6 }}>
          Этот тест поможет нам лучше понять ваши сильные стороны и подобрать идеальную команду для будущих проектов.
        </p>
      </div>

      {/* Карточки */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10, marginBottom: 20 }}>
        {/* Конфиденциальность */}
        <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Shield size={20} color="#F97316" />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 4 }}>Кто увидит результаты?</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.4 }}>Результаты доступны только отделу кадров для внутреннего планирования.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '14px 16px' }}>
            <Clock size={22} color="#F97316" style={{ marginBottom: 8 }} />
            <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF', marginBottom: 2 }}>Время</p>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#F97316' }}>~15 минут</p>
          </div>
          <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '14px 16px' }}>
            <Brain size={22} color="#378ADD" style={{ marginBottom: 8 }} />
            <p style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF', marginBottom: 2 }}>Методика</p>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#378ADD' }}>Большая пятёрка</p>
          </div>
        </div>
      </div>

      {/* Дисклеймер */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderLeft: '3px solid #F97316', borderRadius: 14, padding: '14px 16px', marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#F97316' }} />
          <p style={{ fontSize: 11, fontWeight: 700, color: '#F97316', textTransform: 'uppercase', letterSpacing: 0.8 }}>Конфиденциально</p>
        </div>
        <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.5 }}>
          Результаты теста <span style={{ color: '#E2E4EC', fontWeight: 600 }}>не влияют на зарплату</span> или текущую должность. Это инструмент для личностного роста.
        </p>
      </div>
    </div>

    {/* Кнопки */}
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 32px', background: '#0D0F14', borderTop: '1px solid #232638', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button onClick={onStart} style={{
        width: '100%', height: 56, borderRadius: 16, background: '#F97316', border: 'none',
        fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      }}>
        Пройти тест
        <ArrowRight size={18} />
      </button>
      <button onClick={onSkip} style={{
        width: '100%', height: 48, borderRadius: 14, background: '#1A1D26', border: '1px solid #232638',
        fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer',
      }}>
        Пропустить
      </button>
    </div>
  </div>
);

export default PersonalityInvite;
