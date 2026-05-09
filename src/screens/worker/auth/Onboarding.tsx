// A-01 · Приветствие · P1
import { Phone, HelpCircle } from 'lucide-react';

interface OnboardingProps {
  onNext: () => void;
}

const Onboarding = ({ onNext }: OnboardingProps) => {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Верхняя часть — логотип и подзаголовок */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 pt-20 pb-8">
        {/* Иконка с декоративным свечением */}
        <div className="relative mb-10">
          <div
            className="absolute rounded-full"
            style={{
              inset: -32,
              background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)',
            }}
          />
          <div
            className="relative w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(249,115,22,0.12)',
              border: '1px solid rgba(249,115,22,0.25)',
            }}
          >
            <span style={{ fontSize: 38 }}>🏭</span>
          </div>
        </div>

        {/* Логотип */}
        <h1
          className="text-center leading-none uppercase tracking-tighter mb-3"
          style={{ fontSize: 72, fontWeight: 900, color: '#F97316' }}
        >
          РАБОТАЮ
        </h1>

        {/* Подзаголовок */}
        <p
          className="text-center mb-5"
          style={{ fontSize: 18, color: '#E2E4EC', fontWeight: 400 }}
        >
          Твой завод в твоём телефоне
        </p>

        <p
          className="text-center max-w-xs"
          style={{ fontSize: 14, color: '#8B8FA8', lineHeight: 1.6 }}
        >
          Управляй сменами, задачами и развивай карьеру прямо со смартфона
        </p>
      </div>

      {/* Нижняя часть — кнопки */}
      <div className="px-5 pb-12 space-y-3">
        <button
          onClick={onNext}
          className="w-full flex items-center justify-center gap-3 rounded-2xl transition-transform active:scale-95"
          style={{
            height: 56,
            background: '#F97316',
            color: '#FFFFFF',
            fontSize: 17,
            fontWeight: 700,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <Phone size={20} />
          Войти по номеру телефона
        </button>

        <button
          className="w-full flex items-center justify-center gap-2 py-3"
          style={{ color: '#8B8FA8', fontSize: 15, background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <HelpCircle size={16} />
          Помощь
        </button>

        <p className="text-center" style={{ fontSize: 11, color: '#4B4F63', paddingTop: 4 }}>
          v4.0 · Industrial Grade
        </p>
      </div>
    </div>
  );
};

export default Onboarding;
