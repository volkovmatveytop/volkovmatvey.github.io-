// H-03 · Профиль сотрудника · P1
import React, { useState } from 'react';
import { ArrowLeft, Star, AlertTriangle, MessageSquare, Calendar, Award, BarChart2, BookOpen, Clock, FileText, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// TODO: заменить на API
const EMPLOYEE = {
  id: '1',
  name: 'Козлов Михаил Николаевич',
  position: 'Токарь',
  grade: 5,
  level: 'A' as const,
  personality: 'Лидер',
  experience: '15 лет',
  shop: 'Цех №4',
  phone: '+7 (912) 345-67-89',
  email: 'kozlov@factory.ru',
  hireDate: '12.03.2009',
  isGolden: true,
  isRisk: false,
  topPercent: 8,
};

const RATING_BARS = [
  { label: 'Выполнение задач',    value: 94, color: '#1D9E75' },
  { label: 'Посещаемость',        value: 98, color: '#378ADD' },
  { label: 'Обучение',            value: 87, color: '#F97316' },
  { label: 'Дисциплина',          value: 91, color: '#1D9E75' },
];

const RATING_HISTORY = [
  { month: 'Дек', score: 82 }, { month: 'Янв', score: 85 },
  { month: 'Фев', score: 88 }, { month: 'Мар', score: 87 },
  { month: 'Апр', score: 91 }, { month: 'Май', score: 94 },
];

const COURSES = [
  { name: 'Работа с ЧПУ станками',     date: '15.04.2025', score: 96, cert: true  },
  { name: 'Охрана труда 2024',          date: '02.03.2025', score: 100, cert: true },
  { name: 'Токарная обработка базовый', date: '10.01.2025', score: 88, cert: true  },
  { name: 'Электробезопасность 2гр',    date: '20.11.2024', score: 92, cert: true  },
];

const SHIFTS = [
  { date: '05.05', hours: 12, status: 'ok'     },
  { date: '03.05', hours: 12, status: 'ok'     },
  { date: '01.05', hours: 11, status: 'late'   },
  { date: '29.04', hours: 12, status: 'ok'     },
  { date: '27.04', hours: 0,  status: 'absent' },
  { date: '25.04', hours: 12, status: 'ok'     },
  { date: '23.04', hours: 12, status: 'ok'     },
  { date: '21.04', hours: 12, status: 'ok'     },
];

const DOCS = [
  { id: '1', name: 'Трудовой договор',          date: '12.03.2009', status: 'signed'   },
  { id: '2', name: 'Согласие на обработку ПД',  date: '12.03.2009', status: 'signed'   },
  { id: '3', name: 'Инструктаж ТБ 2025',        date: '15.03.2025', status: 'signed'   },
  { id: '4', name: 'Доп. соглашение № 3',       date: '01.04.2025', status: 'pending'  },
  { id: '5', name: 'График отпусков 2025',       date: '10.01.2025', status: 'signed'   },
  { id: '6', name: 'Политика КТД',              date: '14.04.2025', status: 'rejected' },
];

const DOC_STATUS_CONFIG = {
  signed:   { label: 'Подписан',    icon: CheckCircle2, color: '#1D9E75', bg: 'rgba(29,158,117,0.1)'  },
  pending:  { label: 'Ожидает',     icon: AlertCircle,  color: '#EF9F27', bg: 'rgba(239,159,39,0.1)'  },
  rejected: { label: 'Отклонён',    icon: XCircle,      color: '#E24B4A', bg: 'rgba(226,75,74,0.1)'   },
};

const LEVEL_COLOR: Record<string, string> = { A: '#1D9E75', B: '#378ADD', C: '#EF9F27', D: '#E24B4A' };

type Tab = 'rating' | 'training' | 'shifts' | 'docs';

interface HREmployeeProfileProps {
  onBack: () => void;
}

const HREmployeeProfile = ({ onBack }: HREmployeeProfileProps) => {
  const [tab, setTab] = useState<Tab>('rating');
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };
  const lc = LEVEL_COLOR[EMPLOYEE.level];

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-employees" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Профиль сотрудника</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>{EMPLOYEE.shop}</p>
          </div>
        </div>

        <div className="grid gap-6" style={{ gridTemplateColumns: '380px 1fr' }}>
          {/* Левая колонка */}
          <div className="space-y-4">
            {/* Карточка сотрудника */}
            <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              {/* Аватар */}
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: `${lc}18`, fontSize: 26, fontWeight: 700, color: lc }}>
                {EMPLOYEE.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
              </div>

              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', textAlign: 'center', marginBottom: 4 }}>
                {EMPLOYEE.name}
              </h2>
              <p style={{ fontSize: 13, color: '#8B8FA8', textAlign: 'center', marginBottom: 16 }}>
                {EMPLOYEE.position} · {EMPLOYEE.grade} разряд · {EMPLOYEE.personality}
              </p>

              {/* Флаги */}
              <div className="flex gap-2 justify-center mb-5">
                {EMPLOYEE.isGolden && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                    style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.3)' }}>
                    <Star size={12} color="#1D9E75" fill="#1D9E75" />
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#1D9E75' }}>Золотой кадр</span>
                  </div>
                )}
                {EMPLOYEE.isRisk && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                    style={{ background: 'rgba(226,75,74,0.1)', border: '1px solid rgba(226,75,74,0.3)' }}>
                    <AlertTriangle size={12} color="#E24B4A" />
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#E24B4A' }}>Риск ухода</span>
                  </div>
                )}
              </div>

              {/* Уровень */}
              <div className="rounded-xl p-4 text-center mb-4"
                style={{ background: `${lc}18`, border: `1px solid ${lc}40` }}>
                <span style={{ fontSize: 48, fontWeight: 900, color: lc, lineHeight: 1 }}>{EMPLOYEE.level}</span>
                <p style={{ fontSize: 12, color: lc, marginTop: 4 }}>Топ {EMPLOYEE.topPercent}% предприятия</p>
              </div>

              {/* Инфо */}
              <div className="space-y-2">
                {[
                  { label: 'Стаж', value: EMPLOYEE.experience },
                  { label: 'Цех', value: EMPLOYEE.shop },
                  { label: 'Дата найма', value: EMPLOYEE.hireDate },
                  { label: 'Телефон', value: EMPLOYEE.phone },
                  { label: 'Email', value: EMPLOYEE.email },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2"
                    style={{ borderBottom: '1px solid #232638' }}>
                    <span style={{ fontSize: 12, color: '#8B8FA8' }}>{label}</span>
                    <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Действия */}
            <div className="space-y-2">
              <button className="w-full flex items-center justify-center gap-2 rounded-xl"
                style={{ height: 44, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
                <MessageSquare size={16} />
                Написать сообщение
              </button>
              <button className="w-full flex items-center justify-center gap-2 rounded-xl"
                style={{ height: 44, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                <Calendar size={16} />
                Запланировать разговор
              </button>
            </div>
          </div>

          {/* Правая колонка */}
          <div>
            {/* Вкладки */}
            <div className="flex gap-2 mb-5">
              {([
                ['rating',   'Рейтинг',   BarChart2],
                ['training', 'Обучение',  BookOpen],
                ['shifts',   'Смены',     Clock],
                ['docs',     'Документы', FileText],
              ] as const).map(([k, l, Icon]) => (
                <button key={k} onClick={() => setTab(k)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl"
                  style={{ fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                    color: tab === k ? '#FFFFFF' : '#8B8FA8',
                    background: tab === k ? '#F97316' : '#1A1D26' }}>
                  <Icon size={14} />
                  {l}
                </button>
              ))}
            </div>

            {/* Рейтинг */}
            {tab === 'rating' && (
              <div className="space-y-4">
                <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: '#8B8FA8', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                    Компетенции
                  </p>
                  <div className="space-y-4">
                    {RATING_BARS.map(({ label, value, color }) => (
                      <div key={label}>
                        <div className="flex justify-between mb-1.5">
                          <span style={{ fontSize: 13, color: '#E2E4EC' }}>{label}</span>
                          <span style={{ fontSize: 13, fontWeight: 700, color }}>{value}%</span>
                        </div>
                        <div style={{ height: 6, borderRadius: 99, background: '#232638', overflow: 'hidden' }}>
                          <div style={{ width: `${value}%`, height: '100%', borderRadius: 99, background: color, transition: 'width 0.6s ease' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: '#8B8FA8', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                    Динамика рейтинга за 6 месяцев
                  </p>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={RATING_HISTORY}>
                      <XAxis dataKey="month" tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[75, 100]} tick={{ fill: '#4B4F63', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 10, color: '#E2E4EC' }}
                        labelStyle={{ color: '#8B8FA8' }}
                        formatter={(v: number) => [`${v}%`, 'Рейтинг']}
                      />
                      <Line type="monotone" dataKey="score" stroke="#F97316" strokeWidth={2.5} dot={{ fill: '#F97316', r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Обучение */}
            {tab === 'training' && (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="grid px-5 py-3" style={{ gridTemplateColumns: '1fr 100px 60px 90px', background: '#13151C', borderBottom: '1px solid #232638' }}>
                  {['Курс', 'Дата', 'Балл', 'Сертификат'].map(h => (
                    <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
                  ))}
                </div>
                {COURSES.map((c, i) => (
                  <div key={i} className="grid px-5 py-3.5 items-center"
                    style={{ gridTemplateColumns: '1fr 100px 60px 90px', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                    <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: '#8B8FA8' }}>{c.date}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: c.score >= 90 ? '#1D9E75' : '#EF9F27' }}>{c.score}%</span>
                    {c.cert ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg"
                        style={{ fontSize: 11, fontWeight: 600, color: '#1D9E75', background: 'rgba(29,158,117,0.1)', width: 'fit-content' }}>
                        <Award size={11} />
                        PDF
                      </span>
                    ) : (
                      <span style={{ fontSize: 11, color: '#4B4F63' }}>—</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Смены */}
            {tab === 'shifts' && (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                <div className="grid px-5 py-3" style={{ gridTemplateColumns: '80px 1fr 80px', background: '#13151C', borderBottom: '1px solid #232638' }}>
                  {['Дата', 'Статус', 'Часов'].map(h => (
                    <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
                  ))}
                </div>
                {SHIFTS.map((s, i) => {
                  const statusMap = {
                    ok:     { label: 'Вовремя',   color: '#1D9E75' },
                    late:   { label: 'Опоздание', color: '#EF9F27' },
                    absent: { label: 'Отсутствие', color: '#E24B4A' },
                  };
                  const sm = statusMap[s.status as keyof typeof statusMap];
                  return (
                    <div key={i} className="grid px-5 py-3 items-center"
                      style={{ gridTemplateColumns: '80px 1fr 80px', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                      <span style={{ fontSize: 13, color: '#8B8FA8' }}>{s.date}</span>
                      <span style={{ fontSize: 13, color: sm.color }}>{sm.label}</span>
                      <span style={{ fontSize: 13, color: '#8B8FA8' }}>{s.hours > 0 ? `${s.hours}ч` : '—'}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Документы */}
            {tab === 'docs' && (
              <div>
                {/* Сводка */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {([
                    ['signed',   'Подписано'],
                    ['pending',  'Ожидают'],
                    ['rejected', 'Отклонено'],
                  ] as const).map(([k, l]) => {
                    const sc = DOC_STATUS_CONFIG[k];
                    const cnt = DOCS.filter(d => d.status === k).length;
                    return (
                      <div key={k} className="rounded-xl p-4 text-center"
                        style={{ background: sc.bg, border: `1px solid ${sc.color}30` }}>
                        <p style={{ fontSize: 28, fontWeight: 800, color: sc.color, lineHeight: 1 }}>{cnt}</p>
                        <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 4 }}>{l}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                  <div className="grid px-5 py-3" style={{ gridTemplateColumns: '1fr 110px 120px', background: '#13151C', borderBottom: '1px solid #232638' }}>
                    {['Документ', 'Дата', 'Статус'].map(h => (
                      <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
                    ))}
                  </div>
                  {DOCS.map((doc, i) => {
                    const sc = DOC_STATUS_CONFIG[doc.status as keyof typeof DOC_STATUS_CONFIG];
                    const Icon = sc.icon;
                    return (
                      <div key={doc.id} className="grid px-5 py-3.5 items-center"
                        style={{ gridTemplateColumns: '1fr 110px 120px', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
                        <div className="flex items-center gap-3">
                          <FileText size={14} color="#4B4F63" />
                          <span style={{ fontSize: 13, fontWeight: 500, color: '#E2E4EC' }}>{doc.name}</span>
                        </div>
                        <span style={{ fontSize: 12, color: '#8B8FA8' }}>{doc.date}</span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
                          style={{ fontSize: 11, fontWeight: 600, color: sc.color, background: sc.bg, width: 'fit-content' }}>
                          <Icon size={11} />
                          {sc.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HREmployeeProfile;
