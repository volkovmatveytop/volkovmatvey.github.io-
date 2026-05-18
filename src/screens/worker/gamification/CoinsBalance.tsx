// G-02 · Мои монеты · P1
import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, ShoppingBag, Loader } from 'lucide-react';
import { Screen } from '../../../types';
import { getMyCoins, type CoinTransaction } from '../../../api/workers';

// ── Маппинг типов транзакций → иконка ────────────────────
const TX_ICON: Record<string, string> = {
  TASK_BONUS:      '✅',
  COURSE_BONUS:    '📚',
  REWARD_PURCHASE: '🎁',
  STREAK_BONUS:    '🔥',
  RATING_BONUS:    '⭐',
  INITIATIVE:      '💡',
  ATTENDANCE:      '📍',
};

function txIcon(type: string): string {
  return TX_ICON[type] ?? '🪙';
}

function txIsIncome(amount: number): boolean {
  return amount > 0;
}

function formatTxDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const isToday =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  const isYesterday = (() => {
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    return (
      d.getDate() === yest.getDate() &&
      d.getMonth() === yest.getMonth() &&
      d.getFullYear() === yest.getFullYear()
    );
  })();

  const time = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  if (isToday)     return `Сегодня, ${time}`;
  if (isYesterday) return `Вчера, ${time}`;
  return `${d.getDate()} ${d.toLocaleString('ru-RU', { month: 'short' })}, ${time}`;
}

// ── Пожизненная рента — пока mock ─────────────────────────
// TODO: заменить на API — /api/workers/me/rent
const MOCK_RENT = { total: 850, courses: 500, grade: 350 };

// ── Компонент ─────────────────────────────────────────────

interface CoinsBalanceProps {
  onNavigate: (s: Screen) => void;
}

const CoinsBalance = ({ onNavigate }: CoinsBalanceProps) => {
  const [balance, setBalance]           = useState<number | null>(null);
  const [transactions, setTransactions] = useState<CoinTransaction[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getMyCoins();
      setBalance(res.balance);
      setTransactions(res.transactions);
    } catch {
      setError('Не удалось загрузить данные о монетах');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={() => onNavigate('gamification')}
          className="w-10 h-10 flex items-center justify-center rounded-xl"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Мои монеты</h1>
      </div>

      <div className="px-5 space-y-4">
        {/* Баланс */}
        <div
          className="rounded-2xl p-6 text-center relative overflow-hidden"
          style={{ background: '#13151C', border: '1px solid #232638' }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{ background: 'radial-gradient(circle at 50% 30%, #EF9F27, transparent 65%)' }}
          />
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader size={32} color="#EF9F27" className="animate-spin" />
            </div>
          ) : (
            <>
              <span style={{ fontSize: 48, display: 'block', marginBottom: 4 }}>🪙</span>
              <p
                className="leading-none"
                style={{ fontSize: 56, fontWeight: 900, color: '#EF9F27', letterSpacing: -2 }}
              >
                {(balance ?? 0).toLocaleString('ru')}
              </p>
              <p style={{ fontSize: 18, color: '#8B8FA8', marginTop: 4 }}>ISN</p>
            </>
          )}
        </div>

        {/* Ошибка */}
        {!loading && error && (
          <div
            className="rounded-2xl p-5 text-center"
            style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}
          >
            <p style={{ fontSize: 14, color: '#E24B4A', marginBottom: 12 }}>{error}</p>
            <button
              onClick={() => void load()}
              className="px-5 py-2 rounded-xl"
              style={{ background: '#F97316', border: 'none', fontSize: 13, fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}
            >
              Повторить
            </button>
          </div>
        )}

        {/* Пожизненная рента — TODO: заменить на API */}
        {!loading && !error && (
          <div
            className="rounded-2xl p-4"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
          >
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>Пожизненная рента</p>
              <span
                className="px-2 py-1 rounded-lg"
                style={{ fontSize: 14, fontWeight: 700, color: '#1D9E75', background: 'rgba(29,158,117,0.12)' }}
              >
                +{MOCK_RENT.total} ISN/мес
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>Курсы</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>+{MOCK_RENT.courses} ISN</span>
              </div>
              <div style={{ height: 1, background: '#232638' }} />
              <div className="flex justify-between">
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>Разряд 4</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>+{MOCK_RENT.grade} ISN</span>
              </div>
            </div>
          </div>
        )}

        {/* Кнопка в магазин */}
        <button
          onClick={() => onNavigate('rewards-shop')}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-transform active:scale-95"
          style={{ height: 52, background: '#F97316', border: 'none', cursor: 'pointer' }}
        >
          <ShoppingBag size={18} color="#FFFFFF" />
          <span style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF' }}>Магазин наград</span>
        </button>

        {/* История операций */}
        {!loading && !error && (
          <div>
            <p style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 12 }}>
              История операций
            </p>
            {transactions.length === 0 ? (
              <div className="py-10 text-center">
                <span style={{ fontSize: 32, display: 'block', marginBottom: 8 }}>🪙</span>
                <p style={{ fontSize: 14, color: '#4B4F63' }}>Операций пока нет</p>
              </div>
            ) : (
              <div className="space-y-2">
                {transactions.map(tx => {
                  const income = txIsIncome(tx.amount);
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3"
                      style={{ background: '#1A1D26', border: '1px solid #232638' }}
                    >
                      <span style={{ fontSize: 22, flexShrink: 0 }}>{txIcon(tx.type)}</span>
                      <div className="flex-1 min-w-0">
                        <p
                          className="truncate"
                          style={{ fontSize: 14, fontWeight: 500, color: '#E2E4EC' }}
                        >
                          {tx.description ?? tx.type}
                        </p>
                        <p style={{ fontSize: 11, color: '#4B4F63' }}>{formatTxDate(tx.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {income
                          ? <ArrowUpRight size={14} color="#1D9E75" />
                          : <ArrowDownLeft size={14} color="#E24B4A" />}
                        <span style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: income ? '#1D9E75' : '#E24B4A',
                        }}>
                          {income ? '+' : ''}{tx.amount}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CoinsBalance;
