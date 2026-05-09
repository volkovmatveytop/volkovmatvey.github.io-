// L-07 · Практическое задание · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckSquare, Square, Clock, CheckCircle2 } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK = {
  courseTitle: 'Работа с ЧПУ станками',
  taskTitle: 'Программирование детали по чертежу',
  description: 'Самостоятельно запрограммируйте токарную деталь по предоставленному чертежу. Выполните обработку на станке ЧПУ-3 под наблюдением мастера.',
  steps: [
    'Ознакомьтесь с чертежом детали (форма конус + выточка)',
    'Создайте управляющую программу в CNC-редакторе',
    'Выполните пробный прогон без детали (dry run)',
    'Запустите обработку детали',
    'Проверьте размеры штангенциркулем (допуск ±0.1)',
  ],
};

interface PracticalTaskProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const PracticalTask = ({ onBack, onNavigate }: PracticalTaskProps) => {
  const [checked, setChecked] = useState<boolean[]>(new Array(MOCK.steps.length).fill(false));
  const [submitted, setSubmitted] = useState(false);

  const toggle = (i: number) =>
    setChecked(prev => prev.map((v, idx) => idx === i ? !v : v));

  const allDone = checked.every(Boolean);
  const progress = Math.round((checked.filter(Boolean).length / checked.length) * 100);

  const handleSubmit = () => setSubmitted(true);

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1 }}>
            {MOCK.courseTitle}
          </p>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>
            Практическое задание
          </h1>
        </div>
      </div>

      <div className="px-5">
        {/* Заголовок задания */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: '#13151C', border: '1px solid #232638' }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>{MOCK.taskTitle}</p>
          <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.6 }}>{MOCK.description}</p>
        </div>

        {/* Прогресс */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>Чеклист шагов</p>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>
              {checked.filter(Boolean).length}/{checked.length}
            </span>
          </div>
          <div style={{ height: 4, borderRadius: 99, background: '#232638', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: '#F97316', borderRadius: 99, transition: 'width 0.3s' }} />
          </div>
        </div>

        {/* Шаги */}
        <div className="space-y-2 mb-5">
          {MOCK.steps.map((step, i) => (
            <button key={i} onClick={() => !submitted && toggle(i)}
              className="w-full flex items-start gap-3 rounded-2xl p-4 text-left"
              style={{ background: checked[i] ? 'rgba(29,158,117,0.06)' : '#1A1D26', border: `1px solid ${checked[i] ? 'rgba(29,158,117,0.25)' : '#232638'}`, cursor: submitted ? 'default' : 'pointer' }}>
              {checked[i]
                ? <CheckSquare size={20} color="#1D9E75" style={{ flexShrink: 0, marginTop: 1 }} />
                : <Square      size={20} color="#4B4F63" style={{ flexShrink: 0, marginTop: 1 }} />
              }
              <span style={{ fontSize: 14, color: checked[i] ? '#4B4F63' : '#E2E4EC', textDecoration: checked[i] ? 'line-through' : 'none', lineHeight: 1.4 }}>
                {step}
              </span>
            </button>
          ))}
        </div>

        {/* Статус ожидания / кнопка отправить */}
        {submitted ? (
          <div className="rounded-2xl p-5 flex items-center gap-4"
            style={{ background: 'rgba(55,138,221,0.06)', border: '1px solid rgba(55,138,221,0.25)' }}>
            <Clock size={24} color="#378ADD" style={{ flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#378ADD' }}>⏳ Ожидает подтверждения мастера</p>
              <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 4 }}>
                Мастер проверит выполнение и поставит отметку в приложении
              </p>
            </div>
          </div>
        ) : (
          <button onClick={handleSubmit} disabled={!allDone}
            className="w-full rounded-2xl flex items-center justify-center gap-2"
            style={{ height: 56, background: allDone ? '#F97316' : '#232638', border: 'none', fontSize: 15, fontWeight: 700, color: allDone ? '#FFFFFF' : '#4B4F63', cursor: allDone ? 'pointer' : 'not-allowed' }}>
            <CheckCircle2 size={18} />
            Отправить на проверку
          </button>
        )}
      </div>

      <BottomNavBar activeScreen="training" onNavigate={onNavigate} />
    </div>
  );
};

export default PracticalTask;
