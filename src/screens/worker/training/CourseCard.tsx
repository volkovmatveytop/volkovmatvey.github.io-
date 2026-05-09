// L-03 · Карточка курса · P1
import React from 'react';
import { ArrowLeft, Clock, BookOpen, HelpCircle, Coins, Play, CheckCircle2 } from 'lucide-react';

interface CourseCardProps {
  onBack: () => void;
  onStart: () => void;
}

const CourseCard = ({ onBack, onStart }: CourseCardProps) => (
  <div className="min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
    {/* Обложка */}
    <div style={{ position: 'relative', height: 220, background: 'linear-gradient(135deg, #0a0e1a 0%, #1A1D26 100%)', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(13,15,20,0.1) 0%, rgba(13,15,20,0.85) 100%)',
        zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(249,115,22,0.03) 0px, transparent 2px, transparent 40px)',
      }} />
      {/* Иконка-заглушка */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -60%)', zIndex: 1 }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BookOpen size={36} color="#F97316" />
        </div>
      </div>
      {/* Кнопка назад */}
      <button onClick={onBack} style={{
        position: 'absolute', top: 16, left: 16, zIndex: 10,
        width: 40, height: 40, borderRadius: 12, background: 'rgba(13,15,20,0.8)',
        border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <ArrowLeft size={20} color="#FFFFFF" />
      </button>
      {/* Тег обязательный */}
      <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 10 }}>
        <span style={{ padding: '4px 10px', borderRadius: 20, background: 'rgba(226,75,74,0.2)', border: '1px solid rgba(226,75,74,0.4)', fontSize: 11, fontWeight: 700, color: '#E24B4A' }}>
          ОБЯЗАТЕЛЬНЫЙ
        </span>
      </div>
    </div>

    {/* Контент */}
    <div style={{ padding: '20px 20px 120px' }}>
      {/* Категория */}
      <span style={{ fontSize: 12, color: '#F97316', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>
        Безопасность
      </span>

      {/* Название */}
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', margin: '8px 0 10px', lineHeight: 1.3 }}>
        Общая техника безопасности на производстве
      </h1>

      {/* Автор */}
      <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 16 }}>Автор: Отдел охраны труда · Обязателен к прохождению</p>

      {/* Описание */}
      <p style={{ fontSize: 14, color: '#8B8FA8', lineHeight: 1.6, marginBottom: 20 }}>
        Фундаментальный курс по обеспечению безопасности в промышленном цеху. Правила эксплуатации оборудования, средства индивидуальной защиты и протоколы экстренных ситуаций.
      </p>

      {/* Метрики */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
        {[
          { icon: Clock,       label: 'Длительность', value: '2 часа'   },
          { icon: BookOpen,    label: 'Уроков',        value: '12'        },
          { icon: HelpCircle,  label: 'Тестов',        value: '3'         },
        ].map((m, i) => (
          <div key={i} style={{ background: '#1A1D26', borderRadius: 14, padding: '14px 12px', border: '1px solid #232638', textAlign: 'center' }}>
            <m.icon size={20} color="#F97316" style={{ margin: '0 auto 6px' }} />
            <p style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>{m.value}</p>
            <p style={{ fontSize: 10, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.5 }}>{m.label}</p>
          </div>
        ))}
      </div>

      {/* Награда */}
      <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 16, padding: '16px 18px', marginBottom: 20 }}>
        <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Награда за завершение</p>
        <div style={{ display: 'flex', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Coins size={22} color="#F97316" />
            <div>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#F97316' }}>+120 монет</p>
              <p style={{ fontSize: 11, color: '#4B4F63' }}>Баланс обучения</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={22} color="#1D9E75" />
            <div>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#1D9E75' }}>+15 ISN/мес</p>
              <p style={{ fontSize: 11, color: '#4B4F63' }}>Рента</p>
            </div>
          </div>
        </div>
      </div>

      {/* Прогресс */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: '#8B8FA8' }}>Прогресс курса</span>
          <span style={{ fontSize: 12, color: '#F97316', fontWeight: 600 }}>0%</span>
        </div>
        <div style={{ height: 6, background: '#232638', borderRadius: 99 }}>
          <div style={{ height: '100%', width: '0%', background: '#F97316', borderRadius: 99 }} />
        </div>
      </div>
    </div>

    {/* Фиксированная кнопка */}
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 32px', background: '#0D0F14', borderTop: '1px solid #232638' }}>
      <button
        onClick={onStart}
        style={{
          width: '100%', height: 56, borderRadius: 16, background: '#F97316', border: 'none',
          fontSize: 16, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}
      >
        <Play size={20} fill="#FFFFFF" />
        Начать курс
      </button>
    </div>
  </div>
);

export default CourseCard;
