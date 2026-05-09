// HL-03 · ИИ-генерация курса из PDF · P1
import React, { useState, useRef } from 'react';
import { ArrowLeft, Upload, FileText, Sparkles, CheckCircle2, Edit3, Rocket, ChevronDown, ChevronUp } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

type Step = 'upload' | 'processing' | 'result';

const PROCESS_STEPS = [
  { id: 0, label: 'Загрузка файла',         icon: Upload     },
  { id: 1, label: 'Извлечение текста',       icon: FileText   },
  { id: 2, label: 'Структурирование курса',  icon: Sparkles   },
  { id: 3, label: 'Генерация тестов',        icon: CheckCircle2 },
];

// TODO: заменить на API (Gemini генерация)
const MOCK_RESULT = {
  title: 'Токарная обработка металлов',
  modules: [
    {
      id: '1', title: 'Основы токарного дела', lessons: 3,
      items: ['Введение в токарное дело', 'Виды токарных станков', 'Техника безопасности'],
    },
    {
      id: '2', title: 'Инструменты и оснастка', lessons: 4,
      items: ['Режущий инструмент', 'Зажимные патроны', 'Измерительный инструмент', 'Уход за инструментом'],
    },
    {
      id: '3', title: 'Технология обработки', lessons: 5,
      items: ['Обтачивание цилиндрических поверхностей', 'Нарезание резьбы', 'Обработка конических поверхностей', 'Отрезание заготовок', 'Контроль качества'],
    },
    {
      id: '4', title: 'Тесты и практика', lessons: 2,
      items: ['Итоговый тест (12 вопросов)', 'Практическое задание'],
    },
  ],
};

interface HRCourseAIProps {
  onBack: () => void;
}

const HRCourseAI = ({ onBack }: HRCourseAIProps) => {
  const [step, setStep]           = useState<Step>('upload');
  const [fileName, setFileName]   = useState('');
  const [progress, setProgress]   = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [expanded, setExpanded]   = useState<Record<string, boolean>>({ '1': true });
  const [dragOver, setDragOver]   = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const startProcessing = (name: string) => {
    setFileName(name);
    setStep('processing');
    setProgress(0);
    setCurrentStep(0);

    const stepDuration = 900;
    PROCESS_STEPS.forEach((_, i) => {
      setTimeout(() => {
        setCurrentStep(i);
        setProgress(Math.round(((i + 1) / PROCESS_STEPS.length) * 100));
      }, i * stepDuration);
    });
    setTimeout(() => { setStep('result'); setProgress(100); }, PROCESS_STEPS.length * stepDuration + 300);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) startProcessing(file.name);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) startProcessing(file.name);
  };

  const totalLessons = MOCK_RESULT.modules.reduce((s, m) => s + m.lessons, 0);

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-training" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>ИИ-генерация курса</h1>
              <span className="px-2 py-1 rounded-lg"
                style={{ fontSize: 11, fontWeight: 700, color: '#F97316', background: 'rgba(249,115,22,0.1)' }}>
                Gemini AI
              </span>
            </div>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Загрузите документ — получите готовый курс за минуту</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* ШАГ 1: Загрузка */}
          {step === 'upload' && (
            <div>
              <input ref={fileRef} type="file" accept=".pdf,.docx,.pptx" onChange={handleFileChange} style={{ display: 'none' }} />
              <div
                onClick={() => fileRef.current?.click()}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className="rounded-2xl flex flex-col items-center justify-center cursor-pointer"
                style={{
                  minHeight: 280, border: `2px dashed ${dragOver ? '#F97316' : '#232638'}`,
                  background: dragOver ? 'rgba(249,115,22,0.04)' : '#1A1D26',
                  transition: 'all 0.2s',
                }}>
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: 'rgba(249,115,22,0.1)' }}>
                  <Upload size={36} color="#F97316" />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>
                  Загрузите документ
                </h3>
                <p style={{ fontSize: 14, color: '#8B8FA8', marginBottom: 4 }}>
                  Перетащите файл или нажмите для выбора
                </p>
                <p style={{ fontSize: 12, color: '#4B4F63' }}>PDF · DOCX · PPTX · до 50 МБ</p>
              </div>

              <div className="mt-6 rounded-2xl p-5"
                style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.2)' }}>
                <div className="flex items-start gap-3">
                  <Sparkles size={16} color="#F97316" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#F97316', marginBottom: 4 }}>Что умеет ИИ-генератор</p>
                    <ul style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.8 }}>
                      <li>• Извлекает структуру из любого документа</li>
                      <li>• Генерирует тесты по ключевым темам</li>
                      <li>• Разбивает на уроки оптимальной длины</li>
                      <li>• Предлагает практические задания</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ШАГ 2: Обработка */}
          {step === 'processing' && (
            <div>
              <div className="rounded-2xl p-8 text-center mb-6"
                style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(249,115,22,0.1)' }}>
                  <Sparkles size={28} color="#F97316" />
                </div>
                <p style={{ fontSize: 14, color: '#8B8FA8', marginBottom: 4 }}>Обрабатываю файл</p>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginBottom: 20 }}>{fileName}</p>

                {/* Прогресс-бар */}
                <div style={{ height: 8, borderRadius: 99, background: '#232638', overflow: 'hidden', marginBottom: 8 }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: '#F97316', borderRadius: 99, transition: 'width 0.8s ease' }} />
                </div>
                <p style={{ fontSize: 13, color: '#F97316', fontWeight: 600 }}>{progress}%</p>
              </div>

              {/* Шаги */}
              <div className="space-y-3">
                {PROCESS_STEPS.map((ps, i) => {
                  const Icon = ps.icon;
                  const isDone = i < currentStep;
                  const isActive = i === currentStep;
                  return (
                    <div key={ps.id} className="flex items-center gap-4 rounded-xl px-4 py-3"
                      style={{ background: isDone ? 'rgba(29,158,117,0.06)' : isActive ? 'rgba(249,115,22,0.06)' : '#1A1D26',
                        border: `1px solid ${isDone ? 'rgba(29,158,117,0.2)' : isActive ? 'rgba(249,115,22,0.2)' : '#232638'}` }}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: isDone ? 'rgba(29,158,117,0.1)' : isActive ? 'rgba(249,115,22,0.1)' : '#232638' }}>
                        {isDone
                          ? <CheckCircle2 size={18} color="#1D9E75" />
                          : <Icon size={18} color={isActive ? '#F97316' : '#4B4F63'} />
                        }
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 500, color: isDone ? '#1D9E75' : isActive ? '#FFFFFF' : '#4B4F63' }}>
                        {ps.label}
                        {isActive && <span style={{ marginLeft: 8, opacity: 0.6 }}>...</span>}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ШАГ 3: Результат */}
          {step === 'result' && (
            <div>
              <div className="rounded-2xl p-5 mb-5 flex items-center gap-4"
                style={{ background: 'rgba(29,158,117,0.06)', border: '1px solid rgba(29,158,117,0.25)' }}>
                <CheckCircle2 size={24} color="#1D9E75" />
                <div className="flex-1">
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#1D9E75' }}>Курс успешно сгенерирован!</p>
                  <p style={{ fontSize: 13, color: '#8B8FA8' }}>
                    {MOCK_RESULT.modules.length} модуля · {totalLessons} уроков · из файла «{fileName || 'document.pdf'}»
                  </p>
                </div>
                <button onClick={() => setStep('upload')}
                  style={{ fontSize: 12, color: '#8B8FA8', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                  Загрузить другой
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden mb-5"
                style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                {/* Заголовок курса */}
                <div className="px-5 py-4" style={{ borderBottom: '1px solid #232638' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: 'rgba(249,115,22,0.1)' }}>
                      <FileText size={18} color="#F97316" />
                    </div>
                    <div>
                      <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{MOCK_RESULT.title}</p>
                      <p style={{ fontSize: 12, color: '#8B8FA8' }}>{MOCK_RESULT.modules.length} модуля · {totalLessons} уроков</p>
                    </div>
                  </div>
                </div>

                {/* Модули */}
                {MOCK_RESULT.modules.map((mod, i) => (
                  <div key={mod.id} style={{ borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                    <button
                      onClick={() => setExpanded(prev => ({ ...prev, [mod.id]: !prev[mod.id] }))}
                      className="w-full flex items-center justify-between px-5 py-3.5"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
                          style={{ background: 'rgba(249,115,22,0.1)', color: '#F97316' }}>
                          {i + 1}
                        </span>
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#E2E4EC' }}>{mod.title}</span>
                        <span style={{ fontSize: 12, color: '#4B4F63' }}>{mod.lessons} уроков</span>
                      </div>
                      {expanded[mod.id]
                        ? <ChevronUp size={16} color="#8B8FA8" />
                        : <ChevronDown size={16} color="#8B8FA8" />
                      }
                    </button>
                    {expanded[mod.id] && (
                      <div className="px-5 pb-3">
                        {mod.items.map((item, j) => (
                          <div key={j} className="flex items-center gap-2 py-1.5">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#4B4F63' }} />
                            <span style={{ fontSize: 13, color: '#8B8FA8' }}>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Кнопки действий */}
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 rounded-xl"
                  style={{ height: 52, background: '#1A1D26', border: '1px solid #232638', fontSize: 14, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
                  <Edit3 size={16} />
                  Редактировать
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 rounded-xl"
                  style={{ height: 52, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                  <Rocket size={16} />
                  Опубликовать сразу
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HRCourseAI;
