// HM-03 · Управление документами КЭДО · P2
import React, { useState } from 'react';
import { ArrowLeft, FileText, Send, CheckCircle2, Clock, X, ChevronDown, Plus, Users } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
interface DocTemplate {
  id: string;
  name: string;
  category: string;
  lastUsed: string;
}

interface DocSend {
  id: string;
  templateName: string;
  audience: string;
  deadline: string;
  signed: number;
  total: number;
  notSigned: string[];
}

const TEMPLATES: DocTemplate[] = [
  { id: '1', name: 'Согласие на обработку персональных данных', category: 'КЭДО', lastUsed: '01.05.2025' },
  { id: '2', name: 'Дополнительное соглашение к трудовому договору', category: 'КЭДО', lastUsed: '15.04.2025' },
  { id: '3', name: 'Приказ об изменении условий труда', category: 'Приказы', lastUsed: '20.04.2025' },
  { id: '4', name: 'Уведомление о сменном графике', category: 'Уведомления', lastUsed: '28.04.2025' },
  { id: '5', name: 'Договор о материальной ответственности', category: 'КЭДО', lastUsed: '10.03.2025' },
];

const ACTIVE_SENDS: DocSend[] = [
  {
    id: '1', templateName: 'Согласие на обработку персональных данных',
    audience: 'Весь завод', deadline: '10.05.2025',
    signed: 412, total: 487,
    notSigned: ['Громов Д.С.', 'Иванов А.В.', 'Орлов П.Р.', 'Новиков А.Р.', 'Морозов И.В.',
                 'Сидоров И.П.', 'Белов А.К.', 'Петров В.А.', 'Волков С.А.'],
  },
  {
    id: '2', templateName: 'Уведомление о сменном графике',
    audience: 'Цех №4', deadline: '07.05.2025',
    signed: 58, total: 63,
    notSigned: ['Козлов М.Н.', 'Фёдоров О.Д.', 'Зайцев А.М.', 'Новиков Д.Г.', 'Кузнецов П.В.'],
  },
];

interface SendWizardState {
  step: 1 | 2 | 3;
  templateId: string;
  audience: string;
  deadline: string;
}

interface HRDocumentsProps {
  onBack: () => void;
}

const HRDocuments = ({ onBack }: HRDocumentsProps) => {
  const [wizard, setWizard]       = useState<SendWizardState | null>(null);
  const [expanded, setExpanded]   = useState<Record<string, boolean>>({});
  const [confirmed, setConfirmed] = useState(false);
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const selectedTemplate = TEMPLATES.find(t => t.id === wizard?.templateId);

  const startWizard = (templateId: string) => {
    setWizard({ step: 1, templateId, audience: 'Весь завод', deadline: '' });
    setConfirmed(false);
  };

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => { setWizard(null); setConfirmed(false); }, 2500);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Документы КЭДО</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Кадровый электронный документооборот</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Шаблоны */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Шаблоны ({TEMPLATES.length})
              </p>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                style={{ background: 'rgba(249,115,22,0.1)', border: 'none', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                <Plus size={12} />
                Добавить
              </button>
            </div>
            <div className="space-y-2">
              {TEMPLATES.map(t => (
                <div key={t.id} className="rounded-2xl p-4"
                  style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(55,138,221,0.1)' }}>
                      <FileText size={16} color="#378ADD" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', lineHeight: 1.4 }}>{t.name}</p>
                      <p style={{ fontSize: 11, color: '#4B4F63', marginTop: 2 }}>{t.category} · {t.lastUsed}</p>
                    </div>
                  </div>
                  <button onClick={() => startWizard(t.id)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl"
                    style={{ height: 36, background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.25)', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                    <Send size={12} />
                    Разослать
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Активные рассылки */}
          <div className="col-span-2">
            <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
              Активные рассылки
            </p>
            <div className="space-y-4">
              {ACTIVE_SENDS.map(send => {
                const pct = Math.round((send.signed / send.total) * 100);
                const isExpanded = expanded[send.id];
                return (
                  <div key={send.id} className="rounded-2xl overflow-hidden"
                    style={{ background: '#1A1D26', border: '1px solid #232638' }}>
                    <div className="px-5 py-4">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>{send.templateName}</p>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5">
                              <Users size={12} color="#8B8FA8" />
                              <span style={{ fontSize: 12, color: '#8B8FA8' }}>{send.audience}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock size={12} color="#8B8FA8" />
                              <span style={{ fontSize: 12, color: '#8B8FA8' }}>до {send.deadline}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p style={{ fontSize: 24, fontWeight: 900, color: pct >= 90 ? '#1D9E75' : pct >= 70 ? '#EF9F27' : '#E24B4A', lineHeight: 1 }}>
                            {pct}%
                          </p>
                          <p style={{ fontSize: 11, color: '#8B8FA8' }}>{send.signed}/{send.total} подписали</p>
                        </div>
                      </div>
                      {/* Прогресс */}
                      <div style={{ height: 8, borderRadius: 99, background: '#232638', overflow: 'hidden', marginBottom: 12 }}>
                        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 99,
                          background: pct >= 90 ? '#1D9E75' : pct >= 70 ? '#EF9F27' : '#E24B4A',
                          transition: 'width 0.6s ease' }} />
                      </div>
                      {/* Кнопка кто не подписал */}
                      <button onClick={() => setExpanded(prev => ({ ...prev, [send.id]: !isExpanded }))}
                        className="flex items-center gap-2"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 13, fontWeight: 600, color: '#E24B4A' }}>
                        <X size={13} />
                        Не подписали: {send.total - send.signed}
                        {isExpanded ? <ChevronDown size={13} /> : <ChevronDown size={13} style={{ transform: 'rotate(-90deg)' }} />}
                      </button>
                    </div>
                    {/* Список не подписавших */}
                    {isExpanded && (
                      <div className="px-5 pb-4" style={{ borderTop: '1px solid #232638' }}>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {send.notSigned.map((name, i) => (
                            <span key={i} className="px-3 py-1.5 rounded-xl"
                              style={{ fontSize: 12, color: '#E24B4A', background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}>
                              {name}
                            </span>
                          ))}
                          {send.total - send.signed > send.notSigned.length && (
                            <span style={{ fontSize: 12, color: '#4B4F63', alignSelf: 'center' }}>
                              +{send.total - send.signed - send.notSigned.length} ещё
                            </span>
                          )}
                        </div>
                        <button className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl"
                          style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.25)', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                          <Send size={12} />
                          Напомнить всем
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Визард рассылки */}
      {wizard && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setWizard(null)}>
          <div className="rounded-2xl p-6" style={{ background: '#1A1D26', border: '1px solid #232638', width: 440 }}
            onClick={e => e.stopPropagation()}>
            {confirmed ? (
              <div className="text-center py-6">
                <CheckCircle2 size={48} color="#1D9E75" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: 18, fontWeight: 700, color: '#1D9E75' }}>Рассылка запущена!</p>
                <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 8 }}>
                  Сотрудники получат документ на подпись в приложении
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Разослать документ</h3>
                  <button onClick={() => setWizard(null)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                    <X size={18} color="#8B8FA8" />
                  </button>
                </div>
                {/* Документ */}
                <div className="flex items-center gap-3 rounded-xl p-4 mb-5"
                  style={{ background: '#0F1119', border: '1px solid #232638' }}>
                  <FileText size={18} color="#378ADD" />
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#E2E4EC' }}>{selectedTemplate?.name}</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Аудитория</p>
                    <div className="relative">
                      <select value={wizard.audience}
                        onChange={e => setWizard(prev => prev ? { ...prev, audience: e.target.value } : null)}
                        className="w-full rounded-xl px-4 outline-none appearance-none"
                        style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF', cursor: 'pointer' }}>
                        <option>Весь завод</option>
                        <option>Цех №1</option><option>Цех №2</option>
                        <option>Цех №3</option><option>Цех №4</option>
                      </select>
                      <ChevronDown size={14} color="#8B8FA8" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Срок подписания</p>
                    <input type="date" value={wizard.deadline}
                      onChange={e => setWizard(prev => prev ? { ...prev, deadline: e.target.value } : null)}
                      className="w-full rounded-xl px-4 outline-none"
                      style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setWizard(null)} className="flex-1 rounded-xl"
                    style={{ height: 48, background: '#232638', border: 'none', fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                    Отмена
                  </button>
                  <button onClick={handleConfirm} className="flex-1 flex items-center justify-center gap-2 rounded-xl"
                    style={{ height: 48, background: '#F97316', border: 'none', fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                    <Send size={16} />
                    Разослать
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

export default HRDocuments;
