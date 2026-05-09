// AD-01 · Мой план адаптации · P2
import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, ChevronRight, Users, BookOpen, ShieldCheck, Star } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface AdaptationPlanProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onTaskOpen: () => void;
}

// TODO: заменить на API
const MOCK = {
  workerName: 'Виктор',
  currentDay: 12,
  totalDays: 90,
  masterId: 'master1',
};

const STAGES = [
  {
    id: 's1',
    label: 'День 1',
    sublabel: 'Знакомство',
    icon: Users,
    color: '#1D9E75',
    done: true,
    tasks: ['Познакомился с мастером', 'Прошёл вводный инструктаж', 'Получил доступ к РАБОТАЮ'],
  },
  {
    id: 's2',
    label: 'Неделя 1',
    sublabel: 'Первые задачи',
    icon: CheckCircle2,
    color: '#1D9E75',
    done: true,
    tasks: ['Выполнил 5 задач под руководством', 'Прошёл курс ТБ', 'Познакомился с бригадой'],
  },
  {
    id: 's3',
    label: 'Месяц 1',
    sublabel: 'Самостоятельность',
    icon: Star,
    color: '#F97316',
    done: false,
    active: true,
    tasks: ['Получить рейтинг C или выше', 'Пройти 2 обязательных курса', 'Подписать документы КЭДО'],
  },
  {
    id: 's4',
    label: 'Месяц 3',
    sublabel: 'Полная адаптация',
    icon: ShieldCheck,
    color: '#4B4F63',
    done: false,
    tasks: ['Выйти на уровень B', 'Самостоятельно вести задачи', 'Пройти аттестацию'],
  },
];

// TODO: заменить на API
const CURRENT_TASKS = [
  { id: 't1', title: 'Подписать трудовой договор', due: 'До 15 мая', urgent: true },
  { id: 't2', title: 'Пройти курс «Охрана труда: базовый»', due: 'До 20 мая', urgent: false },
  { id: 't3', title: 'Познакомиться с коллегами по бригаде', due: 'Без срока', urgent: false },
];

const AdaptationPlan = ({ onBack, onNavigate, onTaskOpen }: AdaptationPlanProps) => {
  const progress = Math.round((MOCK.currentDay / MOCK.totalDays) * 100);

  // SVG дуговой прогресс
  const R = 54;
  const cx = 64, cy = 64;
  const circumference = 2 * Math.PI * R;
  const dash = (progress / 100) * circumference;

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
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>
            Мой план адаптации
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>ИПА — Индивидуальный план адаптации</p>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Приветствие + дуговой прогресс */}
        <div
          style={{
            background: 'linear-gradient(135deg, #1A1D26, #13151C)',
            border: '1px solid #232638',
            borderRadius: 20,
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          {/* Дуговой прогресс */}
          <div style={{ flexShrink: 0 }}>
            <svg width="128" height="128" viewBox="0 0 128 128">
              {/* Фоновая дуга */}
              <circle
                cx={cx} cy={cy} r={R}
                fill="none"
                stroke="#232638"
                strokeWidth="8"
              />
              {/* Прогресс-дуга */}
              <circle
                cx={cx} cy={cy} r={R}
                fill="none"
                stroke="#F97316"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={circumference / 4}
                transform={`rotate(-90 ${cx} ${cy})`}
                style={{ transition: 'stroke-dasharray 0.5s ease' }}
              />
              {/* Текст внутри */}
              <text x={cx} y={cy - 8} textAnchor="middle" fill="#F97316" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                {MOCK.currentDay}
              </text>
              <text x={cx} y={cy + 8} textAnchor="middle" fill="#8B8FA8" fontSize="11" fontFamily="Inter, sans-serif">
                из {MOCK.totalDays}
              </text>
              <text x={cx} y={cy + 22} textAnchor="middle" fill="#4B4F63" fontSize="10" fontFamily="Inter, sans-serif">
                дней
              </text>
            </svg>
          </div>

          {/* Текст */}
          <div style={{ flex: 1 }}>
            <div style={{ color: '#8B8FA8', fontSize: 12, marginBottom: 4 }}>
              Добро пожаловать,
            </div>
            <div style={{ color: '#fff', fontSize: 20, fontWeight: 800, marginBottom: 8 }}>
              {MOCK.workerName}! 👋
            </div>
            <div
              style={{
                background: 'rgba(249,115,22,0.12)',
                border: '1px solid rgba(249,115,22,0.2)',
                borderRadius: 10,
                padding: '8px 12px',
              }}
            >
              <div style={{ color: '#F97316', fontSize: 12, fontWeight: 700 }}>
                {progress}% адаптации пройдено
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 11, marginTop: 2 }}>
                Осталось {MOCK.totalDays - MOCK.currentDay} дней
              </div>
            </div>
          </div>
        </div>

        {/* Этапы адаптации */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            padding: '16px',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 14 }}>
            ЭТАПЫ АДАПТАЦИИ
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {STAGES.map((stage, i) => {
              const Icon = stage.icon;
              const isActive = !!stage.active;
              return (
                <div key={stage.id} style={{ display: 'flex', gap: 0 }}>
                  {/* Вертикальная линия + иконка */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 36, flexShrink: 0 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: stage.done
                          ? '#1D9E75'
                          : isActive
                          ? 'rgba(249,115,22,0.15)'
                          : '#232638',
                        border: isActive ? '2px solid #F97316' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {stage.done ? (
                        <CheckCircle2 size={16} color="#fff" />
                      ) : (
                        <Icon size={15} color={isActive ? '#F97316' : '#4B4F63'} />
                      )}
                    </div>
                    {i < STAGES.length - 1 && (
                      <div
                        style={{
                          width: 2,
                          flex: 1,
                          minHeight: 24,
                          background: stage.done ? '#1D9E75' : '#232638',
                          marginTop: 3,
                          marginBottom: 3,
                        }}
                      />
                    )}
                  </div>

                  {/* Контент этапа */}
                  <div style={{ flex: 1, paddingLeft: 12, paddingBottom: i < STAGES.length - 1 ? 16 : 0 }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                      <span
                        style={{
                          color: stage.done ? '#1D9E75' : isActive ? '#fff' : '#4B4F63',
                          fontSize: 14,
                          fontWeight: stage.done || isActive ? 700 : 500,
                        }}
                      >
                        {stage.label}
                      </span>
                      <span style={{ color: '#4B4F63', fontSize: 12 }}>· {stage.sublabel}</span>
                      {isActive && (
                        <span
                          style={{
                            background: 'rgba(249,115,22,0.15)',
                            color: '#F97316',
                            borderRadius: 6,
                            padding: '1px 7px',
                            fontSize: 10,
                            fontWeight: 700,
                          }}
                        >
                          Сейчас
                        </span>
                      )}
                    </div>
                    {/* Задачи этапа */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      {stage.tasks.map((t, ti) => (
                        <div key={ti} className="flex items-center gap-2">
                          <div
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              background: stage.done ? '#1D9E75' : isActive ? '#F97316' : '#232638',
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              color: stage.done ? '#4B4F63' : isActive ? '#8B8FA8' : '#2A2D3A',
                              fontSize: 12,
                              textDecoration: stage.done ? 'line-through' : 'none',
                            }}
                          >
                            {t}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Актуальные задачи */}
        <div>
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 10 }}>
            ЗАДАЧИ НА ЭТОТ ПЕРИОД
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CURRENT_TASKS.map(task => (
              <button
                key={task.id}
                onClick={onTaskOpen}
                style={{
                  background: '#1A1D26',
                  border: `1px solid ${task.urgent ? 'rgba(226,75,74,0.3)' : '#232638'}`,
                  borderRadius: 14,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: task.urgent ? 'rgba(226,75,74,0.12)' : 'rgba(249,115,22,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {task.urgent ? (
                    <Clock size={18} color="#E24B4A" />
                  ) : (
                    <CheckCircle2 size={18} color="#F97316" />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>{task.title}</div>
                  <div
                    style={{
                      color: task.urgent ? '#E24B4A' : '#8B8FA8',
                      fontSize: 12,
                      marginTop: 2,
                    }}
                  >
                    {task.due}
                  </div>
                </div>
                <ChevronRight size={18} color="#4B4F63" />
              </button>
            ))}
          </div>
        </div>

        {/* Кнопка — знакомство с командой */}
        <button
          onClick={() => onNavigate('team-intro')}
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
          <Users size={18} />
          Знакомство с командой
        </button>
      </div>

      <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};

export default AdaptationPlan;
