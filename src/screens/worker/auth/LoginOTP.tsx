// A-02 · Ввод номера телефона · P1
// A-03 · Ввод SMS-кода · P1
import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Shield } from 'lucide-react';

interface LoginOTPProps {
  onNext: () => void;
}

const LoginOTP = ({ onNext }: LoginOTPProps) => {
  const [phase, setPhase] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);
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

  const handlePhoneSubmit = () => {
    if (phone.replace(/\D/g, '').length < 10) return;
    setPhase('otp');
    setTimer(45);
    setCanResend(false);
    setTimeout(() => otpRefs[0].current?.focus(), 100);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
    // Автопереход при вводе 4-й цифры
    if (value && index === 3) {
      const full = [...next.slice(0, 3), value].join('');
      if (full.length === 4) onNext();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    setOtp(['', '', '', '']);
    setTimer(45);
    setCanResend(false);
    otpRefs[0].current?.focus();
  };

  // ── A-02 Ввод номера ──────────────────────────────────────────
  if (phase === 'phone') {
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
          {/* Метка */}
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

          <p
            className="mb-8"
            style={{ fontSize: 15, color: '#8B8FA8' }}
          >
            Введите номер — пришлём код подтверждения
          </p>

          {/* Поле ввода номера */}
          <div
            className="flex items-center rounded-2xl mb-5 overflow-hidden"
            style={{
              background: '#0F1119',
              border: '1px solid #232638',
              height: 56,
            }}
          >
            <span
              className="px-4 py-2 flex-shrink-0"
              style={{
                fontSize: 17,
                fontWeight: 600,
                color: '#FFFFFF',
                borderRight: '1px solid #232638',
              }}
            >
              +7
            </span>
            <input
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="900 000 00 00"
              className="flex-1 px-4 outline-none bg-transparent"
              style={{
                fontSize: 17,
                color: '#FFFFFF',
                border: 'none',
                background: 'transparent',
              } as React.CSSProperties}
              onKeyDown={e => e.key === 'Enter' && handlePhoneSubmit()}
            />
          </div>

          {/* Плашка безопасности */}
          <div
            className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-8"
            style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.2)' }}
          >
            <Shield size={18} color="#1D9E75" />
            <div>
              <p style={{ fontSize: 13, color: '#1D9E75', fontWeight: 600 }}>
                Ваши данные защищены
              </p>
              <p style={{ fontSize: 11, color: '#8B8FA8' }}>
                0.2с среднее время отклика · Industrial Grade
              </p>
            </div>
          </div>
        </div>

        {/* Кнопка */}
        <div className="px-5 pb-12">
          <button
            onClick={handlePhoneSubmit}
            className="w-full rounded-2xl transition-transform active:scale-95"
            style={{
              height: 56,
              background: phone.replace(/\D/g, '').length >= 10 ? '#F97316' : '#232638',
              color: phone.replace(/\D/g, '').length >= 10 ? '#FFFFFF' : '#4B4F63',
              fontSize: 17,
              fontWeight: 700,
              border: 'none',
              cursor: phone.replace(/\D/g, '').length >= 10 ? 'pointer' : 'default',
              transition: 'background 0.2s',
            }}
          >
            Получить код
          </button>
        </div>
      </div>
    );
  }

  // ── A-03 Ввод SMS-кода ────────────────────────────────────────
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center px-5 pt-14 pb-6">
        <button
          onClick={() => setPhase('phone')}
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
          Авторизация · А-03
        </p>

        <h1
          className="mb-2 leading-tight"
          style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}
        >
          Введите код
        </h1>

        <p
          className="mb-10"
          style={{ fontSize: 15, color: '#8B8FA8' }}
        >
          Отправили SMS на +7 {phone}
        </p>

        {/* 4 поля OTP */}
        <div className="flex gap-4 justify-center mb-8">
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
              className="text-center rounded-2xl outline-none transition-all"
              style={{
                width: 64,
                height: 64,
                fontSize: 28,
                fontWeight: 700,
                color: '#FFFFFF',
                background: digit ? 'rgba(249,115,22,0.12)' : '#0F1119',
                border: digit ? '2px solid #F97316' : '1px solid #232638',
                caretColor: '#F97316',
              }}
            />
          ))}
        </div>

        {/* Таймер + повторить */}
        <div className="text-center">
          {canResend ? (
            <button
              onClick={handleResend}
              style={{ fontSize: 15, color: '#F97316', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Отправить снова
            </button>
          ) : (
            <p style={{ fontSize: 15, color: '#8B8FA8' }}>
              Повторить через{' '}
              <span style={{ color: '#FFFFFF', fontWeight: 600 }}>
                0:{String(timer).padStart(2, '0')}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Кнопка подтвердить */}
      <div className="px-5 pb-12">
        <button
          onClick={() => otp.every(d => d) && onNext()}
          className="w-full rounded-2xl transition-transform active:scale-95"
          style={{
            height: 56,
            background: otp.every(d => d) ? '#F97316' : '#232638',
            color: otp.every(d => d) ? '#FFFFFF' : '#4B4F63',
            fontSize: 17,
            fontWeight: 700,
            border: 'none',
            cursor: otp.every(d => d) ? 'pointer' : 'default',
            transition: 'background 0.2s',
          }}
        >
          Подтвердить
        </button>
      </div>
    </div>
  );
};

export default LoginOTP;
