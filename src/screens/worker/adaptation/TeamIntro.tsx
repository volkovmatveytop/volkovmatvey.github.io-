// AD-03 · Знакомство с командой · P2
import React from 'react';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface TeamIntroProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onChatOpen: () => void;
}

// TODO: заменить на API
const MOCK_MASTER = {
  initials: 'ИС',
  name: 'Иванов Сергей Владимирович',
  position: 'Мастер цеха №4',
  rank: '6 разряд',
  experience: '18 лет',
  phone: '+7 (900) 123-45-67',
  tip: 'Обращайся в любое время по рабочим вопросам. По срочным — звони напрямую.',
};

// TODO: заменить на API
const MOCK_TEAM = [
  { id: 'w1', initials: 'ПА', name: 'Петров Алексей', position: 'Слесарь, 4 разряд', level: 'A', levelColor: '#1D9E75' },
  { id: 'w2', initials: 'КМ', name: 'Козлов Михаил', position: 'Слесарь, 3 разряд', level: 'B', levelColor: '#378ADD' },
  { id: 'w3', initials: 'СД', name: 'Сидоров Дмитрий', position: 'Сварщик, 5 разряд', level: 'A', levelColor: '#1D9E75' },
  { id: 'w4', initials: 'НВ', name: 'Новиков Виталий', position: 'Слесарь, 4 разряд', level: 'C', levelColor: '#F97316' },
  { id: 'w5', initials: 'ФИ', name: 'Фёдоров Игорь', position: 'Токарь, 3 разряд', level: 'B', levelColor: '#378ADD' },
  { id: 'w6', initials: 'МС', name: 'Морозов Степан', position: 'Сварщик, 4 разряд', level: 'B', levelColor: '#378ADD' },
  { id: 'w7', initials: 'ВА', name: 'Волков Андрей', position: 'Слесарь, 3 разряд', level: 'C', levelColor: '#F97316' },
  { id: 'w8', initials: 'ЗК', name: 'Зайцев Константин', position: 'Токарь, 4 разряд', level: 'A', levelColor: '#1D9E75' },
];

const TeamIntro = ({ onBack, onNavigate, onChatOpen }: TeamIntroProps) => {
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
            Знакомство с командой
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>
            Цех №4 · {MOCK_TEAM.length + 1} человек
          </p>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Карточка мастера */}
        <div>
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 10 }}>
            ТВОЙ МАСТЕР
          </div>
          <div
            style={{
              background: 'linear-gradient(135deg, #1A1D26, #13151C)',
              border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: 18,
              padding: '18px 18px',
            }}
          >
            <div className="flex items-start gap-4" style={{ marginBottom: 14 }}>
              {/* Аватар мастера */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: 'rgba(249,115,22,0.15)',
                  border: '2px solid rgba(249,115,22,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#F97316',
                  flexShrink: 0,
                }}
              >
                {MOCK_MASTER.initials}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>{MOCK_MASTER.name}</div>
                <div style={{ color: '#F97316', fontSize: 13, marginTop: 2 }}>{MOCK_MASTER.position}</div>
                <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>
                  {MOCK_MASTER.rank} · {MOCK_MASTER.experience} опыта
                </div>
              </div>
            </div>

            {/* Подсказка */}
            <div
              style={{
                background: 'rgba(249,115,22,0.06)',
                border: '1px solid rgba(249,115,22,0.15)',
                borderRadius: 10,
                padding: '10px 12px',
                marginBottom: 14,
              }}
            >
              <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                💡 {MOCK_MASTER.tip}
              </p>
            </div>

            {/* Кнопки */}
            <div className="flex gap-3">
              <button
                onClick={onChatOpen}
                style={{
                  flex: 2,
                  height: 44,
                  borderRadius: 12,
                  background: '#F97316',
                  border: 'none',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <MessageCircle size={16} />
                Написать
              </button>
              <button
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 12,
                  background: '#232638',
                  border: '1px solid #232638',
                  color: '#E2E4EC',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <Phone size={15} />
                Позвонить
              </button>
            </div>
          </div>
        </div>

        {/* Коллеги */}
        <div>
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 10 }}>
            БРИГАДА
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {MOCK_TEAM.map(worker => (
              <div
                key={worker.id}
                style={{
                  background: '#1A1D26',
                  border: '1px solid #232638',
                  borderRadius: 14,
                  padding: '14px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  textAlign: 'center',
                }}
              >
                {/* Аватар */}
                <div style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      background: '#232638',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#8B8FA8',
                    }}
                  >
                    {worker.initials}
                  </div>
                  {/* Уровень-бейдж */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -2,
                      right: -2,
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: worker.levelColor,
                      border: '2px solid #1A1D26',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 9,
                      fontWeight: 800,
                      color: '#fff',
                    }}
                  >
                    {worker.level}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#E2E4EC', fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>
                    {worker.name.split(' ').slice(0, 2).join(' ')}
                  </div>
                  <div style={{ color: '#4B4F63', fontSize: 10, marginTop: 2 }}>
                    {worker.position}
                  </div>
                </div>

                {/* Кнопка написать */}
                <button
                  onClick={onChatOpen}
                  style={{
                    width: '100%',
                    height: 32,
                    borderRadius: 8,
                    background: 'transparent',
                    border: '1px solid #232638',
                    color: '#8B8FA8',
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                  }}
                >
                  <MessageCircle size={12} />
                  Написать
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Уровни — легенда */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 14,
            padding: '14px 16px',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, marginBottom: 10 }}>
            Уровни рейтинга
          </div>
          <div className="flex items-center gap-3">
            {[
              { level: 'A', color: '#1D9E75', label: 'Лучший' },
              { level: 'B', color: '#378ADD', label: 'Хороший' },
              { level: 'C', color: '#F97316', label: 'Средний' },
              { level: 'D', color: '#E24B4A', label: 'Слабый' },
            ].map(l => (
              <div key={l.level} className="flex items-center gap-2" style={{ flex: 1 }}>
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: l.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 800,
                    color: '#fff',
                    flexShrink: 0,
                  }}
                >
                  {l.level}
                </div>
                <span style={{ color: '#8B8FA8', fontSize: 10 }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavBar activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};

export default TeamIntro;
