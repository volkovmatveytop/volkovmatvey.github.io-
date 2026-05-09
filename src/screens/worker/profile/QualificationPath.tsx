// P-03 · Путь квалификации · P1
import React from 'react';
import { CheckCircle2, Lock, ArrowLeft, ChevronRight } from 'lucide-react';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const CURRENT_GRADE = 4;

const GRADES = [
  {
    grade: 2,
    title: '2 разряд',
    completed: true,
    date: 'Апрель 2019',
    skills: ['Базовое управление станком', 'Техника безопасности', 'Чтение чертежей'],
  },
  {
    grade: 3,
    title: '3 разряд',
    completed: true,
    date: 'Сентябрь 2020',
    skills: ['Токарная обработка (базовый)', 'Настройка инструментов', 'ОТК-контроль'],
  },
  {
    grade: 4,
    title: '4 разряд (текущий)',
    completed: true,
    date: 'Март 2022',
    skills: ['ЧПУ Siemens Sinumerik', 'Сложная токарная обработка', 'Наставничество'],
  },
  {
    grade: 5,
    title: '5 разряд',
    completed: false,
    date: null,
    progress: 68,
    skills: ['Программирование ЧПУ', 'Фрезерная обработка', 'Допуск к аттестации'],
    requirements: [
      { label: 'Пройдено курсов обучения', done: 3, total: 5, completed: false },
      { label: 'Часов в смене (>6 мес)',   done: 1, total: 2, completed: false },
      { label: 'Оценка мастера ≥ 4.5',     done: 1, total: 1, completed: true  },
      { label: 'Аттестация по ТБ',          done: 1, total: 1, completed: true  },
    ],
  },
  {
    grade: 6,
    title: '6 разряд',
    completed: false,
    date: null,
    progress: 0,
    skills: ['Разработка техпроцессов', 'Руководство бригадой', 'Экспертная диагностика'],
    requirements: [],
    locked: true,
  },
];

const QualificationPath = () => (
  <div className="min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
    {/* Шапка */}
    <div style={{ padding: '20px 20px 0' }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>
        Путь квалификации
      </h1>
      <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 20 }}>
        Ваш прогресс к 6 разряду
      </p>

      {/* Прогресс общий */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '16px 18px', marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: '#8B8FA8' }}>Общий прогресс</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#F97316' }}>4 из 6 разрядов · 60%</span>
        </div>
        <div style={{ height: 8, background: '#232638', borderRadius: 99 }}>
          <div style={{ height: '100%', width: '60%', background: '#F97316', borderRadius: 99 }} />
        </div>
      </div>
    </div>

    {/* Вертикальная дорожка */}
    <div style={{ padding: '0 20px 120px', position: 'relative' }}>
      {/* Вертикальная линия */}
      <div style={{ position: 'absolute', left: 44, top: 0, bottom: 120, width: 2, background: '#232638' }} />

      {GRADES.map((g, i) => {
        const isCurrent = g.grade === CURRENT_GRADE;
        const isLocked  = (g as { locked?: boolean }).locked;
        const isCompleted = g.completed;

        let dotBg    = '#232638';
        let dotBorder = '#232638';
        let dotColor = '#4B4F63';
        if (isCompleted) { dotBg = '#1D9E75'; dotBorder = '#1D9E75'; dotColor = '#FFFFFF'; }
        if (isCurrent)   { dotBg = '#F97316'; dotBorder = '#F97316'; dotColor = '#FFFFFF'; }
        if (isLocked)    { dotBg = '#13151C'; dotBorder = '#232638'; }

        return (
          <div key={g.grade} style={{ display: 'flex', gap: 16, marginBottom: 20, position: 'relative' }}>
            {/* Dot */}
            <div style={{ flexShrink: 0, width: 48, display: 'flex', justifyContent: 'center', paddingTop: 4 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: dotBg, border: `2px solid ${dotBorder}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 1,
              }}>
                {isCompleted && !isCurrent
                  ? <CheckCircle2 size={16} color={dotColor} />
                  : isLocked
                    ? <Lock size={14} color="#4B4F63" />
                    : <span style={{ fontSize: 11, fontWeight: 700, color: dotColor }}>{g.grade}</span>
                }
              </div>
            </div>

            {/* Карточка */}
            <div style={{
              flex: 1, background: isCurrent ? 'rgba(249,115,22,0.06)' : '#1A1D26',
              border: `1px solid ${isCurrent ? 'rgba(249,115,22,0.3)' : '#232638'}`,
              borderRadius: 16, padding: '14px 16px',
              opacity: isLocked ? 0.4 : 1,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: isCurrent ? '#F97316' : isCompleted ? '#1D9E75' : '#8B8FA8' }}>
                    {g.title}
                  </span>
                  {isCurrent && (
                    <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 600, color: '#F97316', background: 'rgba(249,115,22,0.15)', padding: '2px 8px', borderRadius: 20 }}>
                      СЕЙЧАС
                    </span>
                  )}
                </div>
                {g.date && <span style={{ fontSize: 11, color: '#4B4F63' }}>{g.date}</span>}
              </div>

              {/* Навыки */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: (g as { requirements?: unknown[] }).requirements?.length ? 12 : 0 }}>
                {g.skills.map((s, si) => (
                  <span key={si} style={{
                    fontSize: 11, padding: '3px 8px', borderRadius: 20,
                    background: isCompleted ? 'rgba(29,158,117,0.1)' : '#232638',
                    color: isCompleted ? '#1D9E75' : '#8B8FA8',
                  }}>
                    {s}
                  </span>
                ))}
              </div>

              {/* Требования (для незавершённых) */}
              {!isCompleted && !isLocked && (g as { requirements?: { label: string; done: number; total: number; completed: boolean }[] }).requirements?.map((req, ri) => (
                <div key={ri} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: ri < ((g as { requirements: unknown[] }).requirements.length - 1) ? 8 : 0 }}>
                  <CheckCircle2 size={14} color={req.completed ? '#1D9E75' : '#4B4F63'} />
                  <span style={{ fontSize: 12, color: req.completed ? '#1D9E75' : '#8B8FA8', flex: 1 }}>{req.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: req.completed ? '#1D9E75' : '#F97316' }}>
                    {req.done}/{req.total}
                  </span>
                </div>
              ))}

              {/* Прогресс-бар для следующего уровня */}
              {!isCompleted && !isLocked && typeof (g as { progress?: number }).progress === 'number' && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: '#4B4F63' }}>Готовность к аттестации</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#F97316' }}>{(g as { progress: number }).progress}%</span>
                  </div>
                  <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
                    <div style={{ height: '100%', width: `${(g as { progress: number }).progress}%`, background: '#F97316', borderRadius: 99 }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>

    <BottomNavBar activeScreen="profile" onNavigate={() => {}} />
  </div>
);

export default QualificationPath;
