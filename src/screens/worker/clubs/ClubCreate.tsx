// CL-03 · Создание клуба · P3
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Image } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface ClubCreateProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onCreated: () => void;
}

const CATEGORIES = [
  { id: 'hobby',      label: 'Хобби',     emoji: '🎨' },
  { id: 'sport',      label: 'Спорт',     emoji: '💪' },
  { id: 'profession', label: 'Профессия', emoji: '🔧' },
  { id: 'family',     label: 'Семья',     emoji: '👨‍👩‍👧' },
  { id: 'transport',  label: 'Транспорт', emoji: '🚗' },
  { id: 'other',      label: 'Другое',    emoji: '✨' },
];

const COVER_EMOJIS = ['🎣', '🚗', '💪', '⭐', '🍳', '🏆', '🎮', '📚', '🌿', '🎸', '⚽', '🔥'];

const ClubCreate = ({ onBack, onNavigate, onCreated }: ClubCreateProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [cover, setCover] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = name.trim().length >= 3 && category !== '' && cover !== '';

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-5 pb-32"
        style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'rgba(29,158,117,0.12)',
            border: '2px solid rgba(29,158,117,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <CheckCircle2 size={40} color="#1D9E75" />
        </div>
        <h2 style={{ color: '#fff', fontSize: 22, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>
          Клуб создан!
        </h2>
        <p style={{ color: '#8B8FA8', fontSize: 14, textAlign: 'center', lineHeight: 1.6, marginBottom: 10, maxWidth: 280 }}>
          «{name}» отправлен на модерацию HR. Обычно одобряют в течение 1 рабочего дня.
        </p>
        <div
          style={{
            fontSize: 48,
            marginBottom: 24,
            width: 80,
            height: 80,
            borderRadius: 20,
            background: '#1A1D26',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {cover}
        </div>
        <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={onCreated}
            style={{
              width: '100%', height: 52, borderRadius: 16,
              background: '#F97316', border: 'none',
              color: '#fff', fontSize: 15, fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            К списку клубов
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
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>Создать клуб</h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>Требует одобрения HR</p>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Выбор обложки (эмодзи) */}
        <div>
          <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: 10 }}>
            ОБЛОЖКА *
          </label>
          {cover ? (
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: '#1A1D26',
                  border: '2px solid #F97316',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                }}
              >
                {cover}
              </div>
              <button
                onClick={() => setCover('')}
                style={{
                  background: 'transparent',
                  border: '1px solid #232638',
                  borderRadius: 8,
                  padding: '6px 12px',
                  color: '#8B8FA8',
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                Изменить
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
              {COVER_EMOJIS.map(emoji => (
                <button
                  key={emoji}
                  onClick={() => setCover(emoji)}
                  style={{
                    height: 44,
                    borderRadius: 10,
                    background: '#1A1D26',
                    border: '1px solid #232638',
                    fontSize: 22,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {emoji}
                </button>
              ))}
              <button
                style={{
                  height: 44,
                  borderRadius: 10,
                  background: '#1A1D26',
                  border: '1px dashed #232638',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#4B4F63',
                }}
              >
                <Image size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Название */}
        <div>
          <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>
            НАЗВАНИЕ *
          </label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Например: Рыбаки цеха №4"
            maxLength={60}
            style={{
              width: '100%',
              height: 48,
              background: '#1A1D26',
              border: `1px solid ${name.length >= 3 ? 'rgba(249,115,22,0.4)' : '#232638'}`,
              borderRadius: 12,
              padding: '0 14px',
              color: '#fff',
              fontSize: 14,
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <div style={{ color: '#4B4F63', fontSize: 11, textAlign: 'right', marginTop: 4 }}>
            {name.length}/60
          </div>
        </div>

        {/* Описание */}
        <div>
          <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>
            ОПИСАНИЕ
          </label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="О чём этот клуб? Чем будете заниматься?"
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

        {/* Категория (сегментный контрол) */}
        <div>
          <label style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: 10 }}>
            КАТЕГОРИЯ *
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  height: 52,
                  borderRadius: 12,
                  background: category === cat.id ? 'rgba(249,115,22,0.12)' : '#1A1D26',
                  border: `1px solid ${category === cat.id ? 'rgba(249,115,22,0.5)' : '#232638'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  gap: 2,
                  transition: 'all 0.15s',
                }}
              >
                <span style={{ fontSize: 16 }}>{cat.emoji}</span>
                <span style={{ color: category === cat.id ? '#F97316' : '#8B8FA8', fontSize: 10, fontWeight: 600 }}>
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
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
            transition: 'background 0.2s',
          }}
        >
          Создать клуб
        </button>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default ClubCreate;
