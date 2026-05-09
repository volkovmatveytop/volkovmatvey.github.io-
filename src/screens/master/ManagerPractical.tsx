// M-06 · Подтверждение практических заданий · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, BookOpen } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на API
const PENDING = [
  { id: '1', worker: 'Петров Виктор А.',   course: 'Работа с ЧПУ станками',     task: 'Практическое задание: программирование детали по чертежу', date: '04.05.2025', grade: 4 },
  { id: '2', worker: 'Белов Артём К.',     course: 'Охрана труда 2024',          task: 'Проверка рабочего места согласно чеклисту безопасности',  date: '03.05.2025', grade: 3 },
  { id: '3', worker: 'Орлов Павел Р.',     course: 'Токарная обработка базовый', task: 'Изготовление детали по образцу (конус 45°)',               date: '02.05.2025', grade: 2 },
  { id: '4', worker: 'Громов Денис С.',    course: 'Работа с ЧПУ станками',     task: 'Калибровка инструмента и запуск тест-программы',           date: '01.05.2025', grade: 3 },
];

type Decision = 'approved' | 'rejected';

interface ManagerPracticalProps {
  onBack: () => void;
}

const ManagerPractical = ({ onBack }: ManagerPracticalProps) => {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [comment, setComment] = useState<Record<string, string>>({});
  const [showComment, setShowComment] = useState<Record<string, boolean>>({});
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); };

  const decide = (id: string, d: Decision) => {
    if (d === 'rejected') setShowComment(prev => ({ ...prev, [id]: true }));
    else setDecisions(prev => ({ ...prev, [id]: d }));
  };

  const confirmReject = (id: string) => {
    setDecisions(prev => ({ ...prev, [id]: 'rejected' }));
    setShowComment(prev => ({ ...prev, [id]: false }));
  };

  const pending = PENDING.filter(t => !decisions[t.id]);
  const done    = PENDING.filter(t => decisions[t.id]);

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Практические задания</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>
              Ожидают подтверждения: <span style={{ color: '#EF9F27', fontWeight: 600 }}>{pending.length}</span>
            </p>
          </div>
        </div>

        {/* Ожидающие */}
        {pending.length > 0 && (
          <div className="mb-8">
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
              Ожидают проверки
            </p>
            <div className="space-y-3">
              {pending.map(t => (
                <div key={t.id} className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(249,115,22,0.1)' }}>
                        <BookOpen size={18} color="#F97316" />
                      </div>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 2 }}>{t.worker}</p>
                        <p style={{ fontSize: 12, color: '#F97316' }}>{t.course}</p>
                      </div>
                    </div>
                    <span style={{ fontSize: 11, color: '#4B4F63' }}>{t.date}</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 14, lineHeight: 1.5 }}>{t.task}</p>

                  {showComment[t.id] ? (
                    <div className="space-y-2">
                      <textarea
                        value={comment[t.id] || ''}
                        onChange={e => setComment(prev => ({ ...prev, [t.id]: e.target.value }))}
                        placeholder="Причина отклонения..."
                        className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                        style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF', minHeight: 72 }}
                      />
                      <div className="flex gap-2">
                        <button onClick={() => setShowComment(prev => ({ ...prev, [t.id]: false }))}
                          className="flex-1 rounded-xl"
                          style={{ height: 40, background: '#232638', border: 'none', fontSize: 13, color: '#8B8FA8', cursor: 'pointer' }}>
                          Отмена
                        </button>
                        <button onClick={() => confirmReject(t.id)}
                          className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
                          style={{ height: 40, background: 'rgba(226,75,74,0.12)', border: '1px solid #E24B4A', fontSize: 13, fontWeight: 600, color: '#E24B4A', cursor: 'pointer' }}>
                          <XCircle size={14} />
                          Отклонить
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => decide(t.id, 'approved')}
                        className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
                        style={{ height: 40, background: 'rgba(29,158,117,0.12)', border: '1px solid #1D9E75', fontSize: 13, fontWeight: 600, color: '#1D9E75', cursor: 'pointer' }}>
                        <CheckCircle2 size={14} />
                        Подтвердить
                      </button>
                      <button onClick={() => decide(t.id, 'rejected')}
                        className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
                        style={{ height: 40, background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.3)', fontSize: 13, fontWeight: 600, color: '#E24B4A', cursor: 'pointer' }}>
                        <XCircle size={14} />
                        Отклонить
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Обработанные */}
        {done.length > 0 && (
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
              Обработано
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              {done.map((t, i) => {
                const d = decisions[t.id];
                return (
                  <div key={t.id} className="flex items-center gap-4 px-5 py-3"
                    style={{ borderTop: i > 0 ? '1px solid #232638' : 'none', opacity: 0.7 }}>
                    {d === 'approved'
                      ? <CheckCircle2 size={16} color="#1D9E75" />
                      : <XCircle size={16} color="#E24B4A" />}
                    <div className="flex-1">
                      <p style={{ fontSize: 13, color: '#E2E4EC' }}>{t.worker} · {t.course}</p>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: d === 'approved' ? '#1D9E75' : '#E24B4A' }}>
                      {d === 'approved' ? 'Подтверждено' : 'Отклонено'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {pending.length === 0 && done.length === 0 && (
          <div className="text-center py-16">
            <CheckCircle2 size={48} color="#232638" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 15, color: '#4B4F63' }}>Нет заданий для проверки</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManagerPractical;
