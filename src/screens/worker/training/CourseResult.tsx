// L-07 · Результат курса · P1
import React from 'react';
import { CheckCircle2, Award, Coins, TrendingUp, ArrowRight } from 'lucide-react';

interface CourseResultProps {
  onNext: () => void;
}

const CourseResult = ({ onNext }: CourseResultProps) => (
  <div className="min-h-screen flex flex-col items-center justify-center"
    style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif', padding: '32px 20px' }}>

    {/* Иконка успеха */}
    <div style={{ position: 'relative', marginBottom: 24 }}>
      <div style={{ position: 'absolute', inset: -16, borderRadius: '50%', background: 'rgba(29,158,117,0.1)', filter: 'blur(20px)' }} />
      <div style={{ position: 'relative', width: 88, height: 88, borderRadius: '50%', background: 'rgba(29,158,117,0.15)', border: '2px solid rgba(29,158,117,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CheckCircle2 size={44} color="#1D9E75" />
      </div>
    </div>

    {/* Заголовок */}
    <h1 style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginBottom: 8, textAlign: 'center' }}>
      Отлично!
    </h1>
    <p style={{ fontSize: 15, color: '#8B8FA8', textAlign: 'center', marginBottom: 32, maxWidth: 300, lineHeight: 1.5 }}>
      Вы успешно завершили курс «Общая техника безопасности»
    </p>

    {/* Статистика */}
    <div style={{ width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
      {[
        { label: 'Прохождение курса',  value: '100%',  icon: CheckCircle2, color: '#1D9E75' },
        { label: 'Результат теста',    value: '92%',   icon: Award,        color: '#F97316' },
        { label: 'Ср. время на урок',  value: '4:30м', icon: TrendingUp,   color: '#378ADD' },
      ].map((item, i) => (
        <div key={i} style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <item.icon size={18} color={item.color} />
            <span style={{ fontSize: 14, color: '#8B8FA8' }}>{item.label}</span>
          </div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>{item.value}</span>
        </div>
      ))}
    </div>

    {/* Награда */}
    <div style={{ width: '100%', maxWidth: 380, background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 16, padding: '20px 20px', marginBottom: 32, textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
        <Coins size={22} color="#F97316" />
        <p style={{ fontSize: 14, fontWeight: 600, color: '#F97316', textTransform: 'uppercase', letterSpacing: 0.8 }}>Начислено</p>
      </div>
      <p style={{ fontSize: 36, fontWeight: 900, color: '#FFFFFF', marginBottom: 4 }}>500 монет</p>
      <p style={{ fontSize: 13, color: '#8B8FA8' }}>Зачислены на баланс · Обменяйте в магазине наград</p>
    </div>

    {/* Кнопка */}
    <button onClick={onNext} style={{
      width: '100%', maxWidth: 380, height: 56, borderRadius: 16, background: '#F97316', border: 'none',
      fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    }}>
      Продолжить обучение
      <ArrowRight size={18} />
    </button>
  </div>
);

export default CourseResult;
