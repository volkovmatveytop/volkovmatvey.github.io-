// HM-07 · HR-аудит предприятия · P2
import React, { useState } from 'react';
import {
  Upload, CheckCircle2, AlertCircle, TrendingUp, TrendingDown,
  Users, DollarSign, BarChart2, ChevronRight, ArrowRight, FileText,
  Loader2, Target, Lightbulb
} from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

interface HRAuditProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

type Step = 1 | 2 | 3 | 4;

// TODO: заменить на API
const MOCK_METRICS = [
  { label: 'Стоимость текучки (год)', value: '4 200 000 ₽', change: '-12%', up: false, color: '#E24B4A', icon: DollarSign },
  { label: 'Индекс вовлечённости', value: '72 / 100', change: '+8 пт', up: true, color: '#1D9E75', icon: TrendingUp },
  { label: 'Коэф. удержания', value: '87%', change: '+3%', up: true, color: '#378ADD', icon: Users },
  { label: 'Средний стаж', value: '3.2 года', change: '+0.4', up: true, color: '#A78BFA', icon: BarChart2 },
];

const MOCK_BENCHMARKS = [
  { metric: 'Текучесть', company: '13%', industry: '18%', status: 'good' as const },
  { metric: 'Вовлечённость', company: '72%', industry: '65%', status: 'good' as const },
  { metric: 'Производительность', company: '84%', industry: '79%', status: 'good' as const },
  { metric: 'Больничные (дн/год)', company: '8.4', industry: '7.1', status: 'bad' as const },
  { metric: 'Время закрытия вакансии', company: '22 дня', industry: '18 дней', status: 'bad' as const },
];

const MOCK_RECOMMENDATIONS = [
  {
    priority: 'Высокий',
    color: '#E24B4A',
    title: 'Снизить количество больничных дней',
    description: 'Средний показатель 8.4 дн/год превышает отраслевой. Рекомендуем запустить программу профилактики и мониторинг здоровья.',
    solution: 'Активировать прогноз болезней РАБОТАЮ → автоматическое оповещение HR за 3 дня',
    impact: '−1.8 дн/сотрудник → экономия ~850 000 ₽/год',
  },
  {
    priority: 'Высокий',
    color: '#E24B4A',
    title: 'Ускорить закрытие вакансий',
    description: '22 дня против 18 дней по рынку. Узкое место — согласование внутри предприятия.',
    solution: 'Автоматизировать согласование через HRM-заявки РАБОТАЮ',
    impact: '−4 дня на вакансию → экономия 180 000 ₽/год',
  },
  {
    priority: 'Средний',
    color: '#EF9F27',
    title: 'Усилить адаптацию новых рабочих',
    description: '41% уволившихся — сотрудники со стажем менее 6 месяцев. Программа ИПА сократит отток.',
    solution: 'Запустить ИПА-шаблоны для каждого разряда в РАБОТАЮ',
    impact: '−5% текучка → экономия 600 000 ₽/год',
  },
  {
    priority: 'Средний',
    color: '#EF9F27',
    title: 'Усилить обучение на рабочем месте',
    description: 'Только 38% рабочих прошли хотя бы один курс в этом квартале.',
    solution: 'Назначить обязательные курсы через LMS РАБОТАЮ',
    impact: '+7% к производительности (по данным аналогичных предприятий)',
  },
];

const PAIN_SOLUTIONS = [
  { pain: 'Высокая текучесть персонала', solution: 'Геймификация + ИПА → рост удержания на 15%' },
  { pain: 'Много больничных', solution: 'Прогноз болезней и погоды → превентивные меры' },
  { pain: 'Низкая вовлечённость', solution: 'Рейтинг A/B/C/D + монеты ISN → мотивация' },
  { pain: 'Медленное обучение ТБ', solution: 'LMS с сертификатами ТБ прямо в PWA' },
  { pain: 'Ручной табель', solution: 'Автотабель через СКУД → экономия 40 ч/мес' },
];

const ANALYSIS_STEPS = [
  { label: 'Загрузка файлов', done: true },
  { label: 'Извлечение данных', done: true },
  { label: 'Сравнение с бенчмарком', done: true },
  { label: 'Генерация рекомендаций', done: true },
];

const HRAudit = ({ onBack, onNavigate }: HRAuditProps) => {
  const [step, setStep] = useState<Step>(1);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentAnalysisStep, setCurrentAnalysisStep] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = () => {
    setFileUploaded(true);
  };

  const handleStartAnalysis = () => {
    setStep(2);
    setAnalyzing(true);
    let progress = 0;
    let stepIdx = 0;
    const interval = setInterval(() => {
      progress += 2;
      if (progress % 25 === 0 && stepIdx < 4) {
        setCurrentAnalysisStep(++stepIdx);
      }
      setAnalysisProgress(Math.min(progress, 100));
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setAnalyzing(false);
          setStep(3);
        }, 600);
      }
    }, 60);
  };

  const STEPS = [
    { num: 1, label: 'Данные' },
    { num: 2, label: 'Анализ' },
    { num: 3, label: 'Отчёт' },
    { num: 4, label: 'Рекомендации' },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-audit" onNavigate={onNavigate} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32, maxWidth: 1160, overflowY: 'auto' }}>
        {/* Заголовок */}
        <div className="flex items-center justify-between" style={{ marginBottom: 32 }}>
          <div>
            <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 800, margin: 0 }}>HR-аудит предприятия</h1>
            <p style={{ color: '#8B8FA8', fontSize: 14, margin: '4px 0 0' }}>
              Анализ данных и сравнение с отраслевыми бенчмарками
            </p>
          </div>
        </div>

        {/* Wizard индикатор */}
        <div
          className="flex items-center"
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            padding: '16px 24px',
            marginBottom: 28,
            gap: 0,
          }}
        >
          {STEPS.map((s, i) => (
            <React.Fragment key={s.num}>
              <div
                className="flex items-center gap-2"
                style={{ cursor: s.num <= step ? 'pointer' : 'default' }}
                onClick={() => s.num < step && setStep(s.num as Step)}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    background: s.num < step ? '#1D9E75' : s.num === step ? '#F97316' : '#232638',
                    color: s.num <= step ? '#fff' : '#8B8FA8',
                    flexShrink: 0,
                  }}
                >
                  {s.num < step ? <CheckCircle2 size={16} /> : s.num}
                </div>
                <span
                  style={{
                    color: s.num === step ? '#fff' : s.num < step ? '#1D9E75' : '#8B8FA8',
                    fontSize: 13,
                    fontWeight: s.num === step ? 700 : 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    background: s.num < step ? '#1D9E75' : '#232638',
                    margin: '0 12px',
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* ─── Шаг 1 — Загрузка данных ─── */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Drag-and-drop зона */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFileUpload(); }}
              onClick={handleFileUpload}
              style={{
                background: dragOver ? 'rgba(249,115,22,0.08)' : '#1A1D26',
                border: `2px dashed ${dragOver ? '#F97316' : fileUploaded ? '#1D9E75' : '#232638'}`,
                borderRadius: 16,
                padding: '48px 32px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {fileUploaded ? (
                <div className="flex flex-col items-center gap-3">
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: 'rgba(29,158,117,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckCircle2 size={28} color="#1D9E75" />
                  </div>
                  <div style={{ color: '#1D9E75', fontSize: 16, fontWeight: 700 }}>
                    Файл загружен
                  </div>
                  <div style={{ color: '#8B8FA8', fontSize: 13 }}>
                    hr_data_май_2025.xlsx · 847 КБ
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setFileUploaded(false); }}
                    style={{
                      background: 'transparent',
                      border: '1px solid #232638',
                      borderRadius: 8,
                      padding: '6px 14px',
                      color: '#8B8FA8',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    Заменить файл
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      background: '#232638',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Upload size={24} color="#8B8FA8" />
                  </div>
                  <div style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>
                    Перетащите файл или нажмите для загрузки
                  </div>
                  <div style={{ color: '#8B8FA8', fontSize: 13 }}>
                    CSV, Excel (.xlsx) с данными по персоналу
                  </div>
                  <div
                    style={{
                      background: '#232638',
                      borderRadius: 8,
                      padding: '6px 16px',
                      color: '#8B8FA8',
                      fontSize: 12,
                    }}
                  >
                    Текучесть · Оплата труда · Больничные · Стаж
                  </div>
                </div>
              )}
            </div>

            {/* Автоматические данные */}
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: '20px 24px',
              }}
            >
              <div style={{ color: '#fff', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>
                Данные платформы РАБОТАЮ
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 13, marginBottom: 14 }}>
                Следующие данные будут подгружены автоматически:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: 'Активность сотрудников (DAU/MAU)', status: 'ready' },
                  { label: 'Данные табеля (смены, опоздания)', status: 'ready' },
                  { label: 'Прогресс обучения (курсы, баллы)', status: 'ready' },
                  { label: 'Рейтинговые данные (A/B/C/D)', status: 'ready' },
                  { label: 'Заявки и документооборот', status: 'ready' },
                ].map(({ label, status }) => (
                  <div key={label} className="flex items-center gap-3">
                    <CheckCircle2 size={16} color="#1D9E75" />
                    <span style={{ color: '#E2E4EC', fontSize: 13 }}>{label}</span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        background: 'rgba(29,158,117,0.12)',
                        color: '#1D9E75',
                        borderRadius: 6,
                        padding: '2px 8px',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      Готово
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleStartAnalysis}
              disabled={!fileUploaded}
              style={{
                height: 52,
                borderRadius: 14,
                background: fileUploaded ? '#F97316' : '#232638',
                border: 'none',
                color: fileUploaded ? '#fff' : '#4B4F63',
                fontSize: 15,
                fontWeight: 700,
                cursor: fileUploaded ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              Запустить анализ
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* ─── Шаг 2 — Анализ ─── */}
        {step === 2 && (
          <div
            style={{
              background: '#1A1D26',
              border: '1px solid #232638',
              borderRadius: 20,
              padding: '48px 40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 32,
            }}
          >
            {analyzing ? (
              <>
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'rgba(249,115,22,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Loader2
                    size={36}
                    color="#F97316"
                    style={{ animation: 'spin 1s linear infinite' }}
                  />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                    Анализируем данные...
                  </div>
                  <div style={{ color: '#8B8FA8', fontSize: 14 }}>
                    Сравниваем с 1200+ предприятиями отрасли
                  </div>
                </div>

                {/* Прогресс-бар */}
                <div style={{ width: '100%', maxWidth: 480 }}>
                  <div
                    style={{
                      height: 8,
                      background: '#232638',
                      borderRadius: 4,
                      overflow: 'hidden',
                      marginBottom: 20,
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${analysisProgress}%`,
                        background: 'linear-gradient(90deg, #F97316, #EA580C)',
                        borderRadius: 4,
                        transition: 'width 0.1s linear',
                      }}
                    />
                  </div>

                  {ANALYSIS_STEPS.map((s, i) => (
                    <div
                      key={s.label}
                      className="flex items-center gap-3"
                      style={{
                        marginBottom: 12,
                        opacity: i <= currentAnalysisStep ? 1 : 0.35,
                        transition: 'opacity 0.3s',
                      }}
                    >
                      {i < currentAnalysisStep ? (
                        <CheckCircle2 size={18} color="#1D9E75" />
                      ) : i === currentAnalysisStep ? (
                        <Loader2 size={18} color="#F97316" style={{ animation: 'spin 1s linear infinite' }} />
                      ) : (
                        <div
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            border: '2px solid #232638',
                          }}
                        />
                      )}
                      <span
                        style={{
                          color: i < currentAnalysisStep ? '#1D9E75' : i === currentAnalysisStep ? '#fff' : '#4B4F63',
                          fontSize: 14,
                          fontWeight: i === currentAnalysisStep ? 600 : 400,
                        }}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <CheckCircle2 size={64} color="#1D9E75" />
                <div style={{ color: '#1D9E75', fontSize: 20, fontWeight: 700 }}>
                  Анализ завершён
                </div>
              </div>
            )}
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* ─── Шаг 3 — Отчёт ─── */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Метрики */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {MOCK_METRICS.map(({ label, value, change, up, color, icon: Icon }) => (
                <div
                  key={label}
                  style={{
                    background: '#1A1D26',
                    border: '1px solid #232638',
                    borderRadius: 14,
                    padding: '18px 20px',
                  }}
                >
                  <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                    <span style={{ color: '#8B8FA8', fontSize: 12 }}>{label}</span>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: `${color}18`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={16} color={color} />
                    </div>
                  </div>
                  <div style={{ color: '#fff', fontSize: 22, fontWeight: 800, marginBottom: 4 }}>
                    {value}
                  </div>
                  <div
                    className="flex items-center gap-1"
                    style={{ color: up ? '#1D9E75' : '#E24B4A', fontSize: 12, fontWeight: 600 }}
                  >
                    {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                    {change} vs прошлый год
                  </div>
                </div>
              ))}
            </div>

            {/* Сравнение с бенчмарком */}
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '16px 24px', borderBottom: '1px solid #232638' }}>
                <div style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>
                  Сравнение с отраслевым бенчмарком
                </div>
                <div style={{ color: '#8B8FA8', fontSize: 13, marginTop: 2 }}>
                  Данные по 1200+ промышленным предприятиям России
                </div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#13151C' }}>
                    {['Метрика', 'Ваше предприятие', 'Средняя по отрасли', 'Статус'].map(h => (
                      <th
                        key={h}
                        style={{
                          padding: '10px 24px',
                          color: '#8B8FA8',
                          fontSize: 12,
                          fontWeight: 600,
                          textAlign: 'left',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MOCK_BENCHMARKS.map((row, i) => (
                    <tr
                      key={row.metric}
                      style={{
                        borderTop: '1px solid #232638',
                        background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                      }}
                    >
                      <td style={{ padding: '14px 24px', color: '#E2E4EC', fontSize: 14 }}>
                        {row.metric}
                      </td>
                      <td style={{ padding: '14px 24px', color: '#fff', fontSize: 14, fontWeight: 700 }}>
                        {row.company}
                      </td>
                      <td style={{ padding: '14px 24px', color: '#8B8FA8', fontSize: 14 }}>
                        {row.industry}
                      </td>
                      <td style={{ padding: '14px 24px' }}>
                        <span
                          style={{
                            background: row.status === 'good' ? 'rgba(29,158,117,0.12)' : 'rgba(226,75,74,0.12)',
                            color: row.status === 'good' ? '#1D9E75' : '#E24B4A',
                            borderRadius: 6,
                            padding: '4px 10px',
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {row.status === 'good' ? '✓ Лучше рынка' : '⚠ Ниже рынка'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              onClick={() => setStep(4)}
              style={{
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
              Перейти к рекомендациям
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* ─── Шаг 4 — Рекомендации ─── */}
        {step === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {MOCK_RECOMMENDATIONS.map((rec, i) => (
                <div
                  key={i}
                  style={{
                    background: '#1A1D26',
                    border: `1px solid ${rec.color}30`,
                    borderLeft: `3px solid ${rec.color}`,
                    borderRadius: 14,
                    padding: '18px 20px',
                  }}
                >
                  <div className="flex items-start justify-between" style={{ marginBottom: 10 }}>
                    <div className="flex items-center gap-2">
                      <AlertCircle size={16} color={rec.color} />
                      <span style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>
                        {rec.title}
                      </span>
                    </div>
                    <span
                      style={{
                        background: `${rec.color}18`,
                        color: rec.color,
                        borderRadius: 6,
                        padding: '3px 10px',
                        fontSize: 11,
                        fontWeight: 700,
                        flexShrink: 0,
                        marginLeft: 12,
                      }}
                    >
                      {rec.priority}
                    </span>
                  </div>
                  <p style={{ color: '#8B8FA8', fontSize: 13, margin: '0 0 12px', lineHeight: 1.5 }}>
                    {rec.description}
                  </p>
                  <div
                    style={{
                      background: 'rgba(249,115,22,0.06)',
                      border: '1px solid rgba(249,115,22,0.15)',
                      borderRadius: 10,
                      padding: '10px 14px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                    }}
                  >
                    <Lightbulb size={15} color="#F97316" style={{ flexShrink: 0, marginTop: 1 }} />
                    <div>
                      <div style={{ color: '#F97316', fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                        Решение через РАБОТАЮ
                      </div>
                      <div style={{ color: '#E2E4EC', fontSize: 13 }}>{rec.solution}</div>
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      color: '#1D9E75',
                      fontSize: 12,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <Target size={13} />
                    Ожидаемый эффект: {rec.impact}
                  </div>
                </div>
              ))}
            </div>

            {/* Таблица боль → решение */}
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '16px 24px',
                  borderBottom: '1px solid #232638',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: 'rgba(249,115,22,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FileText size={16} color="#F97316" />
                </div>
                <div style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>
                  Как РАБОТАЮ решает эти проблемы
                </div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#13151C' }}>
                    <th style={{ padding: '10px 24px', color: '#8B8FA8', fontSize: 12, fontWeight: 600, textAlign: 'left', width: '45%' }}>
                      Боль предприятия
                    </th>
                    <th style={{ padding: '10px 24px', color: '#8B8FA8', fontSize: 12, fontWeight: 600, textAlign: 'left' }}>
                      Решение РАБОТАЮ
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PAIN_SOLUTIONS.map((row, i) => (
                    <tr key={i} style={{ borderTop: '1px solid #232638' }}>
                      <td style={{ padding: '14px 24px', color: '#E24B4A', fontSize: 13 }}>
                        <div className="flex items-center gap-2">
                          <AlertCircle size={13} color="#E24B4A" />
                          {row.pain}
                        </div>
                      </td>
                      <td style={{ padding: '14px 24px', color: '#1D9E75', fontSize: 13 }}>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={13} color="#1D9E75" />
                          {row.solution}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Кнопки */}
            <div className="flex gap-3">
              <button
                style={{
                  flex: 1,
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
                <FileText size={18} />
                Скачать отчёт PDF
              </button>
              <button
                onClick={() => { setStep(1); setFileUploaded(false); setAnalysisProgress(0); setCurrentAnalysisStep(0); }}
                style={{
                  flex: 1,
                  height: 52,
                  borderRadius: 14,
                  background: '#1A1D26',
                  border: '1px solid #232638',
                  color: '#fff',
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Новый аудит
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HRAudit;
