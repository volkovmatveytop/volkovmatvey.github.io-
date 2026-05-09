// HM-01 · Управление заявками · P1
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Umbrella, Thermometer, Coffee, Filter } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
type RequestType = 'vacation' | 'sick' | 'dayoff';
type RequestStatus = 'pending' | 'approved' | 'rejected';

interface Request {
  id: string;
  name: string;
  initials: string;
  shop: string;
  type: RequestType;
  dateFrom: string;
  dateTo: string;
  days: number;
  status: RequestStatus;
  comment?: string;
  submitted: string;
}

const REQUESTS: Request[] = [
  { id: '1', name: 'Петров Виктор А.',   initials: 'ПВ', shop: 'Цех №4', type: 'vacation', dateFrom: '12.05.2025', dateTo: '25.05.2025', days: 14, status: 'pending',  submitted: '04.05 · 09:12' },
  { id: '2', name: 'Громов Денис С.',    initials: 'ГД', shop: 'Цех №2', type: 'sick',     dateFrom: '05.05.2025', dateTo: '09.05.2025', days: 5,  status: 'pending',  submitted: '05.05 · 07:45' },
  { id: '3', name: 'Белов Артём К.',     initials: 'БА', shop: 'Цех №4', type: 'dayoff',   dateFrom: '07.05.2025', dateTo: '07.05.2025', days: 1,  status: 'pending',  submitted: '03.05 · 16:30' },
  { id: '4', name: 'Сидоров Иван П.',    initials: 'СИ', shop: 'Цех №1', type: 'vacation', dateFrom: '01.06.2025', dateTo: '14.06.2025', days: 14, status: 'pending',  submitted: '02.05 · 11:20' },
  { id: '5', name: 'Орлов Павел Р.',     initials: 'ОП', shop: 'Цех №3', type: 'sick',     dateFrom: '04.05.2025', dateTo: '06.05.2025', days: 3,  status: 'approved', submitted: '04.05 · 08:00' },
  { id: '6', name: 'Фёдоров Олег Д.',    initials: 'ФО', shop: 'Цех №2', type: 'dayoff',   dateFrom: '10.05.2025', dateTo: '10.05.2025', days: 1,  status: 'rejected', submitted: '01.05 · 14:55' },
];

const TYPE_CONFIG: Record<RequestType, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  vacation: { label: 'Отпуск',  icon: Umbrella,    color: '#378ADD', bg: 'rgba(55,138,221,0.1)'  },
  sick:     { label: 'Больничный', icon: Thermometer, color: '#EF9F27', bg: 'rgba(239,159,39,0.1)' },
  dayoff:   { label: 'Отгул',   icon: Coffee,      color: '#8B8FA8', bg: 'rgba(139,143,168,0.1)' },
};

const STATUS_CONFIG: Record<RequestStatus, { label: string; color: string; bg: string }> = {
  pending:  { label: 'Ожидает',   color: '#F97316', bg: 'rgba(249,115,22,0.1)'  },
  approved: { label: 'Одобрено',  color: '#1D9E75', bg: 'rgba(29,158,117,0.1)' },
  rejected: { label: 'Отклонено', color: '#E24B4A', bg: 'rgba(226,75,74,0.1)'  },
};

const LEVEL_COLORS = ['#1D9E75', '#378ADD', '#F97316', '#EF9F27'];

interface HRRequestsProps {
  onBack: () => void;
}

const HRRequests = ({ onBack }: HRRequestsProps) => {
  const [typeFilter, setTypeFilter]     = useState<RequestType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'all'>('pending');
  const [decisions, setDecisions]       = useState<Record<string, RequestStatus>>({});
  const [showComment, setShowComment]   = useState<Record<string, boolean>>({});
  const [comments, setComments]         = useState<Record<string, string>>({});
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const getStatus = (r: Request): RequestStatus => decisions[r.id] ?? r.status;

  const filtered = REQUESTS.filter(r => {
    if (typeFilter !== 'all' && r.type !== typeFilter) return false;
    if (statusFilter !== 'all' && getStatus(r) !== statusFilter) return false;
    return true;
  });

  const pendingCount = REQUESTS.filter(r => getStatus(r) === 'pending').length;

  const approve = (id: string) => setDecisions(prev => ({ ...prev, [id]: 'approved' }));
  const reject  = (id: string) => {
    setDecisions(prev => ({ ...prev, [id]: 'rejected' }));
    setShowComment(prev => ({ ...prev, [id]: false }));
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
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Управление заявками</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>
              Ожидают рассмотрения:{' '}
              <span style={{ color: '#F97316', fontWeight: 600 }}>{pendingCount}</span>
            </p>
          </div>
        </div>

        {/* Фильтры */}
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2">
            <Filter size={14} color="#4B4F63" />
            <span style={{ fontSize: 12, color: '#4B4F63' }}>Тип:</span>
            {([
              ['all', 'Все'],
              ['vacation', 'Отпуск'],
              ['sick', 'Больничный'],
              ['dayoff', 'Отгул'],
            ] as [RequestType | 'all', string][]).map(([k, l]) => (
              <button key={k} onClick={() => setTypeFilter(k)}
                className="px-3 py-1.5 rounded-xl"
                style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                  color: typeFilter === k ? '#FFFFFF' : '#8B8FA8',
                  background: typeFilter === k ? '#F97316' : '#1A1D26' }}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 12, color: '#4B4F63' }}>Статус:</span>
            {([
              ['all', 'Все'],
              ['pending', 'Ожидают'],
              ['approved', 'Одобренные'],
              ['rejected', 'Отклонённые'],
            ] as [RequestStatus | 'all', string][]).map(([k, l]) => (
              <button key={k} onClick={() => setStatusFilter(k)}
                className="px-3 py-1.5 rounded-xl"
                style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                  color: statusFilter === k ? '#FFFFFF' : '#8B8FA8',
                  background: statusFilter === k ? '#F97316' : '#1A1D26' }}>
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Карточки */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((r, idx) => {
            const tc = TYPE_CONFIG[r.type];
            const TypeIcon = tc.icon;
            const currentStatus = getStatus(r);
            const sc = STATUS_CONFIG[currentStatus];
            const initColor = LEVEL_COLORS[idx % LEVEL_COLORS.length];
            const isPending = currentStatus === 'pending';

            return (
              <div key={r.id} className="rounded-2xl p-5"
                style={{ background: '#1A1D26', border: `1px solid ${isPending ? 'rgba(249,115,22,0.2)' : '#232638'}` }}>
                {/* Шапка карточки */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${initColor}18`, fontSize: 13, fontWeight: 700, color: initColor }}>
                      {r.initials}
                    </div>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{r.name}</p>
                      <p style={{ fontSize: 12, color: '#8B8FA8' }}>{r.shop}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl"
                    style={{ fontSize: 11, fontWeight: 600, color: sc.color, background: sc.bg }}>
                    {sc.label}
                  </span>
                </div>

                {/* Тип и даты */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                    style={{ fontSize: 12, fontWeight: 600, color: tc.color, background: tc.bg }}>
                    <TypeIcon size={13} />
                    {tc.label}
                  </span>
                  <span style={{ fontSize: 13, color: '#E2E4EC', fontWeight: 500 }}>
                    {r.dateFrom} — {r.dateTo}
                  </span>
                  <span style={{ fontSize: 12, color: '#8B8FA8' }}>
                    {r.days} {r.days === 1 ? 'день' : r.days < 5 ? 'дня' : 'дней'}
                  </span>
                </div>

                <p style={{ fontSize: 11, color: '#4B4F63', marginBottom: 14 }}>
                  Подано: {r.submitted}
                </p>

                {/* Действия */}
                {isPending && (
                  showComment[r.id] ? (
                    <div className="space-y-2">
                      <textarea
                        value={comments[r.id] || ''}
                        onChange={e => setComments(prev => ({ ...prev, [r.id]: e.target.value }))}
                        placeholder="Причина отклонения..."
                        className="w-full rounded-xl px-4 py-3 outline-none resize-none"
                        style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF', minHeight: 72 }}
                      />
                      <div className="flex gap-2">
                        <button onClick={() => setShowComment(prev => ({ ...prev, [r.id]: false }))}
                          className="flex-1 rounded-xl"
                          style={{ height: 40, background: '#232638', border: 'none', fontSize: 13, color: '#8B8FA8', cursor: 'pointer', fontWeight: 600 }}>
                          Отмена
                        </button>
                        <button onClick={() => reject(r.id)}
                          className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
                          style={{ height: 40, background: 'rgba(226,75,74,0.1)', border: '1px solid #E24B4A', fontSize: 13, fontWeight: 600, color: '#E24B4A', cursor: 'pointer' }}>
                          <XCircle size={14} />
                          Отклонить
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => approve(r.id)}
                        className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
                        style={{ height: 44, background: 'rgba(29,158,117,0.1)', border: '1px solid #1D9E75', fontSize: 13, fontWeight: 600, color: '#1D9E75', cursor: 'pointer' }}>
                        <CheckCircle2 size={15} />
                        Одобрить
                      </button>
                      <button onClick={() => setShowComment(prev => ({ ...prev, [r.id]: true }))}
                        className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
                        style={{ height: 44, background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.3)', fontSize: 13, fontWeight: 600, color: '#E24B4A', cursor: 'pointer' }}>
                        <XCircle size={15} />
                        Отклонить
                      </button>
                    </div>
                  )
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="col-span-2 py-16 text-center">
              <CheckCircle2 size={48} color="#232638" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontSize: 15, color: '#4B4F63' }}>Нет заявок по выбранным фильтрам</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HRRequests;
