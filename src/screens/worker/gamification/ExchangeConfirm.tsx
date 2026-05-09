// G-04 · Подтверждение обмена · P1
import React, { useState } from 'react';
import { CheckCircle2, X, Coins } from 'lucide-react';
import { Screen } from '../../../types';

// TODO: заменить на API — в реальности получать товар из стейта
const MOCK_ITEM = {
  name: 'Доп. выходной',
  category: 'Привилегии',
  price: 1200,
  emoji: '🏖',
};

const BALANCE = 4550;

interface ExchangeConfirmProps {
  onConfirm: (s: Screen) => void;
  onCancel: () => void;
}

const ExchangeConfirm = ({ onConfirm, onCancel }: ExchangeConfirmProps) => {
  const [done, setDone] = useState(false);
  const afterBalance = BALANCE - MOCK_ITEM.price;

  const handleConfirm = () => {
    setDone(true);
    setTimeout(() => onConfirm('rewards-shop'), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)', fontFamily: 'Inter, sans-serif' }}>
      <div className="w-full rounded-t-3xl p-6"
        style={{ background: '#1A1D26', border: '1px solid #232638' }}>
        {done ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(29,158,117,0.1)' }}>
              <CheckCircle2 size={32} color="#1D9E75" />
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, color: '#1D9E75' }}>Заявка отправлена в HR ✓</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', marginTop: 6 }}>
              HR свяжется с вами для оформления
            </p>
          </div>
        ) : (
          <>
            {/* Шапка */}
            <div className="flex items-center justify-between mb-5">
              <p style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>Подтверждение обмена</p>
              <button onClick={onCancel}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
                <X size={18} color="#4B4F63" />
              </button>
            </div>

            {/* Товар */}
            <div className="rounded-2xl p-4 mb-5 flex items-center gap-4"
              style={{ background: '#0F1119', border: '1px solid #232638' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(249,115,22,0.1)', fontSize: 28 }}>
                {MOCK_ITEM.emoji}
              </div>
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF' }}>{MOCK_ITEM.name}</p>
                <p style={{ fontSize: 12, color: '#8B8FA8' }}>{MOCK_ITEM.category}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Coins size={13} color="#F97316" />
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#F97316' }}>{MOCK_ITEM.price} ISN</span>
                </div>
              </div>
            </div>

            {/* Баланс */}
            <div className="rounded-2xl p-4 mb-5" style={{ background: '#0F1119', border: '1px solid #232638' }}>
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>Баланс сейчас</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{BALANCE.toLocaleString('ru')} ISN</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>Стоимость</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#E24B4A' }}>–{MOCK_ITEM.price} ISN</span>
              </div>
              <div style={{ height: 1, background: '#232638', margin: '8px 0' }} />
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>Баланс после</span>
                <span style={{ fontSize: 15, fontWeight: 900, color: '#1D9E75' }}>{afterBalance.toLocaleString('ru')} ISN</span>
              </div>
            </div>

            {/* Кнопки */}
            <div className="flex gap-3">
              <button onClick={onCancel} className="flex-1 rounded-2xl"
                style={{ height: 56, background: '#232638', border: 'none', fontSize: 15, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                Отмена
              </button>
              <button onClick={handleConfirm} className="flex-1 rounded-2xl"
                style={{ height: 56, background: '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                Подтвердить
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ExchangeConfirm;
