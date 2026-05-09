// HM-04 · Управление адаптацией · P2
import React, { useState } from 'react';
import {
  ArrowLeft, Plus, GripVertical, ChevronDown, ChevronUp,
  CheckCircle2, Clock, User, X, BookOpen, ClipboardList, MessageSquare,
} from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
interface IPATask {
  id: string;
  title: string;
  type: 'learning' | 'task' | 'meeting';
  days: number;
}

interface IPAStage {
  id: string;
  title: string;
  durationDays: number;
  tasks: IPATask[];
  expanded: boolean;
}

interface NewEmployee {
  id: string;
  name: string;
  initials: string;
  shop: string;
  startDate: string;
  progress: number;    // 0-100
  currentStage: string;
  daysLeft: number;
}

const TASK_ICON: Record<IPATask['type'], React.ReactElement> = {
  learning: <BookOpen size={13} color="#378ADD" />,
  task:     <ClipboardList size={13} color="#F97316" />,
  meeting:  <MessageSquare size={13} color="#1D9E75" />,
};

const INITIAL_STAGES: IPAStage[] = [
  {
    id: '1', title: 'Знакомство с предприятием', durationDays: 3, expanded: true,
    tasks: [
      { id: 't1', title: 'Экскурсия по цеху', type: 'meeting', days: 1 },
      { id: 't2', title: 'Курс: ТБ и охрана труда', type: 'learning', days: 2 },
      { id: 't3', title: 'Встреча с наставником', type: 'meeting', days: 3 },
    ],
  },
  {
    id: '2', title: 'Базовое обучение', durationDays: 7, expanded: false,
    tasks: [
      { id: 't4', title: 'Курс: оборудование цеха', type: 'learning', days: 5 },
      { id: 't5', title: 'Тест по технике безопасности', type: 'task', days: 7 },
    ],
  },
  {
    id: '3', title: 'Самостоятельная работа', durationDays: 21, expanded: false,
    tasks: [
      { id: 't6', title: 'Выполнить 10 задач под контролем', type: 'task', days: 14 },
      { id: 't7', title: 'Промежуточная аттестация', type: 'meeting', days: 21 },
    ],
  },
];

const NEW_EMPLOYEES: NewEmployee[] = [
  { id: '1', name: 'Козлов Михаил Н.', initials: 'КМ', shop: 'Цех №4', startDate: '28.04.2025', progress: 65, currentStage: 'Базовое обучение', daysLeft: 8 },
  { id: '2', name: 'Зайцев Антон М.', initials: 'ЗА', shop: 'Цех №3', startDate: '01.05.2025', progress: 25, currentStage: 'Знакомство', daysLeft: 21 },
  { id: '3', name: 'Лебедев Пётр С.', initials: 'ЛП', shop: 'Цех №4', startDate: '05.05.2025', progress: 10, currentStage: 'Знакомство', daysLeft: 27 },
  { id: '4', name: 'Фролов Игорь В.', initials: 'ФИ', shop: 'Цех №2', startDate: '20.04.2025', progress: 88, currentStage: 'Самост. работа', daysLeft: 3 },
];

const EMP_COLORS = ['#378ADD', '#F97316', '#1D9E75', '#EF9F27'];

interface AssignWizardState {
  employeeId: string;
  templateId: string;
}

interface HROnboardingProps {
  onBack: () => void;
}

const HROnboarding = ({ onBack }: HROnboardingProps) => {
  const [stages, setStages] = useState<IPAStage[]>(INITIAL_STAGES);
  const [wizard, setWizard] = useState<AssignWizardState | null>(null);
  const [assigned, setAssigned] = useState(false);

  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const toggleStage = (id: string) =>
    setStages(prev => prev.map(s => s.id === id ? { ...s, expanded: !s.expanded } : s));

  const addTask = (stageId: string) => {
    const newTask: IPATask = {
      id: `t${Date.now()}`, title: 'Новая задача', type: 'task', days: 1,
    };
    setStages(prev => prev.map(s => s.id === stageId ? { ...s, tasks: [...s.tasks, newTask] } : s));
  };

  const handleAssign = () => {
    setAssigned(true);
    setTimeout(() => { setWizard(null); setAssigned(false); }, 2000);
  };

  const totalDays = stages.reduce((sum, s) => sum + s.durationDays, 0);

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
              <ArrowLeft size={20} color="#8B8FA8" />
            </button>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Управление адаптацией</h1>
              <p style={{ fontSize: 14, color: '#8B8FA8' }}>ИПА — индивидуальный план адаптации</p>
            </div>
          </div>
          <button onClick={() => setWizard({ employeeId: '', templateId: '1' })}
            className="flex items-center gap-2 px-5 rounded-xl"
            style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
            <Plus size={16} />
            Назначить ИПА
          </button>
        </div>

        <div className="grid grid-cols-5 gap-6">
          {/* ── Редактор шаблона ── */}
          <div className="col-span-3">
            <div className="flex items-center justify-between mb-4">
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Шаблон ИПА · {totalDays} дней
              </p>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                style={{ background: 'rgba(249,115,22,0.1)', border: 'none', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                <Plus size={12} />
                Добавить этап
              </button>
            </div>

            <div className="space-y-3">
              {stages.map((stage, si) => (
                <div key={stage.id} className="rounded-2xl overflow-hidden"
                  style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                  {/* Заголовок этапа */}
                  <div className="flex items-center gap-3 px-4 py-3.5 cursor-pointer"
                    onClick={() => toggleStage(stage.id)}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(249,115,22,0.12)', fontSize: 12, fontWeight: 700, color: '#F97316' }}>
                      {si + 1}
                    </div>
                    <GripVertical size={14} color="#4B4F63" style={{ cursor: 'grab' }} />
                    <div className="flex-1">
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{stage.title}</p>
                      <p style={{ fontSize: 11, color: '#8B8FA8' }}>{stage.durationDays} дней · {stage.tasks.length} задач</p>
                    </div>
                    {stage.expanded
                      ? <ChevronUp size={16} color="#8B8FA8" />
                      : <ChevronDown size={16} color="#8B8FA8" />
                    }
                  </div>

                  {/* Задачи */}
                  {stage.expanded && (
                    <div style={{ borderTop: '1px solid #232638' }}>
                      {stage.tasks.map(task => (
                        <div key={task.id} className="flex items-center gap-3 px-4 py-2.5"
                          style={{ borderBottom: '1px solid #1A1D26' }}>
                          <GripVertical size={12} color="#4B4F63" style={{ cursor: 'grab', flexShrink: 0 }} />
                          {TASK_ICON[task.type]}
                          <span style={{ flex: 1, fontSize: 13, color: '#E2E4EC' }}>{task.title}</span>
                          <span style={{ fontSize: 11, color: '#4B4F63' }}>день {task.days}</span>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
                            <X size={12} color="#4B4F63" />
                          </button>
                        </div>
                      ))}
                      <div className="px-4 py-2.5">
                        <button onClick={() => addTask(stage.id)}
                          className="flex items-center gap-1.5"
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 12, fontWeight: 600, color: '#F97316' }}>
                          <Plus size={12} />
                          Добавить задачу
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── Новые сотрудники ── */}
          <div className="col-span-2">
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
              Новые сотрудники ({NEW_EMPLOYEES.length})
            </p>
            <div className="space-y-3">
              {NEW_EMPLOYEES.map((emp, idx) => {
                const color = EMP_COLORS[idx % EMP_COLORS.length];
                const progColor = emp.progress >= 75 ? '#1D9E75' : emp.progress >= 40 ? '#F97316' : '#378ADD';
                return (
                  <div key={emp.id} className="rounded-2xl p-4"
                    style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}18`, fontSize: 12, fontWeight: 700, color }}>
                        {emp.initials}
                      </div>
                      <div className="flex-1">
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{emp.name}</p>
                        <p style={{ fontSize: 11, color: '#8B8FA8' }}>{emp.shop} · с {emp.startDate}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={11} color="#4B4F63" />
                        <span style={{ fontSize: 11, color: '#4B4F63' }}>{emp.daysLeft} дн.</span>
                      </div>
                    </div>

                    {/* Прогресс-бар */}
                    <div style={{ height: 6, borderRadius: 99, background: '#232638', overflow: 'hidden', marginBottom: 6 }}>
                      <div style={{ width: `${emp.progress}%`, height: '100%', background: progColor, borderRadius: 99, transition: 'width 0.6s' }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 11, color: '#8B8FA8' }}>{emp.currentStage}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: progColor }}>{emp.progress}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Визард назначения ИПА */}
      {wizard && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setWizard(null)}>
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638', width: 440 }}
            onClick={e => e.stopPropagation()}>
            {assigned ? (
              <div className="text-center py-6">
                <CheckCircle2 size={48} color="#1D9E75" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: 18, fontWeight: 700, color: '#1D9E75' }}>ИПА назначен!</p>
                <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 8 }}>Сотрудник получит план адаптации в приложении</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Назначить ИПА</h3>
                  <button onClick={() => setWizard(null)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                    <X size={18} color="#8B8FA8" />
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  {/* Сотрудник */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Сотрудник</p>
                    <div className="relative">
                      <select value={wizard.employeeId}
                        onChange={e => setWizard(prev => prev ? { ...prev, employeeId: e.target.value } : null)}
                        className="w-full rounded-xl px-4 outline-none appearance-none"
                        style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: wizard.employeeId ? '#FFFFFF' : '#4B4F63', cursor: 'pointer' }}>
                        <option value="">Выберите сотрудника...</option>
                        {NEW_EMPLOYEES.map(e => (
                          <option key={e.id} value={e.id}>{e.name} · {e.shop}</option>
                        ))}
                      </select>
                      <User size={14} color="#4B4F63" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                  </div>

                  {/* Шаблон */}
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Шаблон ИПА</p>
                    <div className="px-4 py-3 rounded-xl"
                      style={{ background: '#0F1119', border: '1px solid #232638' }}>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#E2E4EC' }}>Стандартный ИПА</p>
                      <p style={{ fontSize: 11, color: '#8B8FA8', marginTop: 2 }}>{totalDays} дней · {stages.reduce((s, st) => s + st.tasks.length, 0)} задач</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setWizard(null)} className="flex-1 rounded-xl"
                    style={{ height: 48, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                    Отмена
                  </button>
                  <button onClick={handleAssign}
                    disabled={!wizard.employeeId}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl"
                    style={{ height: 48, background: wizard.employeeId ? '#F97316' : '#232638', border: 'none', fontSize: 14, fontWeight: 700, color: wizard.employeeId ? '#FFFFFF' : '#4B4F63', cursor: wizard.employeeId ? 'pointer' : 'not-allowed' }}>
                    <CheckCircle2 size={16} />
                    Назначить
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default HROnboarding;
