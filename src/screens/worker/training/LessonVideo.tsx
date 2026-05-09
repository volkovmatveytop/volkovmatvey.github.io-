// L-05 · Видеоурок · P1
import React, { useState } from 'react';
import { ArrowLeft, Play, RotateCcw, RotateCw, Volume2, Maximize, ArrowRight } from 'lucide-react';

interface LessonVideoProps {
  onBack: () => void;
  onNext: () => void;
}

const LessonVideo = ({ onBack, onNext }: LessonVideoProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const progress = 70; // 70% просмотрено

  return (
    <div className="min-h-screen" style={{ background: '#000000', fontFamily: 'Inter, sans-serif' }}>
      {/* Прогресс-бар вверху */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, background: '#232638', zIndex: 50 }}>
        <div style={{ height: '100%', width: '33.3%', background: '#F97316' }} />
      </div>

      {/* Кнопка назад */}
      <button onClick={onBack} style={{
        position: 'absolute', top: 16, left: 16, zIndex: 20,
        width: 40, height: 40, borderRadius: 12, background: 'rgba(0,0,0,0.6)', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <ArrowLeft size={20} color="#FFFFFF" />
      </button>

      {/* Видео-блок */}
      <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#13151C', overflow: 'hidden' }}>
        {/* Градиент */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 40%, rgba(0,0,0,0.6) 100%)', zIndex: 2 }} />

        {/* Плейсхолдер кадра */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0a0e1a 0%, #1A1D26 100%)', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Play size={40} color="rgba(249,115,22,0.3)" fill="rgba(249,115,22,0.3)" />
          </div>
        </div>

        {/* Заголовок видео */}
        <div style={{ position: 'absolute', top: 56, left: 16, right: 16, zIndex: 3 }}>
          <p style={{ fontSize: 11, color: '#F97316', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>
            Обучающий модуль · Урок 5 из 12
          </p>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Инструктаж по технике безопасности</h2>
        </div>

        {/* Кнопка Play по центру */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 3,
            width: 72, height: 72, borderRadius: '50%',
            background: isPlaying ? 'rgba(249,115,22,0.4)' : 'rgba(249,115,22,0.25)',
            border: '2px solid rgba(249,115,22,0.5)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Play size={32} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 4 }} />
        </button>

        {/* Контролы внизу */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 3, padding: '0 16px 16px' }}>
          {/* Прогресс-бар видео */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>08:45</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>12:30</span>
            </div>
            <div style={{ height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 99, position: 'relative' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: '#F97316', borderRadius: 99 }} />
              <div style={{ position: 'absolute', top: '50%', left: `${progress}%`, transform: 'translate(-50%, -50%)', width: 14, height: 14, borderRadius: '50%', background: '#F97316', border: '2px solid #FFFFFF' }} />
            </div>
          </div>
          {/* Иконки */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 20 }}>
              {[RotateCcw, RotateCw, Volume2].map((Icon, i) => (
                <button key={i} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <Icon size={22} color="rgba(255,255,255,0.8)" />
                </button>
              ))}
            </div>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <Maximize size={22} color="rgba(255,255,255,0.8)" />
            </button>
          </div>
        </div>
      </div>

      {/* Описание и кнопка */}
      <div style={{ background: '#0D0F14', padding: '20px 20px 120px' }}>
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>О видео</p>
          <p style={{ fontSize: 14, color: '#8B8FA8', lineHeight: 1.6 }}>
            В этом уроке рассматриваются практические аспекты применения правил безопасности на рабочем месте. Просмотрите видео до конца, чтобы разблокировать тест.
          </p>
        </div>
        <div style={{ background: '#1A1D26', borderRadius: 12, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27' }} />
          <span style={{ fontSize: 12, color: '#8B8FA8' }}>Просмотрите видео до конца, чтобы разблокировать тест</span>
        </div>
      </div>

      {/* Кнопка */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 32px', background: '#0D0F14', borderTop: '1px solid #232638', display: 'flex', gap: 10 }}>
        <button onClick={onBack} style={{ width: 52, height: 52, borderRadius: 14, background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={18} color="#8B8FA8" />
        </button>
        <button onClick={onNext} style={{
          flex: 1, height: 52, borderRadius: 14, background: '#F97316', border: 'none',
          fontSize: 14, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          Продолжить обучение
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default LessonVideo;
