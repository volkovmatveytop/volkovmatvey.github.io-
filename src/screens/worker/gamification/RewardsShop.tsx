// G-03 · Магазин наград · P1
import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Screen } from '../../../types';

// TODO: заменить на API
const BALANCE = 4550;

const ITEMS = [
  // Отпуск
  { id: '1', cat: 'vacation', emoji: '🏖️', title: 'День отгула',           price: 500,  desc: 'Дополнительный выходной день' },
  { id: '2', cat: 'vacation', emoji: '✈️', title: 'Отгул на полсмены',     price: 300,  desc: 'Уйти на 4 часа раньше' },
  // Питание
  { id: '3', cat: 'food',     emoji: '🍽️', title: 'Обед в столовой',       price: 200,  desc: 'Бесплатный обед на 1 день' },
  { id: '4', cat: 'food',     emoji: '☕', title: 'Кофе-пак на неделю',    price: 150,  desc: '5 чашек кофе/чая' },
  // Мерч
  { id: '5', cat: 'merch',    emoji: '👕', title: 'Футболка РАБОТАЮ',      price: 800,  desc: 'Фирменная футболка L/XL/XXL' },
  { id: '6', cat: 'merch',    emoji: '🧢', title: 'Кепка РАБОТАЮ',         price: 600,  desc: 'Бейсболка с логотипом' },
  { id: '7', cat: 'merch',    emoji: '🎒', title: 'Рюкзак производства',   price: 1500, desc: 'Прочный рюкзак для смены' },
  // Смены
  { id: '8', cat: 'shifts',   emoji: '🔄', title: 'Перенос смены',         price: 400,  desc: 'Поменять смену с коллегой' },
  { id: '9', cat: 'shifts',   emoji: '⚡', title: 'Приоритет в выборе',    price: 1000, desc: 'Первым выбрать смену на след. месяц' },
];

type Cat = 'all' | 'vacation' | 'food' | 'merch' | 'shifts';

const CATS: { key: Cat; label: string }[] = [
  { key: 'all',      label: 'Все' },
  { key: 'vacation', label: '🏖️ Отпуск' },
  { key: 'food',     label: '🍽️ Питание' },
  { key: 'merch',    label: '👕 Мерч' },
  { key: 'shifts',   label: '🔄 Смены' },
];

interface RewardsShopProps {
  onNavigate: (s: Screen) => void;
}

const RewardsShop = ({ onNavigate }: RewardsShopProps) => {
  const [cat, setCat]         = useState<Cat>('all');
  const [confirm, setConfirm] = useState<typeof ITEMS[0] | null>(null);
  const [success, setSuccess] = useState(false);

  const filtered = cat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === cat);

  const handleConfirm = () => {
    setConfirm(null);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('coins-balance')}
            className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
          >
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Магазин наград</h1>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
          style={{ background: 'rgba(239,159,39,0.12)', border: '1px solid rgba(239,159,39,0.2)' }}
        >
          <span style={{ fontSize: 14 }}>🪙</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#EF9F27' }}>
            {BALANCE.toLocaleString('ru')}
          </span>
        </div>
      </div>

      {/* Теги-фильтры */}
      <div className="px-5 mb-5">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATS.map(c => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className="flex-shrink-0 px-4 py-2 rounded-xl transition-all"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color:      cat === c.key ? '#FFFFFF' : '#8B8FA8',
                background: cat === c.key ? '#F97316' : '#1A1D26',
                border:     cat === c.key ? 'none' : '1px solid #232638',
                cursor: 'pointer',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Сетка товаров */}
      <div className="px-5 grid grid-cols-2 gap-3">
        {filtered.map(item => {
          const canAfford = BALANCE >= item.price;
          return (
            <button
              key={item.id}
              onClick={() => canAfford && setConfirm(item)}
              className="flex flex-col rounded-2xl p-4 text-left"
              style={{
                background: canAfford ? '#1A1D26' : '#13151C',
                border: `1px solid ${canAfford ? '#232638' : '#1A1D26'}`,
                opacity: canAfford ? 1 : 0.6,
                cursor: canAfford ? 'pointer' : 'default',
              }}
            >
              <span style={{ fontSize: 32, marginBottom: 8 }}>{item.emoji}</span>
              <p style={{ fontSize: 14, fontWeight: 600, color: canAfford ? '#FFFFFF' : '#4B4F63', lineHeight: 1.3, marginBottom: 4 }}>
                {item.title}
              </p>
              <p style={{ fontSize: 11, color: '#4B4F63', marginBottom: 10, lineHeight: 1.4 }}>
                {item.desc}
              </p>
              <div className="mt-auto flex items-center gap-1">
                <span style={{ fontSize: 12 }}>🪙</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: canAfford ? '#EF9F27' : '#4B4F63' }}>
                  {item.price}
                </span>
                {!canAfford && (
                  <span style={{ fontSize: 10, color: '#4B4F63', marginLeft: 2 }}>не хватает</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Модальное окно подтверждения */}
      {confirm && (
        <div
          className="fixed inset-0 flex items-end z-50"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setConfirm(null)}
        >
          <div
            className="w-full rounded-t-3xl p-6"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center mb-5">
              <span style={{ fontSize: 48 }}>{confirm.emoji}</span>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginTop: 8 }}>
                {confirm.title}
              </h3>
              <p style={{ fontSize: 14, color: '#8B8FA8', marginTop: 4 }}>{confirm.desc}</p>
            </div>
            <div
              className="flex justify-between items-center rounded-2xl px-4 py-3 mb-5"
              style={{ background: '#13151C' }}
            >
              <span style={{ fontSize: 14, color: '#8B8FA8' }}>Стоимость</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#EF9F27' }}>🪙 {confirm.price} ISN</span>
            </div>
            <div className="flex justify-between text-sm mb-6 px-1">
              <span style={{ fontSize: 13, color: '#8B8FA8' }}>Баланс до: <b style={{ color: '#FFFFFF' }}>{BALANCE.toLocaleString('ru')}</b></span>
              <span style={{ fontSize: 13, color: '#8B8FA8' }}>После: <b style={{ color: '#F97316' }}>{(BALANCE - confirm.price).toLocaleString('ru')}</b></span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirm(null)}
                className="flex-1 rounded-2xl"
                style={{ height: 52, background: '#232638', border: 'none', fontSize: 15, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}
              >
                Отмена
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 rounded-2xl"
                style={{ height: 52, background: '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}
              >
                Подтвердить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Тост об успехе */}
      {success && (
        <div
          className="fixed top-16 left-5 right-5 flex items-center gap-3 rounded-2xl px-4 py-3 z-50"
          style={{ background: '#1D9E75', boxShadow: '0 8px 24px rgba(29,158,117,0.4)' }}
        >
          <Check size={20} color="#FFFFFF" />
          <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>
            Заявка отправлена в HR ✓
          </p>
        </div>
      )}
    </div>
  );
};

export default RewardsShop;
