// IN-02 · Мои инициативы · P2
import React from 'react';
import { ArrowLeft, Lightbulb, CheckCircle2, XCircle, Clock, Coins, Plus, ChevronRight } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface MyInitiativesProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onNewInitiative: () => void;
}

type InitiativeStatus = 'pending' | 'approved' | 'rejected';

interface Initiative {
  id: string;
  title: string;
  description: string;
  date: string;
  status: InitiativeStatus;
  coins?: number;
  rejectReason?: string;
}

// TODO: заменить на API
const MOCK_INITIATIVES: Initiative[] = [
  {
    id: 'i1',
    title: 'Перенести инструментальный шкаф ближе к рабочей зоне',
    description: 'Сэкономит ~5 минут на смену, снизит усталость при многократных походах',
    date: '28 апреля 2025',
    status: 'approved',
    coins: 50,
  },
  {
    id: 'i2',
    title: 'Установить дополнительное освещение у станка №7',
    description: 'Текущий уровень освещения недостаточен, особенно в ночную смену. Влияет на брак.',
    date: '15 апреля 2025',
    status: 'approved',
    coins: 50,
  },
  {
    id: 'i3',
    title: 'Ввести электронный журнал приёма материалов через QR',
    description: 'Заменить ручную запись на сканирование — ускорит приёмку и снизит ошибки',
    date: '2 мая 2025',
    status: 'pending',
  },
  {
    id: 'i4',
    title: 'Переставить рабочий стол для лучшего обзора цеха',
    description: 'Небольшое изменение планировки для улучшения наблюдения за оборудованием',
    date: '10 марта 2025',
    status: 'rejected',
    rejectReason: 'Не согласуется с требованиями пожарной безопасности',
  },
];

const STATUS_CONFIG: Record<InitiativeStatus, {
  label: string;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
}> = {
  pending: {
    label: 'На рассмотрении',
    color: '#EF9F27',
    bgColor: 'rgba(239,159,39,0.1)',
    icon: <Clock size={13} color="#EF9F27" />,
  },
  approved: {
    label: 'Одобрена',
    color: '#1D9E75',
    bgColor: 'rgba(29,158,117,0.1)',
    icon: <CheckCircle2 size={13} color="#1D9E75" />,
  },
  rejected: {
    label: 'Отклонена',
    color: '#E24B4A',
    bgColor: 'rgba(226,75,74,0.1)',
    icon: <XCircle size={13} color="#E24B4A" />,
  },
};

const MyInitiatives = ({ onBack, onNavigate, onNewInitiative }: MyInitiativesProps) => {
  const totalCoins = MOCK_INITIATIVES
    .filter(i => i.status === 'approved')
    .reduce((sum, i) => sum + (i.coins ?? 0), 0);

  const counts = {
    pending: MOCK_INITIATIVES.filter(i => i.status === 'pending').length,
    approved: MOCK_INITIATIVES.filter(i => i.status === 'approved').length,
    rejected: MOCK_INITIATIVES.filter(i => i.status === 'rejected').length,
  };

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
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Мои инициативы</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>
            {MOCK_INITIATIVES.length} всего · {totalCoins} ISN заработано
          </p>
        </div>
        <button
          onClick={onNewInitiative}
          style={{
            marginLeft: 'auto',
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: '#F97316',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Plus size={18} color="#fff" />
        </button>
      </div>

      <div className="px-5 space-y-4">
        {/* Итоги */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { label: 'На рассмотрении', count: counts.pending, color: '#EF9F27' },
            { label: 'Одобрено', count: counts.approved, color: '#1D9E75' },
            { label: 'Отклонено', count: counts.rejected, color: '#E24B4A' },
          ].map(({ label, count, color }) => (
            <div
              key={label}
              style={{
                background: '#1A1D26',
                border: `1px solid ${color}25`,
                borderRadius: 12,
                padding: '12px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ color: color, fontSize: 22, fontWeight: 800 }}>{count}</div>
              <div style={{ color: '#8B8FA8', fontSize: 10, marginTop: 3, lineHeight: 1.3 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Монеты-итог */}
        {totalCoins > 0 && (
          <div
            style={{
              background: 'rgba(249,115,22,0.08)',
              border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: 14,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Coins size={22} color="#F97316" />
            <div>
              <div style={{ color: '#F97316', fontSize: 15, fontWeight: 700 }}>
                +{totalCoins} ISN получено за инициативы
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 1 }}>
                {counts.approved} одобренных предложений
              </div>
            </div>
          </div>
        )}

        {/* Список инициатив */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {MOCK_INITIATIVES.map(initiative => {
            const cfg = STATUS_CONFIG[initiative.status];
            return (
              <div
                key={initiative.id}
                style={{
                  background: '#1A1D26',
                  border: `1px solid ${initiative.status === 'approved' ? 'rgba(29,158,117,0.2)' : '#232638'}`,
                  borderRadius: 16,
                  padding: '16px',
                }}
              >
                {/* Верх: статус + дата */}
                <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      background: cfg.bgColor,
                      color: cfg.color,
                      borderRadius: 20,
                      padding: '4px 10px',
                      fontSize: 11,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    {cfg.icon}
                    {cfg.label}
                  </div>
                  <span style={{ color: '#4B4F63', fontSize: 11 }}>{initiative.date}</span>
                </div>

                {/* Иконка + заголовок */}
                <div className="flex items-start gap-3" style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: `${cfg.color}12`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Lightbulb size={18} color={cfg.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: 14, fontWeight: 700, lineHeight: 1.4 }}>
                      {initiative.title}
                    </div>
                    <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>
                      {initiative.description}
                    </div>
                  </div>
                </div>

                {/* Монеты при одобрении */}
                {initiative.status === 'approved' && initiative.coins && (
                  <div
                    style={{
                      background: 'rgba(29,158,117,0.08)',
                      borderRadius: 10,
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Coins size={15} color="#1D9E75" />
                    <span style={{ color: '#1D9E75', fontSize: 13, fontWeight: 700 }}>
                      +{initiative.coins} ISN начислено
                    </span>
                  </div>
                )}

                {/* Причина отклонения */}
                {initiative.status === 'rejected' && initiative.rejectReason && (
                  <div
                    style={{
                      background: 'rgba(226,75,74,0.06)',
                      borderRadius: 10,
                      padding: '8px 12px',
                    }}
                  >
                    <span style={{ color: '#8B8FA8', fontSize: 12 }}>
                      Причина: {initiative.rejectReason}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Пустое состояние (если нет) */}
        {MOCK_INITIATIVES.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: '#1A1D26',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
              }}
            >
              <Lightbulb size={28} color="#4B4F63" />
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 14, marginBottom: 16 }}>
              Вы ещё не подавали инициативы
            </div>
            <button
              onClick={onNewInitiative}
              style={{
                height: 44,
                padding: '0 20px',
                borderRadius: 12,
                background: '#F97316',
                border: 'none',
                color: '#fff',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Подать первую
            </button>
          </div>
        )}

        {/* Кнопка — новая инициатива */}
        <button
          onClick={onNewInitiative}
          style={{
            width: '100%', height: 52, borderRadius: 16,
            background: '#F97316', border: 'none',
            color: '#fff', fontSize: 15, fontWeight: 700,
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 8,
          }}
        >
          <Plus size={18} />
          Подать новую инициативу
        </button>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default MyInitiatives;
