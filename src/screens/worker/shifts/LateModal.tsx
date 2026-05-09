// W-07 · Опоздание — модальное · P1
import React, { useState } from 'react';
import { AlertTriangle, Send, X } from 'lucide-react';
import { Screen } from '../../../types';

// TODO: заменить на API
const MOCK_MINUTES = 22;

interface LateModalProps {
  onDismiss: (s: Screen) => void;
}

const LateModal = ({ onDismiss }: LateModalProps) => {
  const [reason, setReason] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
    setTimeout(() => onDismiss('dashboard'), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', fontFamily: 'Inter, sans-serif' }}>
      <div className="w-full rounded-t-3xl p-6"
        style={{ background: '#1A1D26', border: '1px solid #232638' }}>
        {sent ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(29,158,117,0.1)' }}>
              <Send size={28} color="#1D9E75" />
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, color: '#1D9E75' }}>Отправлено</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 6 }}>Информация отправлена мастеру</p>
          </div>
        ) : (
          <>
            {/* Заголовок */}
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(239,159,39,0.1)' }}>
                  <AlertTriangle size={24} color="#EF9F27" />
                </div>
                <div>
                  <p style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>
                    Вы опоздали на {MOCK_MINUTES} минут
                  </p>
                  <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 2 }}>
                    Зафиксировано СКУД в 08:{MOCK_MINUTES.toString().padStart(2, '0')}
                  </p>
                </div>
              </div>
              <button onClick={() => onDismiss('dashboard')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
                <X size={18} color="#4B4F63" />
              </button>
            </div>

            {/* Поле причины */}
            <div className="mb-5">
              <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 8 }}>
                Причина опоздания{' '}
                <span style={{ fontSize: 12, color: '#4B4F63' }}>(необязательно)</span>
              </p>
              <textarea
                value={reason}
                onChange={e => setReason(e.target.value)}
                placeholder="Опишите причину..."
                rows={3}
                className="w-full rounded-2xl px-4 py-3 outline-none resize-none"
                style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF', fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            {/* Кнопки */}
            <div className="flex gap-3">
              <button onClick={() => onDismiss('dashboard')} className="flex-1 rounded-2xl"
                style={{ height: 52, background: '#232638', border: 'none', fontSize: 15, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Пропустить
              </button>
              <button onClick={handleSend} className="flex-1 flex items-center justify-center gap-2 rounded-2xl"
                style={{ height: 52, background: '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                <Send size={16} />
                Отправить
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LateModal;
