// AD-02 · Задача адаптации · P2
import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, CheckCircle2, MessageCircle, Clock } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface AdaptationTaskProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const MOCK_TASK = {
  id: 'ad-t2',
  title: 'Пройти курс «Охрана труда: базовый»',
  category: 'Обучение',
  categoryColor: '#378ADD',
  due: 'До 20 мая 2025',
  urgency: 'Высокий',
  why: 'Прохождение базового курса по охране труда обязательно для всех новых сотрудников по Трудовому кодексу РФ (ст. 225). Без этого сертификата вы не сможете приступить к самостоятельной работе и получить разряд.',
  steps: [
    'Откройте раздел «Обучение» в нижнем меню',
    'Найдите курс «Охрана труда: базовый» (помечен красной полоской «Обязательно»)',
    'Пройдите все 6 уроков последовательно',
    'Сдайте итоговый тест (минимальный балл: 70%)',
    'Скачайте сертификат из раздела «Документы»',
  ],
  masterId: 'master1',
  masterName: 'Иванов С.В.',
  status: 'pending' as const,
};

const AdaptationTask = ({ onBack, onNavigate }: AdaptationTaskProps) => {
  const [done, setDone] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  const toggleStep = (i: number) => {
    setCheckedSteps(prev =>
      prev.includes(i) ? prev.filter(s => s !== i) : [...prev, i]
    );
  };

  const allDone = checkedSteps.length === MOCK_TASK.steps.length;

  const handleComplete = () => {
    setDone(true);
  };

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button
          onClick={onBack}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: '#1A1D26', border: '1px solid #232638',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ color: '#fff', fontSize: 16, fontWeight: 700, margin: 0 }}>
            Задача адаптации
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>ИПА · {MOCK_TASK.category}</p>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Заголовок + метки */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            padding: '18px 16px',
          }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
            <span
              style={{
                background: `${MOCK_TASK.categoryColor}18`,
                color: MOCK_TASK.categoryColor,
                borderRadius: 6,
                padding: '3px 10px',
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {MOCK_TASK.category}
            </span>
            <span
              style={{
                background: done ? 'rgba(29,158,117,0.12)' : 'rgba(239,159,39,0.12)',
                color: done ? '#1D9E75' : '#EF9F27',
                borderRadius: 6,
                padding: '3px 10px',
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {done ? '✓ Выполнено' : 'В процессе'}
            </span>
          </div>

          <h2 style={{ color: '#fff', fontSize: 17, fontWeight: 700, margin: '0 0 12px', lineHeight: 1.4 }}>
            {MOCK_TASK.title}
          </h2>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock size={13} color="#E24B4A" />
              <span style={{ color: '#E24B4A', fontSize: 12, fontWeight: 600 }}>{MOCK_TASK.due}</span>
            </div>
            <div className="flex items-center gap-1">
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#E24B4A',
                }}
              />
              <span style={{ color: '#8B8FA8', fontSize: 12 }}>Приоритет: {MOCK_TASK.urgency}</span>
            </div>
          </div>
        </div>

        {/* Зачем это нужно */}
        <div
          style={{
            background: '#13151C',
            border: '1px solid rgba(55,138,221,0.2)',
            borderLeft: '3px solid #378ADD',
            borderRadius: 14,
            padding: '14px 16px',
          }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
            <HelpCircle size={15} color="#378ADD" />
            <span style={{ color: '#378ADD', fontSize: 13, fontWeight: 700 }}>Зачем это нужно</span>
          </div>
          <p style={{ color: '#8B8FA8', fontSize: 13, margin: 0, lineHeight: 1.6 }}>
            {MOCK_TASK.why}
          </p>
        </div>

        {/* Чеклист шагов */}
        <div>
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 10 }}>
            ЧТО НУЖНО СДЕЛАТЬ
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {MOCK_TASK.steps.map((step, i) => {
              const checked = checkedSteps.includes(i) || done;
              return (
                <button
                  key={i}
                  onClick={() => !done && toggleStep(i)}
                  style={{
                    background: '#1A1D26',
                    border: `1px solid ${checked ? 'rgba(29,158,117,0.3)' : '#232638'}`,
                    borderRadius: 12,
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    cursor: done ? 'default' : 'pointer',
                    textAlign: 'left',
                    width: '100%',
                    transition: 'border-color 0.2s',
                  }}
                >
                  {/* Чекбокс */}
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      border: `2px solid ${checked ? '#1D9E75' : '#4B4F63'}`,
                      background: checked ? '#1D9E75' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.2s',
                    }}
                  >
                    {checked && (
                      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                        <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  {/* Текст */}
                  <span
                    style={{
                      color: checked ? '#4B4F63' : '#E2E4EC',
                      fontSize: 13,
                      lineHeight: 1.5,
                      textDecoration: checked ? 'line-through' : 'none',
                      flex: 1,
                    }}
                  >
                    <span style={{ color: checked ? '#4B4F63' : '#8B8FA8', marginRight: 4 }}>
                      {i + 1}.
                    </span>
                    {step}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Прогресс чеклиста */}
          {!done && (
            <div style={{ marginTop: 10 }}>
              <div
                style={{
                  height: 4,
                  background: '#232638',
                  borderRadius: 2,
                  overflow: 'hidden',
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${(checkedSteps.length / MOCK_TASK.steps.length) * 100}%`,
                    background: '#1D9E75',
                    borderRadius: 2,
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
              <p style={{ color: '#8B8FA8', fontSize: 11, textAlign: 'right', margin: 0 }}>
                {checkedSteps.length} / {MOCK_TASK.steps.length} шагов
              </p>
            </div>
          )}
        </div>

        {/* Статус выполнения */}
        {done && (
          <div
            style={{
              background: 'rgba(29,158,117,0.1)',
              border: '1px solid rgba(29,158,117,0.3)',
              borderRadius: 14,
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <CheckCircle2 size={20} color="#1D9E75" />
            <div>
              <div style={{ color: '#1D9E75', fontSize: 14, fontWeight: 700 }}>Задача выполнена!</div>
              <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>
                Ожидает подтверждения мастера
              </div>
            </div>
          </div>
        )}

        {/* Кнопки */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {!done && (
            <button
              onClick={handleComplete}
              disabled={!allDone}
              style={{
                width: '100%',
                height: 52,
                borderRadius: 16,
                background: allDone ? '#1D9E75' : '#232638',
                border: 'none',
                color: allDone ? '#fff' : '#4B4F63',
                fontSize: 15,
                fontWeight: 700,
                cursor: allDone ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'background 0.2s',
              }}
            >
              <CheckCircle2 size={18} />
              {allDone ? 'Отметить как выполненное' : `Выполни ${MOCK_TASK.steps.length - checkedSteps.length} шага`}
            </button>
          )}

          <button
            onClick={() => onNavigate('chat-list')}
            style={{
              width: '100%',
              height: 52,
              borderRadius: 16,
              background: 'transparent',
              border: '1px solid #232638',
              color: '#fff',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <MessageCircle size={18} />
            Уточнить у HR
          </button>
        </div>
      </div>

      <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};

export default AdaptationTask;
