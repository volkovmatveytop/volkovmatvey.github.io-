// W-03 · QR-сканер смены · P1
import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle, QrCode } from 'lucide-react';
import { Screen } from '../../../types';

interface QRScannerProps {
  onBack: () => void;
  onSuccess: () => void;
  onManual: () => void;
}

type ScanState = 'scanning' | 'success' | 'error';

// TODO: заменить на API — реальное сканирование через браузерный MediaDevices API
const QRScanner = ({ onBack, onSuccess, onManual }: QRScannerProps) => {
  const [scanState, setScanState] = useState<ScanState>('scanning');
  const [scanLinePos, setScanLinePos] = useState(0);
  const [successTime, setSuccessTime] = useState('');

  // Анимация полосы сканирования
  useEffect(() => {
    if (scanState !== 'scanning') return;
    let pos = 0;
    let dir = 1;
    const interval = setInterval(() => {
      pos += dir * 2;
      if (pos >= 100) dir = -1;
      if (pos <= 0) dir = 1;
      setScanLinePos(pos);
    }, 16);
    return () => clearInterval(interval);
  }, [scanState]);

  // Симуляция успешного сканирования (в production — реальный QR-decoder)
  const handleSimulateScan = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setSuccessTime(`${hh}:${mm}`);
    setScanState('success');
    setTimeout(() => {
      onSuccess();
    }, 2000);
  };

  const handleSimulateError = () => {
    setScanState('error');
  };

  const handleRetry = () => {
    setScanState('scanning');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Имитация камеры — тёмный фон с зернистостью */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #0a0c10 0%, #111318 50%, #0d0f14 100%)',
          opacity: 0.95,
        }}
      />

      {/* Верхний оверлей */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          background: 'rgba(0,0,0,0.6)',
          paddingTop: 56,
          paddingBottom: 24,
          paddingLeft: 20,
          paddingRight: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          zIndex: 10,
        }}
      >
        <button
          onClick={onBack}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <span style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>Сканирование QR</span>
      </div>

      {/* Зона сканирования */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        {scanState === 'scanning' && (
          <>
            {/* Затемнение по сторонам */}
            <div
              style={{
                position: 'absolute',
                inset: -1000,
                background: 'rgba(0,0,0,0.55)',
                zIndex: -1,
              }}
            />

            {/* Рамка сканирования 260×260 */}
            <div
              style={{
                width: 260,
                height: 260,
                position: 'relative',
              }}
            >
              {/* Угловые акценты оранжевые */}
              {/* Верхний левый */}
              <div style={{ position: 'absolute', top: 0, left: 0 }}>
                <div style={{ width: 32, height: 4, background: '#F97316', borderRadius: 2 }} />
                <div style={{ width: 4, height: 32, background: '#F97316', borderRadius: 2, marginTop: -4 }} />
              </div>
              {/* Верхний правый */}
              <div style={{ position: 'absolute', top: 0, right: 0 }}>
                <div style={{ width: 32, height: 4, background: '#F97316', borderRadius: 2, marginLeft: 'auto' }} />
                <div style={{ width: 4, height: 32, background: '#F97316', borderRadius: 2, marginLeft: 'auto', marginTop: -4 }} />
              </div>
              {/* Нижний левый */}
              <div style={{ position: 'absolute', bottom: 0, left: 0 }}>
                <div style={{ width: 4, height: 32, background: '#F97316', borderRadius: 2 }} />
                <div style={{ width: 32, height: 4, background: '#F97316', borderRadius: 2, marginTop: -4 }} />
              </div>
              {/* Нижний правый */}
              <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
                <div style={{ width: 4, height: 32, background: '#F97316', borderRadius: 2, marginLeft: 'auto' }} />
                <div style={{ width: 32, height: 4, background: '#F97316', borderRadius: 2, marginLeft: 'auto', marginTop: -4 }} />
              </div>

              {/* Полоса сканирования */}
              <div
                style={{
                  position: 'absolute',
                  left: 4,
                  right: 4,
                  height: 2,
                  background: 'linear-gradient(90deg, transparent, #F97316, transparent)',
                  top: `${scanLinePos}%`,
                  boxShadow: '0 0 8px rgba(249,115,22,0.8)',
                  transition: 'top 16ms linear',
                }}
              />

              {/* Сетка (лёгкая) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(rgba(249,115,22,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.04) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                }}
              />
            </div>
          </>
        )}

        {/* Состояние успеха */}
        {scanState === 'success' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                background: 'rgba(29,158,117,0.15)',
                border: '2px solid #1D9E75',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'popIn 0.3s ease-out',
              }}
            >
              <CheckCircle2 size={48} color="#1D9E75" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#1D9E75', fontSize: 20, fontWeight: 700 }}>QR распознан</div>
              <div style={{ color: '#8B8FA8', fontSize: 14, marginTop: 4 }}>
                Смена начата в {successTime}
              </div>
            </div>
          </div>
        )}

        {/* Состояние ошибки */}
        {scanState === 'error' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                background: 'rgba(226,75,74,0.15)',
                border: '2px solid #E24B4A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AlertCircle size={48} color="#E24B4A" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#E24B4A', fontSize: 20, fontWeight: 700 }}>QR не распознан</div>
              <div style={{ color: '#8B8FA8', fontSize: 14, marginTop: 4 }}>
                Убедитесь, что QR-код в рамке и хорошо освещён
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Подпись под рамкой */}
      {scanState === 'scanning' && (
        <div style={{ position: 'relative', zIndex: 10, marginTop: 32, textAlign: 'center', paddingHorizontal: 32 }}>
          <p style={{ color: '#fff', fontSize: 16, fontWeight: 500, margin: 0 }}>
            Отсканируйте QR на турникете
          </p>
          <p style={{ color: '#8B8FA8', fontSize: 13, marginTop: 6 }}>
            Наведите камеру на QR-код начала смены
          </p>
        </div>
      )}

      {/* Нижние кнопки */}
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          left: 20,
          right: 20,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* DEV-кнопки для симуляции (в production убрать) */}
        {scanState === 'scanning' && (
          <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
            <button
              onClick={handleSimulateScan}
              style={{
                flex: 1,
                height: 44,
                borderRadius: 12,
                background: 'rgba(29,158,117,0.15)',
                border: '1px dashed rgba(29,158,117,0.4)',
                color: '#1D9E75',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              [DEV] Успех
            </button>
            <button
              onClick={handleSimulateError}
              style={{
                flex: 1,
                height: 44,
                borderRadius: 12,
                background: 'rgba(226,75,74,0.1)',
                border: '1px dashed rgba(226,75,74,0.3)',
                color: '#E24B4A',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              [DEV] Ошибка
            </button>
          </div>
        )}

        {scanState === 'error' && (
          <button
            onClick={handleRetry}
            style={{
              width: '100%',
              height: 52,
              borderRadius: 16,
              background: '#F97316',
              border: 'none',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Попробовать снова
          </button>
        )}

        <button
          onClick={onManual}
          style={{
            width: '100%',
            height: 52,
            borderRadius: 16,
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.3)',
            color: '#fff',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Начать смену вручную
        </button>
      </div>

      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default QRScanner;
