// HL-01 · Управление курсами · P1
import React, { useState } from 'react';
import { ArrowLeft, Plus, Users, CheckCircle2, Star, Archive, Edit2, Send, Sparkles } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const COURSES = [
  { id: '1', title: 'Основы безопасности на производстве', type: 'mandatory', assigned: 487, completed: 412, avgScore: 91, status: 'active' },
  { id: '2', title: 'Работа с ЧПУ станками: Advanced',      type: 'voluntary', assigned: 58,  completed: 24,  avgScore: 88, status: 'active' },
  { id: '3', title: 'Эффективная коммуникация в команде',    type: 'voluntary', assigned: 120, completed: 82,  avgScore: 79, status: 'active' },
  { id: '4', title: 'Лидерство для мастеров',                type: 'mandatory', assigned: 18,  completed: 17,  avgScore: 94, status: 'active' },
  { id: '5', title: 'Экологический менеджмент ISO 14001',    type: 'voluntary', assigned: 45,  completed: 5,   avgScore: 72, status: 'active' },
  { id: '6', title: 'Цифровая грамотность для рабочих',      type: 'mandatory', assigned: 487, completed: 230, avgScore: 83, status: 'active' },
  { id: '7', title: 'Пожарная безопасность (ежегодный)',     type: 'mandatory', assigned: 487, completed: 487, avgScore: 96, status: 'archived' },
];

interface HRTrainingProps {
  onBack: () => void;
  onNavigate?: (s: Screen) => void;
}

const HRTraining = ({ onBack, onNavigate }: HRTrainingProps) => {
  const [showArchived, setShowArchived] = useState(false);
  const [showModal, setShowModal]       = useState(false);
  const nav = (s: Screen) => onNavigate ? onNavigate(s) : onBack();

  const visible = showArchived ? COURSES : COURSES.filter(c => c.status !== 'archived');

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-training" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Управление курсами</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>
                {COURSES.filter(c => c.status === 'active').length} активных курсов
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowArchived(!showArchived)}
              className="flex items-center gap-2 px-4 rounded-xl"
              style={{
                height: 44, background: '#1A1D26', border: '1px solid #232638',
                fontSize: 14, fontWeight: 600,
                color: showArchived ? '#F97316' : '#8B8FA8', cursor: 'pointer',
              }}
            >
              <Archive size={16} />
              {showArchived ? 'Скрыть архив' : 'Архив'}
            </button>
            <button
              onClick={() => onNavigate?.('hr-course-ai')}
              className="flex items-center gap-2 px-4 rounded-xl"
              style={{ height: 44, background: '#1A1D26', border: '1px solid rgba(249,115,22,0.3)', fontSize: 14, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}
            >
              <Sparkles size={16} />
              ИИ-генерация
            </button>
            <button
              onClick={() => onNavigate?.('hr-course-builder')}
              className="flex items-center gap-2 px-5 rounded-xl"
              style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}
            >
              <Plus size={18} />
              Создать курс
            </button>
          </div>
        </div>

        {/* Сводка */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Всего курсов',      value: COURSES.filter(c => c.status === 'active').length,                                                     color: '#378ADD' },
            { label: 'Назначений',        value: COURSES.filter(c => c.status === 'active').reduce((s, c) => s + c.assigned, 0),                         color: '#F97316' },
            { label: 'Завершений',        value: COURSES.filter(c => c.status === 'active').reduce((s, c) => s + c.completed, 0),                         color: '#1D9E75' },
            { label: 'Средний балл',      value: Math.round(COURSES.filter(c => c.status === 'active').reduce((s, c) => s + c.avgScore, 0) / COURSES.filter(c => c.status === 'active').length) + '%', color: '#EF9F27' },
          ].map((m, i) => (
            <div key={i} className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 12, color: '#4B4F63', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 500 }}>{m.label}</p>
              <p style={{ fontSize: 32, fontWeight: 900, color: m.color }}>{m.value}</p>
            </div>
          ))}
        </div>

        {/* Таблица курсов */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          {/* Заголовок */}
          <div className="grid px-6 py-3 border-b" style={{
            gridTemplateColumns: '2fr 110px 100px 100px 90px 160px',
            borderColor: '#232638', background: '#13151C',
          }}>
            {['Курс', 'Тип', 'Назначено', 'Пройдено', 'Ср. балл', 'Действия'].map(h => (
              <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
            ))}
          </div>

          {visible.map((course, i) => {
            const pct = Math.round((course.completed / course.assigned) * 100);
            const isArchived = course.status === 'archived';
            return (
              <div key={course.id} className="grid px-6 py-4 items-center"
                style={{
                  gridTemplateColumns: '2fr 110px 100px 100px 90px 160px',
                  borderTop: i > 0 ? '1px solid #232638' : 'none',
                  opacity: isArchived ? 0.5 : 1,
                }}>
                {/* Название */}
                <div>
                  <p style={{ fontSize: 14, color: '#E2E4EC', fontWeight: 500, marginBottom: 4 }}>{course.title}</p>
                  {/* Прогресс */}
                  <div className="flex items-center gap-2">
                    <div style={{ width: 100, height: 4, background: '#232638', borderRadius: 99 }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: pct === 100 ? '#1D9E75' : '#F97316', borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 11, color: '#4B4F63' }}>{pct}%</span>
                  </div>
                </div>

                {/* Тип */}
                <span className="px-2 py-1 rounded-lg inline-block"
                  style={{
                    fontSize: 11, fontWeight: 600,
                    color: course.type === 'mandatory' ? '#E24B4A' : '#378ADD',
                    background: course.type === 'mandatory' ? 'rgba(226,75,74,0.12)' : 'rgba(55,138,221,0.12)',
                  }}>
                  {course.type === 'mandatory' ? 'Обязательный' : 'Добровольный'}
                </span>

                {/* Назначено */}
                <div className="flex items-center gap-1.5">
                  <Users size={13} color="#4B4F63" />
                  <span style={{ fontSize: 13, color: '#8B8FA8' }}>{course.assigned}</span>
                </div>

                {/* Пройдено */}
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} color={pct === 100 ? '#1D9E75' : '#4B4F63'} />
                  <span style={{ fontSize: 13, color: pct === 100 ? '#1D9E75' : '#8B8FA8' }}>{course.completed}</span>
                </div>

                {/* Средний балл */}
                <div className="flex items-center gap-1">
                  <Star size={13} color="#EF9F27" />
                  <span style={{ fontSize: 13, color: '#EF9F27', fontWeight: 600 }}>{course.avgScore}%</span>
                </div>

                {/* Действия */}
                {!isArchived ? (
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg"
                      style={{ background: 'rgba(249,115,22,0.1)', border: 'none', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                      <Send size={12} />
                      Назначить
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg"
                      style={{ background: '#232638', border: 'none', cursor: 'pointer' }}>
                      <Edit2 size={13} color="#8B8FA8" />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg"
                      style={{ background: '#232638', border: 'none', cursor: 'pointer' }}>
                      <Archive size={13} color="#8B8FA8" />
                    </button>
                  </div>
                ) : (
                  <span style={{ fontSize: 12, color: '#4B4F63' }}>В архиве</span>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* Модал добавления курса */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.7)' }} onClick={() => setShowModal(false)}>
          <div className="w-full max-w-md rounded-3xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}
            onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 20 }}>Новый курс</h3>
            <div className="space-y-4">
              {[
                { label: 'Название курса',   placeholder: 'Введите название...' },
                { label: 'Целевая аудитория', placeholder: 'Весь завод / Цех №4...' },
                { label: 'Срок прохождения', placeholder: 'До 01.06.2025' },
              ].map(f => (
                <div key={f.label}>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>{f.label}</p>
                  <input placeholder={f.placeholder} className="w-full rounded-xl px-4 outline-none"
                    style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                </div>
              ))}
              <div>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Тип</p>
                <div className="flex gap-2">
                  {[['mandatory', 'Обязательный'], ['voluntary', 'Добровольный']].map(([v, l]) => (
                    <button key={v} className="flex-1 rounded-xl"
                      style={{ height: 40, background: v === 'mandatory' ? 'rgba(226,75,74,0.15)' : 'rgba(55,138,221,0.15)', border: 'none',
                        fontSize: 13, fontWeight: 600, color: v === 'mandatory' ? '#E24B4A' : '#378ADD', cursor: 'pointer' }}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl"
                style={{ height: 44, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Отмена
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl"
                style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                Создать
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HRTraining;
