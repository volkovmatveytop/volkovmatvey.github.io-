// L-06 · Тест — вопрос · P1
import React, { useState } from 'react';
import { Clock, CheckCircle2, XCircle } from 'lucide-react';

interface QuizQuestionProps {
  onBack: () => void;
  onComplete: () => void;
}

const QUESTION = 'Какой цвет разметки в цехе обозначает опасную зону?';
const OPTIONS = [
  { label: 'Жёлтый',    correct: false, explanation: 'Жёлтый — осторожность, предупреждение.' },
  { label: 'Красный',   correct: true,  explanation: 'Верно! Красный обозначает запрет и опасность.' },
  { label: 'Зелёный',   correct: false, explanation: 'Зелёный — безопасные зоны и эвакуационные пути.' },
  { label: 'Оранжевый', correct: false, explanation: 'Оранжевый — зона технического обслуживания.' },
];

const QuizQuestion = ({ onBack, onComplete }: QuizQuestionProps) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
  };

  const isCorrect = selected !== null && OPTIONS[selected].correct;

  return (
    <div className="min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Прогресс */}
      <div style={{ height: 3, background: '#232638' }}>
        <div style={{ height: '100%', width: '37.5%', background: '#F97316', transition: 'width 0.3s' }} />
      </div>

      <div style={{ padding: '20px 20px 120px', maxWidth: 480, margin: '0 auto' }}>
        {/* Счётчик + таймер */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 2 }}>Тест по курсу</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>
              Вопрос <span style={{ color: '#F97316' }}>3</span>
              <span style={{ color: '#4B4F63' }}> / 8</span>
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#1A1D26', border: '1px solid #232638', borderRadius: 12, padding: '6px 12px' }}>
            <Clock size={14} color="#F97316" />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>45с</span>
          </div>
        </div>

        {/* Вопрос */}
        <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '20px 18px', marginBottom: 20 }}>
          <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.4 }}>{QUESTION}</p>
        </div>

        {/* Варианты */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
          {OPTIONS.map((opt, idx) => {
            let bg = '#1A1D26';
            let border = '#232638';
            let textColor = '#E2E4EC';
            let icon = null;

            if (confirmed && selected === idx) {
              if (opt.correct) {
                bg = 'rgba(29,158,117,0.12)'; border = '#1D9E75'; textColor = '#1D9E75';
                icon = <CheckCircle2 size={20} color="#1D9E75" />;
              } else {
                bg = 'rgba(226,75,74,0.12)'; border = '#E24B4A'; textColor = '#E24B4A';
                icon = <XCircle size={20} color="#E24B4A" />;
              }
            } else if (!confirmed && selected === idx) {
              bg = 'rgba(249,115,22,0.1)'; border = '#F97316'; textColor = '#F97316';
            }

            return (
              <div key={idx}>
                <button
                  onClick={() => !confirmed && setSelected(idx)}
                  style={{
                    width: '100%', minHeight: 56, borderRadius: 14,
                    background: bg, border: `2px solid ${border}`,
                    padding: '12px 16px', cursor: confirmed ? 'default' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 500, color: textColor, textAlign: 'left' }}>
                    {opt.label}
                  </span>
                  {icon || (
                    <div style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${selected === idx ? '#F97316' : '#232638'}`, background: selected === idx ? 'rgba(249,115,22,0.2)' : 'transparent' }} />
                  )}
                </button>
                {/* Объяснение после подтверждения */}
                {confirmed && selected === idx && (
                  <p style={{ fontSize: 12, color: opt.correct ? '#1D9E75' : '#8B8FA8', padding: '8px 4px 0' }}>
                    {opt.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Подсказка */}
        {!confirmed && (
          <div style={{ background: '#1A1D26', border: '1px solid #232638', borderLeft: '3px solid #F97316', borderRadius: 12, padding: '12px 14px', marginBottom: 20 }}>
            <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>Подсказка</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.4 }}>
              Цвет разметки должен быть хорошо виден при любом освещении.
            </p>
          </div>
        )}
      </div>

      {/* Нижние кнопки */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 32px', background: '#0D0F14', borderTop: '1px solid #232638' }}>
        {!confirmed ? (
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            style={{
              width: '100%', height: 56, borderRadius: 16, border: 'none',
              fontSize: 15, fontWeight: 700, cursor: selected !== null ? 'pointer' : 'not-allowed',
              color: selected !== null ? '#FFFFFF' : '#4B4F63',
              background: selected !== null ? '#F97316' : '#1A1D26',
            }}
          >
            Подтвердить ответ
          </button>
        ) : (
          <button
            onClick={onComplete}
            style={{
              width: '100%', height: 56, borderRadius: 16, border: 'none',
              fontSize: 15, fontWeight: 700, cursor: 'pointer',
              background: isCorrect ? '#1D9E75' : '#F97316', color: '#FFFFFF',
            }}
          >
            {isCorrect ? '✓ Следующий вопрос →' : 'Продолжить →'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizQuestion;
