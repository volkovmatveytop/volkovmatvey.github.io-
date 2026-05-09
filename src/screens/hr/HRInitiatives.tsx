// HM-05 · Управление инициативами · P2
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Clock, Coins, Lightbulb, Filter } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
type InitStatus = 'pending' | 'approved' | 'rejected' | 'reviewing';

interface Initiative {
  id: string;
  author: string;
  initials: string;
  shop: string;
  title: string;
  description: string;
  date: string;
  coins: number;
  status: InitStatus;
}

const INITIATIVES: Initiative[] = [
  {
    id: '1', author: 'Петров Виктор А.', initials: 'ПВ', shop: 'Цех №4',
    title: 'Оптимизация расстановки инструментов на верстаке',
    description: 'Предлагаю изменить расположение инструментов по методу 5S — это сократит время поиска на 3–5 мин за смену.',
    date: '03.05.2025', coins: 300, status: 'pending',
  },
  {
    id: '2', author: 'Козлов Михаил Н.', initials: 'КМ', shop: 'Цех №4',
    title: 'Внедрить чеклист перед запуском станка ЧПУ',
    description: 'Предлагаю стандартизировать предпусковую проверку. Подготовил шаблон чеклиста на 8 пунктов.',
    date: '02.05.2025', coins: 500, status: 'pending',
  },
  {
    id: '3', author: 'Сидоров Иван П.', initials: 'СИ', shop: 'Цех №4',
    title: 'Предложение по улучшению вентиляции в зоне сварки',
    description: 'Дополнительные вытяжные зонты снизят концентрацию сварочных аэрозолей. Смета: ~50 000 руб.',
    date: '01.05.2025', coins: 700, status: 'reviewing',
  },
  {
    id: '4', author: 'Волков Сергей А.', initials: 'ВС', shop: 'Цех №3',
    title: 'Использование QR-кодов на оборудовании для быстрого доступа к инструкциям',
    description: 'Наклеить QR-коды на станки, которые ведут на инструкции в приложении. Нулевые затраты.',
    date: '30.04.2025', coins: 200, status: 'approved',
  },
  {
    id: '5', author: 'Громов Денис С.', initials: 'ГД', shop: 'Цех №4',
    title: 'Перенос места хранения СИЗ ближе к рабочей зоне',
    description: 'Шкаф со средствами индивидуальной защиты слишком далеко — рабочие часто пропускают надевание.',
    date: '28.04.2025', coins: 150, status: 'rejected',
  },
];

const STATUS_CONFIG: Record<InitStatus, { label: string; color: string; bg: string; border: string }> = {
  pending:   { label: 'Новая',            color: '#F97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.3)'  },
  reviewing: { label: 'На рассмотрении', color: '#378ADD', bg: 'rgba(55,138,221,0.1)', border: 'rgba(55,138,221,0.3)'  },
  approved:  { label: 'Одобрено',         color: '#1D9E75', bg: 'rgba(29,158,117,0.1)', border: 'rgba(29,158,117,0.3)'  },
  rejected:  { label: 'Отклонено',        color: '#E24B4A', bg: 'rgba(226,75,74,0.1)',  border: 'rgba(226,75,74,0.3)'   },
};

const INIT_COLORS = ['#378ADD', '#F97316', '#1D9E75', '#EF9F27', '#E24B4A'];

interface HRInitiativesProps {
  onBack: () => void;
}

const HRInitiatives = ({ onBack }: HRInitiativesProps) => {
  const [decisions, setDecisions] = useState<Record<string, InitStatus>>({});
  const [filter, setFilter]       = useState<InitStatus | 'all'>('all');
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const getStatus = (i: Initiative): InitStatus => decisions[i.id] ?? i.status;

  const filtered = INITIATIVES.filter(i => filter === 'all' || getStatus(i) === filter);

  const decide = (id: string, status: InitStatus) =>
    setDecisions(prev => ({ ...prev, [id]: status }));

  const pendingCount = INITIATIVES.filter(i => getStatus(i) === 'pending').length;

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
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Управление инициативами</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>
              Новых предложений:{' '}
              <span style={{ color: '#F97316', fontWeight: 600 }}>{pendingCount}</span>
            </p>
          </div>
        </div>

        {/* Сводка */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {(['pending', 'reviewing', 'approved', 'rejected'] as InitStatus[]).map(s => {
            const sc = STATUS_CONFIG[s];
            const count = INITIATIVES.filter(i => getStatus(i) === s).length;
            return (
              <div key={s} className="rounded-2xl p-4 cursor-pointer"
                style={{ background: '#1A1D26', border: `1px solid ${filter === s ? sc.border : '#232638'}` }}
                onClick={() => setFilter(filter === s ? 'all' : s)}>
                <p style={{ fontSize: 28, fontWeight: 900, color: sc.color, lineHeight: 1 }}>{count}</p>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 4 }}>{sc.label}</p>
              </div>
            );
          })}
        </div>

        {/* Фильтр */}
        <div className="flex items-center gap-2 mb-5">
          <Filter size={13} color="#4B4F63" />
          {(['all', 'pending', 'reviewing', 'approved', 'rejected'] as (InitStatus | 'all')[]).map(k => (
            <button key={k} onClick={() => setFilter(k)}
              className="px-3 py-1.5 rounded-xl"
              style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                color: filter === k ? '#FFFFFF' : '#8B8FA8',
                background: filter === k ? '#F97316' : '#1A1D26' }}>
              {k === 'all' ? 'Все' : STATUS_CONFIG[k].label}
            </button>
          ))}
        </div>

        {/* Карточки */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((init, idx) => {
            const currentStatus = getStatus(init);
            const sc = STATUS_CONFIG[currentStatus];
            const initColor = INIT_COLORS[idx % INIT_COLORS.length];
            const isPending = currentStatus === 'pending';

            return (
              <div key={init.id} className="rounded-2xl p-5"
                style={{ background: '#1A1D26', border: `1px solid ${isPending ? 'rgba(249,115,22,0.2)' : '#232638'}` }}>
                {/* Автор */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${initColor}18`, fontSize: 12, fontWeight: 700, color: initColor }}>
                      {init.initials}
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>{init.author}</p>
                      <p style={{ fontSize: 11, color: '#8B8FA8' }}>{init.shop} · {init.date}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl"
                    style={{ fontSize: 11, fontWeight: 600, color: sc.color, background: sc.bg, border: `1px solid ${sc.border}` }}>
                    {sc.label}
                  </span>
                </div>

                {/* Инициатива */}
                <div className="flex items-start gap-2 mb-3">
                  <Lightbulb size={15} color="#EF9F27" style={{ flexShrink: 0, marginTop: 1 }} />
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4 }}>{init.title}</p>
                </div>
                <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.5, marginBottom: 14 }}>{init.description}</p>

                {/* Монеты */}
                <div className="flex items-center gap-1.5 mb-4">
                  <Coins size={13} color="#F97316" />
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>+{init.coins} монет</span>
                  <span style={{ fontSize: 12, color: '#4B4F63' }}>при одобрении</span>
                </div>

                {/* Кнопки */}
                {isPending && (
                  <div className="flex gap-2">
                    <button onClick={() => decide(init.id, 'approved')}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl"
                      style={{ height: 40, background: 'rgba(29,158,117,0.1)', border: '1px solid #1D9E75', fontSize: 13, fontWeight: 600, color: '#1D9E75', cursor: 'pointer' }}>
                      <CheckCircle2 size={14} />
                      Одобрить (+{init.coins}✦)
                    </button>
                    <button onClick={() => decide(init.id, 'reviewing')}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl"
                      style={{ height: 40, background: 'rgba(55,138,221,0.08)', border: '1px solid rgba(55,138,221,0.3)', fontSize: 13, fontWeight: 600, color: '#378ADD', cursor: 'pointer' }}>
                      <Clock size={14} />
                      Рассмотрение
                    </button>
                    <button onClick={() => decide(init.id, 'rejected')}
                      className="w-10 h-10 flex items-center justify-center rounded-xl"
                      style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.25)', cursor: 'pointer', flexShrink: 0 }}>
                      <XCircle size={15} color="#E24B4A" />
                    </button>
                  </div>
                )}

                {currentStatus === 'approved' && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl"
                    style={{ background: 'rgba(29,158,117,0.06)', border: '1px solid rgba(29,158,117,0.2)' }}>
                    <CheckCircle2 size={14} color="#1D9E75" />
                    <span style={{ fontSize: 12, color: '#1D9E75' }}>Одобрено · {init.coins} монет начислено автоматически</span>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="col-span-2 py-16 text-center">
              <Lightbulb size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontSize: 14, color: '#4B4F63' }}>Нет инициатив по выбранному фильтру</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HRInitiatives;
