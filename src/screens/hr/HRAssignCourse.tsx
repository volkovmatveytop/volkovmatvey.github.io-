// HL-04 · Назначение курса · P2
import React, { useState } from 'react';
import {
  BookOpen, Users, Calendar, CheckCircle2, ChevronDown,
  X, Search, AlertCircle, Clock
} from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

interface HRAssignCourseProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const MOCK_COURSES = [
  { id: 'c1', name: 'Инструктаж по технике безопасности', type: 'Обязательный', duration: '2 ч' },
  { id: 'c2', name: 'Работа с электроинструментом', type: 'Обязательный', duration: '4 ч' },
  { id: 'c3', name: 'Охрана труда: базовый курс', type: 'Обязательный', duration: '6 ч' },
  { id: 'c4', name: 'Повышение разряда: слесарное дело', type: 'По желанию', duration: '12 ч' },
  { id: 'c5', name: 'Коммуникации в производственной среде', type: 'По желанию', duration: '3 ч' },
  { id: 'c6', name: 'Первая помощь на производстве', type: 'Обязательный', duration: '4 ч' },
];

const MOCK_AUDIENCE_OPTIONS = [
  { id: 'all', label: 'Весь завод', count: 487, icon: '🏭' },
  { id: 'shop1', label: 'Цех №1', count: 124, icon: '🔧' },
  { id: 'shop2', label: 'Цех №2', count: 98, icon: '⚙️' },
  { id: 'shop3', label: 'Цех №3', count: 87, icon: '🔩' },
  { id: 'shop4', label: 'Цех №4', count: 112, icon: '🏗️' },
  { id: 'rank3', label: 'Разряд 3', count: 143, icon: '⭐' },
  { id: 'rank4', label: 'Разряд 4', count: 201, icon: '⭐' },
  { id: 'newbies', label: 'Новые сотрудники', count: 32, icon: '👤' },
];

// TODO: заменить на API
const MOCK_RECENT = [
  { course: 'Инструктаж по ТБ', audience: 'Цех №2', date: '2 мая 2025', assigned: 98, completed: 67 },
  { course: 'Охрана труда: базовый', audience: 'Весь завод', date: '15 апр 2025', assigned: 487, completed: 421 },
  { course: 'Работа с электроинструментом', audience: 'Цех №1', date: '3 апр 2025', assigned: 124, completed: 119 },
];

const HRAssignCourse = ({ onBack, onNavigate }: HRAssignCourseProps) => {
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [courseDropdownOpen, setCourseDropdownOpen] = useState(false);
  const [selectedAudience, setSelectedAudience] = useState<string[]>([]);
  const [deadline, setDeadline] = useState('');
  const [isMandatory, setIsMandatory] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [notify, setNotify] = useState(true);

  const filteredCourses = MOCK_COURSES.filter(c =>
    c.name.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const selectedCourseData = MOCK_COURSES.find(c => c.id === selectedCourse);

  const toggleAudience = (id: string) => {
    if (id === 'all') {
      setSelectedAudience(prev => prev.includes('all') ? [] : ['all']);
      return;
    }
    setSelectedAudience(prev => {
      const withoutAll = prev.filter(a => a !== 'all');
      return withoutAll.includes(id)
        ? withoutAll.filter(a => a !== id)
        : [...withoutAll, id];
    });
  };

  const totalSelected = selectedAudience.includes('all')
    ? 487
    : MOCK_AUDIENCE_OPTIONS
        .filter(o => selectedAudience.includes(o.id))
        .reduce((sum, o) => sum + o.count, 0);

  const canSubmit = selectedCourse && selectedAudience.length > 0 && deadline;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-training" onNavigate={onNavigate} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32, maxWidth: 1160 }}>
        {/* Заголовок */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 800, margin: 0 }}>
            Назначение курса
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 14, margin: '4px 0 0' }}>
            Выберите курс, аудиторию и срок прохождения
          </p>
        </div>

        {/* Уведомление об успехе */}
        {submitted && (
          <div
            style={{
              background: 'rgba(29,158,117,0.12)',
              border: '1px solid rgba(29,158,117,0.3)',
              borderRadius: 12,
              padding: '14px 18px',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <CheckCircle2 size={18} color="#1D9E75" />
            <span style={{ color: '#1D9E75', fontSize: 14, fontWeight: 600 }}>
              Курс назначен! Сотрудники получат уведомление.
            </span>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
          {/* Левая форма */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Выбор курса */}
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: '20px 24px',
              }}
            >
              <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
                <BookOpen size={18} color="#F97316" />
                <span style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>Курс</span>
              </div>

              {/* Дропдаун */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setCourseDropdownOpen(!courseDropdownOpen)}
                  style={{
                    width: '100%',
                    height: 48,
                    borderRadius: 12,
                    background: '#13151C',
                    border: `1px solid ${courseDropdownOpen ? '#F97316' : '#232638'}`,
                    padding: '0 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    color: selectedCourseData ? '#fff' : '#4B4F63',
                    fontSize: 14,
                  }}
                >
                  <span>
                    {selectedCourseData ? selectedCourseData.name : 'Выберите курс...'}
                  </span>
                  <ChevronDown
                    size={16}
                    color="#8B8FA8"
                    style={{
                      transform: courseDropdownOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s',
                    }}
                  />
                </button>

                {courseDropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      right: 0,
                      marginTop: 4,
                      background: '#1A1D26',
                      border: '1px solid #232638',
                      borderRadius: 12,
                      zIndex: 50,
                      overflow: 'hidden',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                    }}
                  >
                    {/* Поиск */}
                    <div
                      style={{
                        padding: '8px 12px',
                        borderBottom: '1px solid #232638',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <Search size={14} color="#8B8FA8" />
                      <input
                        value={courseSearch}
                        onChange={e => setCourseSearch(e.target.value)}
                        placeholder="Поиск курса..."
                        autoFocus
                        style={{
                          background: 'transparent',
                          border: 'none',
                          outline: 'none',
                          color: '#fff',
                          fontSize: 13,
                          flex: 1,
                        }}
                      />
                    </div>
                    {/* Список */}
                    <div style={{ maxHeight: 240, overflowY: 'auto' }}>
                      {filteredCourses.map(c => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setSelectedCourse(c.id);
                            setCourseDropdownOpen(false);
                            setCourseSearch('');
                          }}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            background: selectedCourse === c.id ? 'rgba(249,115,22,0.08)' : 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            borderBottom: '1px solid #1A1D26',
                          }}
                        >
                          <div>
                            <div style={{ color: '#fff', fontSize: 13, textAlign: 'left', fontWeight: 500 }}>
                              {c.name}
                            </div>
                            <div style={{ color: '#8B8FA8', fontSize: 11, marginTop: 2 }}>
                              {c.type} · {c.duration}
                            </div>
                          </div>
                          {selectedCourse === c.id && (
                            <CheckCircle2 size={16} color="#F97316" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Инфо о выбранном курсе */}
              {selectedCourseData && (
                <div
                  style={{
                    background: 'rgba(249,115,22,0.06)',
                    border: '1px solid rgba(249,115,22,0.15)',
                    borderRadius: 10,
                    padding: '10px 14px',
                    marginTop: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <BookOpen size={16} color="#F97316" />
                  <div>
                    <div style={{ color: '#E2E4EC', fontSize: 13, fontWeight: 600 }}>
                      {selectedCourseData.name}
                    </div>
                    <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>
                      {selectedCourseData.type} · {selectedCourseData.duration}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Аудитория */}
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: '20px 24px',
              }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
                <div className="flex items-center gap-2">
                  <Users size={18} color="#378ADD" />
                  <span style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>Аудитория</span>
                </div>
                {selectedAudience.length > 0 && (
                  <span
                    style={{
                      background: 'rgba(249,115,22,0.12)',
                      color: '#F97316',
                      borderRadius: 20,
                      padding: '3px 10px',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {totalSelected} сотрудников
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                {MOCK_AUDIENCE_OPTIONS.map(opt => {
                  const active = selectedAudience.includes(opt.id);
                  const disabled = opt.id !== 'all' && selectedAudience.includes('all');
                  return (
                    <button
                      key={opt.id}
                      onClick={() => !disabled && toggleAudience(opt.id)}
                      style={{
                        height: 52,
                        borderRadius: 10,
                        background: active ? 'rgba(249,115,22,0.1)' : '#13151C',
                        border: `1px solid ${active ? '#F97316' : '#232638'}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '0 14px',
                        cursor: disabled ? 'not-allowed' : 'pointer',
                        opacity: disabled ? 0.4 : 1,
                        transition: 'all 0.15s',
                      }}
                    >
                      <span style={{ fontSize: 16 }}>{opt.icon}</span>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ color: active ? '#F97316' : '#E2E4EC', fontSize: 13, fontWeight: active ? 700 : 500 }}>
                          {opt.label}
                        </div>
                        <div style={{ color: '#8B8FA8', fontSize: 11 }}>{opt.count} чел.</div>
                      </div>
                      {active && (
                        <CheckCircle2 size={14} color="#F97316" style={{ marginLeft: 'auto' }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Срок и настройки */}
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              {/* Дедлайн */}
              <div>
                <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
                  <Calendar size={16} color="#8B8FA8" />
                  <span style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>Срок прохождения</span>
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    height: 48,
                    borderRadius: 12,
                    background: '#13151C',
                    border: `1px solid ${deadline ? '#F97316' : '#232638'}`,
                    padding: '0 14px',
                    color: deadline ? '#fff' : '#4B4F63',
                    fontSize: 14,
                    fontFamily: 'Inter, sans-serif',
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                    outline: 'none',
                  }}
                />
              </div>

              {/* Обязательный курс */}
              <div className="flex items-center justify-between">
                <div>
                  <div style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>Обязательный</div>
                  <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>
                    Рабочий не сможет закрыть уведомление до прохождения
                  </div>
                </div>
                <button
                  onClick={() => setIsMandatory(!isMandatory)}
                  style={{
                    width: 48,
                    height: 26,
                    borderRadius: 13,
                    background: isMandatory ? '#F97316' : '#232638',
                    border: 'none',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 0.2s',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: '#fff',
                      position: 'absolute',
                      top: 3,
                      left: isMandatory ? 25 : 3,
                      transition: 'left 0.2s',
                    }}
                  />
                </button>
              </div>

              {/* Push-уведомление */}
              <div className="flex items-center justify-between">
                <div>
                  <div style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>Push-уведомление</div>
                  <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>
                    Отправить уведомление в PWA при назначении
                  </div>
                </div>
                <button
                  onClick={() => setNotify(!notify)}
                  style={{
                    width: 48,
                    height: 26,
                    borderRadius: 13,
                    background: notify ? '#F97316' : '#232638',
                    border: 'none',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 0.2s',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: '#fff',
                      position: 'absolute',
                      top: 3,
                      left: notify ? 25 : 3,
                      transition: 'left 0.2s',
                    }}
                  />
                </button>
              </div>
            </div>

            {/* Кнопка */}
            {!canSubmit && (
              <div
                style={{
                  background: 'rgba(239,159,39,0.08)',
                  border: '1px solid rgba(239,159,39,0.2)',
                  borderRadius: 10,
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <AlertCircle size={14} color="#EF9F27" />
                <span style={{ color: '#EF9F27', fontSize: 12 }}>
                  {!selectedCourse
                    ? 'Выберите курс'
                    : !selectedAudience.length
                    ? 'Выберите аудиторию'
                    : 'Укажите срок прохождения'}
                </span>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              style={{
                height: 52,
                borderRadius: 14,
                background: canSubmit ? '#F97316' : '#232638',
                border: 'none',
                color: canSubmit ? '#fff' : '#4B4F63',
                fontSize: 15,
                fontWeight: 700,
                cursor: canSubmit ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <CheckCircle2 size={18} />
              Назначить
              {canSubmit && totalSelected > 0 && ` · ${totalSelected} сотрудников`}
            </button>
          </div>

          {/* Правая панель — история */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #232638' }}>
                <div style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>
                  Последние назначения
                </div>
              </div>
              <div style={{ padding: '4px 0' }}>
                {MOCK_RECENT.map((r, i) => {
                  const pct = Math.round((r.completed / r.assigned) * 100);
                  return (
                    <div
                      key={i}
                      style={{
                        padding: '14px 20px',
                        borderBottom: i < MOCK_RECENT.length - 1 ? '1px solid #13151C' : 'none',
                      }}
                    >
                      <div style={{ color: '#E2E4EC', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                        {r.course}
                      </div>
                      <div style={{ color: '#8B8FA8', fontSize: 11, marginBottom: 8 }}>
                        {r.audience} · {r.date}
                      </div>
                      {/* Прогресс */}
                      <div style={{ marginBottom: 4 }}>
                        <div
                          style={{
                            height: 4,
                            background: '#232638',
                            borderRadius: 2,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              height: '100%',
                              width: `${pct}%`,
                              background: pct >= 80 ? '#1D9E75' : '#F97316',
                              borderRadius: 2,
                            }}
                          />
                        </div>
                      </div>
                      <div style={{ color: '#8B8FA8', fontSize: 11 }}>
                        Пройдено:{' '}
                        <span style={{ color: pct >= 80 ? '#1D9E75' : '#EF9F27', fontWeight: 600 }}>
                          {r.completed} / {r.assigned} ({pct}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Подсказка */}
            <div
              style={{
                background: 'rgba(55,138,221,0.08)',
                border: '1px solid rgba(55,138,221,0.2)',
                borderRadius: 12,
                padding: '14px 16px',
              }}
            >
              <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
                <Clock size={14} color="#378ADD" />
                <span style={{ color: '#378ADD', fontSize: 13, fontWeight: 600 }}>Рекомендации</span>
              </div>
              <ul style={{ color: '#8B8FA8', fontSize: 12, margin: 0, padding: '0 0 0 16px', lineHeight: 1.8 }}>
                <li>Ставьте срок от 7 до 14 дней для обязательных курсов</li>
                <li>Для ТБ-курсов включайте «Обязательный»</li>
                <li>Отправляйте push до начала смены (7:00–8:00)</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRAssignCourse;
