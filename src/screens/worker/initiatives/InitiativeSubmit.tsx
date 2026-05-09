// IN-01 · Подать инициативу · P2
import React, { useState } from 'react';
import { ArrowLeft, Lightbulb, Coins, CheckCircle2, ChevronRight } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface InitiativeSubmitProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onMyInitiatives: () => void;
}

const EXAMPLES = [
  'Установить дополнительное освещение у станка №7 для снижения брака',
  'Перенести инструментальный шкаф ближе к рабочей зоне — сэкономим 5 мин/смена',
  'Заменить ручную журнал-регистрацию на QR-сканирование при приёме материалов',
];

const InitiativeSubmit = ({ onBack, onNavigate, onMyInitiatives }: InitiativeSubmitProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [effect, setEffect] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = title.trim().length >= 5 && description.trim().length >= 20;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="min-h-screen pb-32 flex flex-col items-center justify-center px-5"
        style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: '50%',
            background: 'rgba(29,158,117,0.12)',
            border: '2px solid rgba(29,158,117,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <CheckCircle2 size={44} color="#1D9E75" />
        </div>
        <h2 style={{ color: '#fff', fontSize: 22, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>
          Инициатива отправлена!
        </h2>
        <p style={{ color: '#8B8FA8', fontSize: 14, textAlign: 'center', lineHeight: 1.6, marginBottom: 28, maxWidth: 280 }}>
          HR-менеджер рассмотрит её в течение 3 рабочих дней. При одобрении вы получите +50 монет ISN.
        </p>

        {/* Монеты */}
        <div
          style={{
            background: 'rgba(249,115,22,0.08)',
            border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: 14,
            padding: '14px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 24,
            width: '100%',
            maxWidth: 320,
          }}
        >
          <Coins size={28} color="#F97316" />
          <div>
            <div style={{ color: '#F97316', fontSize: 16, fontWeight: 800 }}>+50 монет ISN</div>
            <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 2 }}>при одобрении инициативы</div>
          </div>
        </div>

        <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={onMyInitiatives}
            style={{
              width: '100%', height: 52, borderRadius: 16,
              background: '#F97316', border: 'none',
              color: '#fff', fontSize: 15, fontWeight: 700,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8,
            }}
          >
            Мои инициативы
            <ChevronRight size={18} />
          </button>
          <button
            onClick={onBack}
            style={{
              width: '100%', height: 52, borderRadius: 16,
              background: 'transparent', border: '1px solid #232638',
              color: '#8B8FA8', fontSize: 15, fontWeight: 600, cursor: 'pointer',
            }}
          >
            На главную
          </button>
        </div>

        <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
      </div>
    );
  }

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
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Подать инициативу</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>Предложи улучшение — получи монеты</p>
        </div>
        <button
          onClick={onMyInitiatives}
          style={{
            marginLeft: 'auto',
            background: 'transparent',
            border: 'none',
            color: '#8B8FA8',
            fontSize: 12,
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          Мои
        </button>
      </div>

      <div className="px-5 space-y-4">
        {/* Карточка мотивации */}
        <div
          style={{
            background: 'rgba(249,115,22,0.08)',
            border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: 16,
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(249,115,22,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Coins size={22} color="#F97316" />
          </div>
          <div>
            <div style={{ color: '#F97316', fontSize: 15, fontWeight: 800 }}>
              +50 монет ISN за одобренную инициативу
            </div>
            <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 3, lineHeight: 1.4 }}>
              Лучшие инициативы реализуются и влияют на рейтинг
            </div>
          </div>
        </div>

        {/* Форма */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Название */}
          <div>
            <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>
              НАЗВАНИЕ *
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Кратко опишите суть предложения"
              maxLength={100}
              style={{
                width: '100%',
                height: 48,
                background: '#1A1D26',
                border: `1px solid ${title.length >= 5 ? 'rgba(249,115,22,0.4)' : '#232638'}`,
                borderRadius: 12,
                padding: '0 14px',
                color: '#fff',
                fontSize: 14,
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
            />
            <div style={{ color: '#4B4F63', fontSize: 11, textAlign: 'right', marginTop: 4 }}>
              {title.length}/100
            </div>
          </div>

          {/* Описание */}
          <div>
            <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>
              ОПИСАНИЕ ПРОБЛЕМЫ *
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Опишите текущую проблему и как её решить. Чем конкретнее — тем лучше."
              maxLength={600}
              rows={4}
              style={{
                width: '100%',
                background: '#1A1D26',
                border: `1px solid ${description.length >= 20 ? 'rgba(249,115,22,0.4)' : '#232638'}`,
                borderRadius: 12,
                padding: '12px 14px',
                color: '#fff',
                fontSize: 14,
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                resize: 'none',
                boxSizing: 'border-box',
                lineHeight: 1.5,
                transition: 'border-color 0.2s',
              }}
            />
            <div style={{ color: '#4B4F63', fontSize: 11, textAlign: 'right', marginTop: 4 }}>
              {description.length}/600
            </div>
          </div>

          {/* Ожидаемый эффект */}
          <div>
            <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>
              ОЖИДАЕМЫЙ ЭФФЕКТ
            </label>
            <textarea
              value={effect}
              onChange={e => setEffect(e.target.value)}
              placeholder="Например: сэкономит 10 минут на смену, снизит брак на 5%, улучшит безопасность..."
              maxLength={300}
              rows={3}
              style={{
                width: '100%',
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 12,
                padding: '12px 14px',
                color: '#fff',
                fontSize: 14,
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                resize: 'none',
                boxSizing: 'border-box',
                lineHeight: 1.5,
              }}
            />
          </div>
        </div>

        {/* Примеры */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 14,
            padding: '14px 16px',
          }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
            <Lightbulb size={14} color="#EF9F27" />
            <span style={{ color: '#EF9F27', fontSize: 12, fontWeight: 700 }}>Примеры хороших инициатив</span>
          </div>
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setTitle(ex.substring(0, 80))}
              style={{
                display: 'block',
                width: '100%',
                background: 'transparent',
                border: 'none',
                padding: '6px 0',
                textAlign: 'left',
                cursor: 'pointer',
                borderBottom: i < EXAMPLES.length - 1 ? '1px solid #232638' : 'none',
              }}
            >
              <span style={{ color: '#8B8FA8', fontSize: 12, lineHeight: 1.5 }}>→ {ex}</span>
            </button>
          ))}
        </div>

        {/* Кнопка */}
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          style={{
            width: '100%', height: 52, borderRadius: 16,
            background: canSubmit ? '#F97316' : '#232638',
            border: 'none',
            color: canSubmit ? '#fff' : '#4B4F63',
            fontSize: 15, fontWeight: 700,
            cursor: canSubmit ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            transition: 'background 0.2s',
          }}
        >
          <Lightbulb size={18} />
          Отправить инициативу
        </button>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default InitiativeSubmit;
