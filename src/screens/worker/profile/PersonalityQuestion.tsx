// P-05 · Вопрос теста личности · P2
import React, { useState } from 'react';
import { Brain, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

interface PersonalityQuestionProps {
  onBack: () => void;
  onComplete: () => void;
}

const OPTIONS = [
  { id: 'A', text: 'Немедленно останавливаюсь, чтобы детально проанализировать причину возникновения проблемы.' },
  { id: 'B', text: 'Ищу способы быстрого обхода препятствия, чтобы не сбавлять общий темп производства.' },
  { id: 'C', text: 'Обращаюсь за консультацией к коллегам или руководителю, чтобы разделить ответственность.' },
  { id: 'D', text: 'Принимаю ситуацию как вызов и пытаюсь найти инновационное, нестандартное решение.' },
];

const PersonalityQuestion = ({ onBack, onComplete }: PersonalityQuestionProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const current = 3;
  const total = 20;
  const pct = Math.round((current / total) * 100);

  return (
    <div className="min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Прогресс */}
      <div style={{ height: 3, background: '#232638' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: '#F97316', transition: 'width 0.3s' }} />
      </div>

      <div style={{ padding: '20px 20px 120px', maxWidth: 480, margin: '0 auto' }}>
        {/* Счётчик */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 2 }}>Тест личности</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>
              Вопрос <span style={{ color: '#F97316' }}>{current}</span>
              <span style={{ color: '#4B4F63' }}> / {total}</span>
            </p>
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#F97316' }}>{pct}%</span>
        </div>

        {/* Вопрос */}
        <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '18px 18px', marginBottom: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -12, right: -12, opacity: 0.06 }}>
            <Brain size={100} color="#FFFFFF" />
          </div>
          <p style={{ fontSize: 16, fontWeight: 500, color: '#E2E4EC', lineHeight: 1.5, position: 'relative' }}>
            Когда вы сталкиваетесь с неожиданным препятствием в рабочем процессе, какова ваша первая автоматическая реакция?
          </p>
        </div>

        {/* Варианты */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {OPTIONS.map(opt => {
            const isSelected = selected === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelected(opt.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 14px', borderRadius: 14,
                  background: isSelected ? 'rgba(249,115,22,0.08)' : '#1A1D26',
                  border: `2px solid ${isSelected ? '#F97316' : '#232638'}`,
                  cursor: 'pointer', textAlign: 'left', width: '100%',
                }}
              >
                {/* Буква */}
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  background: isSelected ? '#F97316' : '#232638',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, color: isSelected ? '#FFFFFF' : '#8B8FA8',
                }}>
                  {opt.id}
                </div>
                <span style={{ fontSize: 13, color: isSelected ? '#E2E4EC' : '#8B8FA8', lineHeight: 1.5, flex: 1 }}>
                  {opt.text}
                </span>
                {isSelected && <CheckCircle2 size={18} color="#F97316" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Кнопки */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 32px', background: '#0D0F14', borderTop: '1px solid #232638', display: 'flex', gap: 10 }}>
        <button onClick={onBack} style={{
          width: 52, height: 52, borderRadius: 14, background: '#1A1D26',
          border: '1px solid #232638', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <ArrowLeft size={18} color="#8B8FA8" />
        </button>
        <button
          onClick={onComplete}
          disabled={selected === null}
          style={{
            flex: 1, height: 52, borderRadius: 14, border: 'none',
            fontSize: 14, fontWeight: 700, cursor: selected ? 'pointer' : 'not-allowed',
            color: selected ? '#FFFFFF' : '#4B4F63',
            background: selected ? '#F97316' : '#1A1D26',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}
        >
          Далее
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default PersonalityQuestion;
