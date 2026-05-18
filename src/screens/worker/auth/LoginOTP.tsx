// A-02 · Ввод номера телефона · P1
// A-03 · Ввод SMS-кода · P1
import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Shield, AlertCircle, Loader } from 'lucide-react';
import { sendOtp, verifyOtp, normalizePhone, type VerifyOtpResponse } from '../../../api/auth';
import { ApiException } from '../../../api/client';

interface LoginOTPProps {
  onNext: (response: VerifyOtpResponse) => void;
}

const LoginOTP = ({ onNext }: LoginOTPProps) => {
  const [phase, setPhase] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryAfter, setRetryAfter] = useState(0);

  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // Таймер обратного отсчёта
  useEffect(() => {
    if (phase !== 'otp') return;
    if (timer <= 0) { setCanResend(true); return; }
    const id = setTimeout(() => setTimer(t => t - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, timer]);

  // Таймер rate-limit (429)
  useEffect(() => {
    if (retryAfter <= 0) return;
    const id = setTimeout(() => setRetryAfter(t => t - 1), 1000);
    return () => clearTimeout(id);
  }, [retryAfter]);

  // ── A-02: Отправить SMS ────────────────────────────────────
  const handlePhoneSubmit = async () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) return;

    setError(null);
    setLoading(true);

    try {
      const normalized = normalizePhone(phone);
      await sendOtp(normalized);
      setPhase('otp');
      setTimer(45);
      setCanResend(false);
      setTimeout(() => otpRefs[0].current?.focus(), 100);
    } catch (err) {
      if (err instanceof ApiException) {
        if (err.status === 429 && err.body.retryAfterSeconds) {
          setRetryAfter(err.body.retryAfterSeconds);
          setError(`Подождите ${err.body.retryAfterSeconds} секунд перед повторной отправкой`);
        } else {
          setError(err.body.error ?? 'Не удалось отправить код');
        }
      } else {
        setError('Нет соединения с сервером. Проверьте интернет.');
      }
    } finally {
      setLoading(false);
    }
  };

  // ── A-03: Проверить код ────────────────────────────────────
  const handleVerify = async (fullCode: string) => {
    setError(null);
    setLoading(true);

    try {
      const normalized = normalizePhone(phone);
      const response = await verifyOtp(normalized, fullCode);
      onNext(response);
    } catch (err) {
      if (err instanceof ApiException) {
        if (err.body.attemptsLeft !== undefined) {
          setError(`Неверный код. Осталось попыток: ${err.body.attemptsLeft}`);
        } else if (err.body.code === 'OTP_EXPIRED') {
          setError('Код истёк. Запросите новый.');
          setCanResend(true);
          setTimer(0);
        } else if (err.body.code === 'OTP_MAX_ATTEMPTS') {
          setError('Превышено число попыток. Запросите новый код.');
          setOtp(['', '', '', '']);
          setCanResend(true);
          setTimer(0);
        } else {
          setError(err.body.error ?? 'Ошибка проверки кода');
        }
      } else {
        setError('Нет соединения с сервером.');
      }
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    setError(null);
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
    if (value && index === 3) {
      const full = [...next.slice(0, 3), value].join('');
      if (full.length === 4) handleVerify(full);
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleResend = async () => {
    if (!canResend || retryAfter > 0) return;
    setOtp(['', '', '', '']);
    setError(null);
    setLoading(true);
    try {
      await sendOtp(normalizePhone(phone));
      setTimer(45);
      setCanResend(false);
      otpRefs[0].current?.focus();
    } catch (err) {
      if (err instanceof ApiException && err.body.retryAfterSeconds) {
        setRetryAfter(err.body.retryAfterSeconds);
        setError(`Подождите ${err.body.retryAfterSeconds} сек`);
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Переиспользуемый блок ошибки ──────────────────────────
  const ErrorBanner = () => error ? (
    <div
      className="flex items-start gap-2 rounded-2xl px-4 py-3 mb-5"
      style={{ background: 'rgba(226,75,74,0.1)', border: '1px solid rgba(226,75,74,0.25)' }}
    >
      <AlertCircle size={16} color="#E24B4A" style={{ flexShrink: 0, marginTop: 1 }} />
      <p style={{ fontSize: 13, color: '#E24B4A', lineHeight: 1.4 }}>{error}</p>
    </div>
  ) : null;

  // ── A-02 Ввод номера ──────────────────────────────────────────
  if (phase === 'phone') {
    const isPhoneValid = phone.replace(/\D/g, '').length >= 10;
    const isBlocked = retryAfter > 0;

    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
      >
        {/* Шапка */}
        <div className="flex items-center px-5 pt-14 pb-6">
          <button
            onClick={() => {}}
            className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
          >
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
        </div>

        <div className="flex-1 px-5">
          <p
            className="uppercase tracking-widest mb-3"
            style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500 }}
          >
            Авторизация · А-02
          </p>

          <h1
            className="mb-2 leading-tight"
            style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}
          >
            Вход в систему
          </h1>

          <p className="mb-8" style={{ fontSize: 15, color: '#8B8FA8' }}>
            Введите номер — пришлём код подтверждения
          </p>

          {/* Поле ввода номера */}
          <div
            className="flex items-center rounded-2xl mb-5 overflow-hidden"
            style={{ background: '#0F1119', border: '1px solid #232638', height: 56 }}
          >
            <span
              className="px-4 py-2 flex-shrink-0"
              style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF', borderRight: '1px solid #232638' }}
            >
              +7
            </span>
            <input
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={e => { setPhone(e.target.value); setError(null); }}
              placeholder="900 000 00 00"
              className="flex-1 px-4 outline-none bg-transparent"
              style={{ fontSize: 17, color: '#FFFFFF', border: 'none', background: 'transparent' } as React.CSSProperties}
              onKeyDown={e => e.key === 'Enter' && handlePhoneSubmit()}
              disabled={loading}
            />
          </div>

          <ErrorBanner />

          {/* Плашка безопасности */}
          <div
            className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-8"
            style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.2)' }}
          >
            <Shield size={18} color="#1D9E75" />
            <div>
              <p style={{ fontSize: 13, color: '#1D9E75', fontWeight: 600 }}>Ваши данные защищены</p>
              <p style={{ fontSize: 11, color: '#8B8FA8' }}>0.2с среднее время отклика · Industrial Grade</p>
            </div>
          </div>
        </div>

        {/* Кнопка */}
        <div className="px-5 pb-12">
          <button
            onClick={handlePhoneSubmit}
            disabled={!isPhoneValid || loading || isBlocked}
            className="w-full rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-95"
            style={{
              height: 56,
              background: isPhoneValid && !isBlocked ? '#F97316' : '#232638',
              color: isPhoneValid && !isBlocked ? '#FFFFFF' : '#4B4F63',
              fontSize: 17,
              fontWeight: 700,
              border: 'none',
              cursor: isPhoneValid && !loading && !isBlocked ? 'pointer' : 'default',
              transition: 'background 0.2s',
            }}
          >
            {loading ? <Loader size={18} className="animate-spin" /> : null}
            {isBlocked ? `Подождите ${retryAfter} сек` : 'Получить код'}
          </button>
        </div>
      </div>
    );
  }

  // ── A-03 Ввод SMS-кода ────────────────────────────────────────
  const isOtpFull = otp.every(d => d);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center px-5 pt-14 pb-6">
        <button
          onClick={() => { setPhase('phone'); setError(null); setOtp(['', '', '', '']); }}
          className="w-10 h-10 flex items-center justify-center rounded-xl"
          style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} color="#8B8FA8" />
        </button>
      </div>

      <div className="flex-1 px-5">
        <p className="uppercase tracking-widest mb-3" style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500 }}>
          Авторизация · А-03
        </p>

        <h1 className="mb-2 leading-tight" style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}>
          Введите код
        </h1>

        <p className="mb-10" style={{ fontSize: 15, color: '#8B8FA8' }}>
          Отправили SMS на +7 {phone}
        </p>

        {/* 4 поля OTP */}
        <div className="flex gap-4 justify-center mb-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={otpRefs[i]}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleOtpChange(i, e.target.value)}
              onKeyDown={e => handleOtpKeyDown(i, e)}
              disabled={loading}
              className="text-center rounded-2xl outline-none transition-all"
              style={{
                width: 64,
                height: 64,
                fontSize: 28,
                fontWeight: 700,
                color: '#FFFFFF',
                background: digit ? 'rgba(249,115,22,0.12)' : '#0F1119',
                border: error
                  ? '2px solid #E24B4A'
                  : digit ? '2px solid #F97316' : '1px solid #232638',
                caretColor: '#F97316',
                opacity: loading ? 0.6 : 1,
              }}
            />
          ))}
        </div>

        <ErrorBanner />

        {/* Таймер + повторить */}
        <div className="text-center mb-8">
          {canResend ? (
            <button
              onClick={handleResend}
              disabled={loading || retryAfter > 0}
              style={{
                fontSize: 15,
                color: retryAfter > 0 ? '#4B4F63' : '#F97316',
                background: 'none',
                border: 'none',
                cursor: retryAfter > 0 ? 'default' : 'pointer',
              }}
            >
              {retryAfter > 0 ? `Подождите ${retryAfter} сек` : 'Отправить снова'}
            </button>
          ) : (
            <p style={{ fontSize: 15, color: '#8B8FA8' }}>
              Повторить через{' '}
              <span style={{ color: '#FFFFFF', fontWeight: 600 }}>0:{String(timer).padStart(2, '0')}</span>
            </p>
          )}
        </div>
      </div>

      {/* Кнопка подтвердить */}
      <div className="px-5 pb-12">
        <button
          onClick={() => isOtpFull && handleVerify(otp.join(''))}
          disabled={!isOtpFull || loading}
          className="w-full rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-95"
          style={{
            height: 56,
            background: isOtpFull && !loading ? '#F97316' : '#232638',
            color: isOtpFull && !loading ? '#FFFFFF' : '#4B4F63',
            fontSize: 17,
            fontWeight: 700,
            border: 'none',
            cursor: isOtpFull && !loading ? 'pointer' : 'default',
            transition: 'background 0.2s',
          }}
        >
          {loading ? <Loader size={18} className="animate-spin" /> : null}
          {loading ? 'Проверяем...' : 'Подтвердить'}
        </button>
      </div>
    </div>
  );
};

export default LoginOTP;
