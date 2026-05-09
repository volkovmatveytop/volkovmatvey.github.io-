// A-05 · Привязка к предприятию · P1
import React, { useState } from 'react';
import { ArrowLeft, QrCode, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface FactoryBindingProps {
  onNext: () => void;
}

const FactoryBinding = ({ onNext }: FactoryBindingProps) => {
  const [code, setCode] = useState('');

  const isValid = code.trim().length >= 3;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center px-5 pt-14 pb-6">
        <button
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
          Авторизация · А-05
        </p>

        <h1
          className="mb-2 leading-tight"
          style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}
        >
          Подключение
        </h1>

        <p
          className="mb-8"
          style={{ fontSize: 15, color: '#8B8FA8' }}
        >
          Введите идентификатор предприятия для синхронизации
        </p>

        {/* Метка поля */}
        <div className="flex items-center justify-between mb-2">
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: 10, color: '#8B8FA8', fontWeight: 500 }}
          >
            Введите код предприятия
          </p>
          <span
            className="uppercase tracking-wider px-2 py-0.5 rounded-md"
            style={{
              fontSize: 9,
              fontWeight: 700,
              color: '#F97316',
              background: 'rgba(249,115,22,0.1)',
              border: '1px solid rgba(249,115,22,0.2)',
            }}
          >
            Обязательно
          </span>
        </div>

        {/* Поле ввода кода */}
        <input
          type="text"
          value={code}
          onChange={e => setCode(e.target.value.toUpperCase())}
          placeholder="IND-882-90"
          className="w-full rounded-2xl px-4 outline-none mb-6 transition-all"
          style={{
            height: 56,
            background: '#0F1119',
            border: `1px solid ${code ? '#F97316' : '#232638'}`,
            fontSize: 17,
            fontWeight: 600,
            color: '#FFFFFF',
            letterSpacing: 2,
          }}
          onFocus={e => (e.target.style.border = '1px solid #F97316')}
          onBlur={e => (e.target.style.border = `1px solid ${code ? '#F97316' : '#232638'}`)}
        />

        {/* Разделитель ИЛИ */}
        <div className="flex items-center gap-3 mb-6">
          <div style={{ flex: 1, height: 1, background: '#232638' }} />
          <span style={{ fontSize: 13, color: '#4B4F63', fontWeight: 500 }}>ИЛИ</span>
          <div style={{ flex: 1, height: 1, background: '#232638' }} />
        </div>

        {/* Кнопка сканирования QR */}
        <button
          className="w-full flex items-center gap-4 rounded-2xl px-5 transition-transform active:scale-95"
          style={{
            height: 60,
            background: 'transparent',
            border: '1.5px solid #232638',
            cursor: 'pointer',
          }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(55,138,221,0.12)', border: '1px solid rgba(55,138,221,0.2)' }}
          >
            <QrCode size={20} color="#378ADD" />
          </div>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#E2E4EC' }}>
            Сканировать QR-код
          </span>
        </button>
      </div>

      {/* Нижняя часть */}
      <div className="px-5 pb-12 space-y-4">
        {/* Кнопка подтвердить */}
        <button
          onClick={() => isValid && onNext()}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-transform active:scale-95"
          style={{
            height: 56,
            background: isValid ? '#F97316' : '#232638',
            color: isValid ? '#FFFFFF' : '#4B4F63',
            fontSize: 17,
            fontWeight: 700,
            border: 'none',
            cursor: isValid ? 'pointer' : 'default',
            transition: 'background 0.2s',
          }}
        >
          Подтвердить
          <ArrowRight size={20} />
        </button>

        {/* Подвал */}
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={13} color="#4B4F63" />
            <span style={{ fontSize: 11, color: '#4B4F63' }}>ISO/IEC 27001</span>
          </div>
          <span style={{ color: '#232638' }}>·</span>
          <button
            className="flex items-center gap-1.5"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <HelpCircle size={13} color="#4B4F63" />
            <span style={{ fontSize: 11, color: '#4B4F63' }}>Помощь</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FactoryBinding;
