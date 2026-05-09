// HL-02 · Конструктор курса · P1
import React, { useState } from 'react';
import { ArrowLeft, Plus, GripVertical, FileText, Video, HelpCircle, ClipboardCheck, Eye, Save, Upload, Trash2, ChevronRight } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

type LessonType = 'text' | 'video' | 'quiz' | 'practice';

interface Lesson {
  id: string;
  type: LessonType;
  title: string;
}

const LESSON_ICON: Record<LessonType, React.ElementType> = {
  text:     FileText,
  video:    Video,
  quiz:     HelpCircle,
  practice: ClipboardCheck,
};
const LESSON_COLOR: Record<LessonType, string> = {
  text:     '#378ADD',
  video:    '#F97316',
  quiz:     '#EF9F27',
  practice: '#1D9E75',
};
const LESSON_LABEL: Record<LessonType, string> = {
  text:     'Текст',
  video:    'Видео',
  quiz:     'Тест',
  practice: 'Практика',
};

const INITIAL_LESSONS: Lesson[] = [
  { id: '1', type: 'text',     title: 'Введение в курс' },
  { id: '2', type: 'video',    title: 'Демонстрация оборудования' },
  { id: '3', type: 'quiz',     title: 'Проверочный тест' },
  { id: '4', type: 'practice', title: 'Практическое задание' },
];

interface HRCourseBuilderProps {
  onBack: () => void;
}

const HRCourseBuilder = ({ onBack }: HRCourseBuilderProps) => {
  const [lessons, setLessons]   = useState<Lesson[]>(INITIAL_LESSONS);
  const [selected, setSelected] = useState<string>('1');
  const [courseName, setCourseName]   = useState('Работа с ЧПУ станками');
  const [coins, setCoins]             = useState('500');
  const [rent, setRent]               = useState('200');
  const [mandatory, setMandatory]     = useState(true);
  const [deadline, setDeadline]       = useState('14');
  const [audience, setAudience]       = useState('Цех №4');
  const [lessonContent, setLessonContent] = useState<Record<string, string>>({
    '1': 'Добро пожаловать на курс по работе с ЧПУ станками. В этом уроке мы рассмотрим основные принципы работы станков с числовым программным управлением.',
    '2': '',
    '3': '',
    '4': '',
  });
  const [saved, setSaved] = useState(false);
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const addLesson = (type: LessonType) => {
    const id = String(Date.now());
    const newLesson: Lesson = { id, type, title: `${LESSON_LABEL[type]} ${lessons.filter(l => l.type === type).length + 1}` };
    setLessons(prev => [...prev, newLesson]);
    setSelected(id);
  };

  const removeLesson = (id: string) => {
    setLessons(prev => prev.filter(l => l.id !== id));
    if (selected === id && lessons.length > 1) {
      setSelected(lessons.find(l => l.id !== id)?.id ?? '');
    }
  };

  const selectedLesson = lessons.find(l => l.id === selected);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-training" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        {/* Шапка */}
        <div className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid #232638', flexShrink: 0 }}>
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={18} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>Конструктор курса</h1>
              <p style={{ fontSize: 12, color: '#8B8FA8' }}>{courseName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleSave}
              className="flex items-center gap-2 px-4 rounded-xl"
              style={{ height: 40, background: saved ? '#1D9E75' : '#232638', border: 'none', fontSize: 13, fontWeight: 600, color: saved ? '#FFFFFF' : '#E2E4EC', cursor: 'pointer', transition: 'background 0.3s' }}>
              <Save size={15} />
              {saved ? 'Сохранено!' : 'Сохранить черновик'}
            </button>
            <button className="flex items-center gap-2 px-4 rounded-xl"
              style={{ height: 40, background: '#1A1D26', border: '1px solid #232638', fontSize: 13, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
              <Eye size={15} />
              Предпросмотр
            </button>
            <button className="flex items-center gap-2 px-4 rounded-xl"
              style={{ height: 40, background: '#F97316', border: 'none', fontSize: 13, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
              <Upload size={15} />
              Опубликовать
            </button>
          </div>
        </div>

        {/* Трёхколоночный layout */}
        <div className="flex flex-1" style={{ overflow: 'hidden' }}>

          {/* Колонка 1: Уроки */}
          <div style={{ width: 260, flexShrink: 0, borderRight: '1px solid #232638', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div className="px-4 py-3" style={{ borderBottom: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Уроки ({lessons.length})
              </p>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
              {lessons.map((l, i) => {
                const Icon = LESSON_ICON[l.type];
                const color = LESSON_COLOR[l.type];
                const isSelected = l.id === selected;
                return (
                  <div key={l.id}
                    onClick={() => setSelected(l.id)}
                    className="flex items-center gap-3 px-4 py-3 cursor-pointer group"
                    style={{ background: isSelected ? 'rgba(249,115,22,0.08)' : 'transparent', borderLeft: isSelected ? '2px solid #F97316' : '2px solid transparent' }}>
                    <GripVertical size={14} color="#4B4F63" style={{ flexShrink: 0 }} />
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}18` }}>
                      <Icon size={13} color={color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p style={{ fontSize: 12, fontWeight: 500, color: isSelected ? '#FFFFFF' : '#E2E4EC', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {i + 1}. {l.title}
                      </p>
                      <p style={{ fontSize: 10, color: color }}>{LESSON_LABEL[l.type]}</p>
                    </div>
                    <button onClick={e => { e.stopPropagation(); removeLesson(l.id); }}
                      className="opacity-0 group-hover:opacity-100"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', transition: 'opacity 0.15s' }}>
                      <Trash2 size={13} color="#E24B4A" />
                    </button>
                  </div>
                );
              })}
            </div>
            {/* Добавить урок */}
            <div className="px-4 py-3" style={{ borderTop: '1px solid #232638' }}>
              <p style={{ fontSize: 11, color: '#4B4F63', marginBottom: 8 }}>Добавить:</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['text', 'video', 'quiz', 'practice'] as LessonType[]).map(t => {
                  const Icon = LESSON_ICON[t];
                  const color = LESSON_COLOR[t];
                  return (
                    <button key={t} onClick={() => addLesson(t)}
                      className="flex items-center gap-1.5 px-2 py-2 rounded-lg"
                      style={{ background: `${color}10`, border: `1px solid ${color}30`, cursor: 'pointer', fontSize: 11, fontWeight: 600, color }}>
                      <Plus size={11} />
                      {LESSON_LABEL[t]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Колонка 2: Редактор */}
          <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
            {selectedLesson ? (
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${LESSON_COLOR[selectedLesson.type]}18` }}>
                    {React.createElement(LESSON_ICON[selectedLesson.type], { size: 17, color: LESSON_COLOR[selectedLesson.type] })}
                  </div>
                  <div className="flex-1">
                    <input
                      value={selectedLesson.title}
                      onChange={e => setLessons(prev => prev.map(l => l.id === selectedLesson.id ? { ...l, title: e.target.value } : l))}
                      className="outline-none bg-transparent w-full"
                      style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', borderBottom: '1px solid #232638', paddingBottom: 4 }}
                    />
                  </div>
                </div>

                {selectedLesson.type === 'text' && (
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 8 }}>Содержание урока</p>
                    <textarea
                      value={lessonContent[selectedLesson.id] || ''}
                      onChange={e => setLessonContent(prev => ({ ...prev, [selectedLesson.id]: e.target.value }))}
                      placeholder="Введите текст урока..."
                      className="w-full rounded-xl px-5 py-4 outline-none resize-none"
                      style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 14, color: '#E2E4EC', minHeight: 320, lineHeight: 1.7 }}
                    />
                  </div>
                )}

                {selectedLesson.type === 'video' && (
                  <div>
                    <div className="rounded-2xl flex flex-col items-center justify-center"
                      style={{ background: '#1A1D26', border: '2px dashed #232638', minHeight: 220, cursor: 'pointer' }}>
                      <Video size={36} color="#4B4F63" style={{ marginBottom: 12 }} />
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#8B8FA8', marginBottom: 4 }}>Загрузить видео</p>
                      <p style={{ fontSize: 12, color: '#4B4F63' }}>MP4, MOV · до 2 ГБ</p>
                    </div>
                    <div className="mt-4">
                      <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Описание к видео</p>
                      <textarea
                        placeholder="Дополнительный текст под видео..."
                        className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                        style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 14, color: '#E2E4EC', minHeight: 80 }}
                      />
                    </div>
                  </div>
                )}

                {selectedLesson.type === 'quiz' && (
                  <div className="space-y-4">
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 4 }}>Вопросы теста</p>
                    {[1, 2].map(q => (
                      <div key={q} className="rounded-xl p-4" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                        <input placeholder={`Вопрос ${q}...`} className="w-full outline-none bg-transparent mb-3"
                          style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', borderBottom: '1px solid #232638', paddingBottom: 8 }} />
                        <div className="grid grid-cols-2 gap-2">
                          {['A', 'B', 'C', 'D'].map(opt => (
                            <input key={opt} placeholder={`Вариант ${opt}`} className="rounded-lg px-3 outline-none"
                              style={{ height: 36, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#E2E4EC' }} />
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span style={{ fontSize: 12, color: '#8B8FA8' }}>Правильный:</span>
                          {['A', 'B', 'C', 'D'].map(opt => (
                            <button key={opt} className="w-7 h-7 rounded-lg flex items-center justify-center"
                              style={{ background: opt === 'A' ? 'rgba(29,158,117,0.15)' : '#232638', border: 'none', fontSize: 12, fontWeight: 700, color: opt === 'A' ? '#1D9E75' : '#8B8FA8', cursor: 'pointer' }}>
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl w-full justify-center"
                      style={{ background: '#1A1D26', border: '1px dashed #232638', fontSize: 13, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                      <Plus size={14} />
                      Добавить вопрос
                    </button>
                  </div>
                )}

                {selectedLesson.type === 'practice' && (
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Описание практического задания</p>
                    <textarea
                      placeholder="Опишите задание для практического выполнения..."
                      className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                      style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 14, color: '#E2E4EC', minHeight: 160 }}
                    />
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 16, marginBottom: 6 }}>Критерии оценки</p>
                    <textarea
                      placeholder="Как мастер должен оценивать выполнение задания..."
                      className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                      style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 14, color: '#E2E4EC', minHeight: 100 }}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-20">
                <ChevronRight size={36} color="#232638" style={{ marginBottom: 12 }} />
                <p style={{ fontSize: 14, color: '#4B4F63' }}>Выберите урок из списка слева</p>
              </div>
            )}
          </div>

          {/* Колонка 3: Настройки курса */}
          <div style={{ width: 280, flexShrink: 0, borderLeft: '1px solid #232638', overflowY: 'auto', padding: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
              Настройки курса
            </p>

            <div className="space-y-4">
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Название</p>
                <input value={courseName} onChange={e => setCourseName(e.target.value)}
                  className="w-full rounded-xl px-3 outline-none"
                  style={{ height: 40, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p style={{ fontSize: 12, color: '#8B8FA8' }}>Обязательный</p>
                  <button onClick={() => setMandatory(m => !m)}
                    style={{ width: 36, height: 20, borderRadius: 10, border: 'none', cursor: 'pointer',
                      background: mandatory ? '#F97316' : '#232638', position: 'relative', transition: 'background 0.2s' }}>
                    <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#FFFFFF', position: 'absolute', top: 2,
                      left: mandatory ? 18 : 2, transition: 'left 0.2s' }} />
                  </button>
                </div>
              </div>

              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Срок прохождения (дней)</p>
                <input type="number" value={deadline} onChange={e => setDeadline(e.target.value)}
                  className="w-full rounded-xl px-3 outline-none"
                  style={{ height: 40, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
              </div>

              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Монеты за прохождение</p>
                <input type="number" value={coins} onChange={e => setCoins(e.target.value)}
                  className="w-full rounded-xl px-3 outline-none"
                  style={{ height: 40, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
              </div>

              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Рента ISN (в мес.)</p>
                <input type="number" value={rent} onChange={e => setRent(e.target.value)}
                  className="w-full rounded-xl px-3 outline-none"
                  style={{ height: 40, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
              </div>

              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Аудитория</p>
                <input value={audience} onChange={e => setAudience(e.target.value)}
                  className="w-full rounded-xl px-3 outline-none"
                  style={{ height: 40, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
              </div>

              <div className="pt-2" style={{ borderTop: '1px solid #232638' }}>
                <p style={{ fontSize: 11, color: '#4B4F63', marginBottom: 8 }}>Итого уроков: {lessons.length}</p>
                {(['text', 'video', 'quiz', 'practice'] as LessonType[]).map(t => {
                  const count = lessons.filter(l => l.type === t).length;
                  if (!count) return null;
                  return (
                    <div key={t} className="flex items-center justify-between py-1">
                      <span style={{ fontSize: 12, color: '#8B8FA8' }}>{LESSON_LABEL[t]}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: LESSON_COLOR[t] }}>{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRCourseBuilder;
