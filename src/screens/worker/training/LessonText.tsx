// L-04 · Текстовый урок · P1
import React from 'react';
import { ArrowLeft, ArrowRight, Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface LessonTextProps {
  onBack: () => void;
  onNext: () => void;
}

const RULES = [
  { num: '01', title: 'Средства индивидуальной защиты',  text: 'Обязательное использование каски, очков и защитной обуви при входе в производственную зону. Игнорирование ведёт к отстранению от смены.' },
  { num: '02', title: 'Зоны доступа',                    text: 'Перемещение разрешено строго по выделенным жёлтым линиям. Запрещён вход в зоны с активным движением погрузчиков без сопровождения.' },
  { num: '03', title: 'Экстренные ситуации',              text: 'При срабатывании сирены немедленно покиньте производственную зону через ближайший аварийный выход. Не пользуйтесь лифтами.' },
];

const LessonText = ({ onBack, onNext }: LessonTextProps) => (
  <div className="min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
    {/* Прогресс-бар */}
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, background: '#232638', zIndex: 50 }}>
      <div style={{ height: '100%', width: '8.33%', background: '#F97316', transition: 'width 0.3s' }} />
    </div>

    {/* Шапка */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 20px 16px', borderBottom: '1px solid #232638' }}>
      <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 10, background: '#1A1D26', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <ArrowLeft size={18} color="#8B8FA8" />
      </button>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>Урок 1 из 12</p>
        <h1 style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>Вводный инструктаж</h1>
      </div>
      <div style={{ background: '#232638', borderRadius: 20, padding: '3px 10px' }}>
        <span style={{ fontSize: 11, color: '#8B8FA8', fontWeight: 600 }}>1 / 12</span>
      </div>
    </div>

    {/* Контент */}
    <div style={{ padding: '20px 20px 120px', maxWidth: 480, margin: '0 auto' }}>
      {/* Лид */}
      <p style={{ fontSize: 15, color: '#E2E4EC', lineHeight: 1.7, marginBottom: 24 }}>
        Добро пожаловать на вводный этап обучения. Ваша безопасность и эффективность работы на производстве зависят от понимания базовых принципов взаимодействия с промышленными системами.
      </p>

      {/* Заголовок раздела */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <Shield size={18} color="#F97316" />
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#F97316' }}>Ключевые правила безопасности</h2>
      </div>

      {/* Правила */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {RULES.map(r => (
          <div key={r.num} style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '14px 16px', borderLeft: '3px solid #F97316' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: '#F97316', opacity: 0.3, lineHeight: 1, flexShrink: 0 }}>{r.num}</span>
              <div>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: 4 }}>{r.title}</h3>
                <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.5 }}>{r.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Предупреждение */}
      <div style={{ background: 'rgba(239,159,39,0.08)', border: '1px solid rgba(239,159,39,0.2)', borderRadius: 14, padding: '14px 16px', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <AlertTriangle size={18} color="#EF9F27" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#EF9F27', marginBottom: 4 }}>Важно запомнить</p>
            <p style={{ fontSize: 13, color: '#8B8FA8', lineHeight: 1.5 }}>
              Перед началом каждой смены необходимо провести визуальный осмотр СИЗ на наличие повреждений. В случае обнаружения дефектов — немедленно обратитесь к мастеру.
            </p>
          </div>
        </div>
      </div>

      {/* Чеклист */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 14, padding: '14px 16px' }}>
        <p style={{ fontSize: 12, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>Проверочный список</p>
        {['Надел каску и защитные очки', 'Ознакомился со схемой эвакуации', 'Получил допуск у мастера'].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: i < 2 ? 10 : 0 }}>
            <CheckCircle2 size={16} color="#1D9E75" />
            <span style={{ fontSize: 13, color: '#E2E4EC' }}>{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Нижние кнопки */}
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 32px', background: '#0D0F14', borderTop: '1px solid #232638', display: 'flex', gap: 10 }}>
      <button onClick={onBack} style={{
        flex: 1, height: 52, borderRadius: 14, background: '#1A1D26', border: '1px solid #232638',
        fontSize: 14, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
      }}>
        <ArrowLeft size={16} />
        Назад
      </button>
      <button onClick={onNext} style={{
        flex: 2, height: 52, borderRadius: 14, background: '#F97316', border: 'none',
        fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
      }}>
        Далее
        <ArrowRight size={16} />
      </button>
    </div>
  </div>
);

export default LessonText;
