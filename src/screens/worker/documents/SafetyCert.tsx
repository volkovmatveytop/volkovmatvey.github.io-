// D-04 · Сертификат ТБ · P1
import React from 'react';
import { ArrowLeft, Download, Share2, ShieldCheck, Calendar, Award, QrCode } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface SafetyCertProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

// TODO: заменить на API
const MOCK_CERT = {
  id: 'TB-2025-04812',
  workerName: 'Виктор Алексеевич Петров',
  position: 'Слесарь механосборочных работ, 4 разряд',
  courseName: 'Инструктаж по технике безопасности',
  courseSubtitle: 'Вводный и первичный инструктаж на рабочем месте',
  score: 94,
  maxScore: 100,
  passedDate: '03 мая 2025',
  expiryDate: '03 мая 2026',
  masterName: 'Иванов Сергей Владимирович',
  masterPosition: 'Мастер цеха №4',
  enterprise: 'ООО «Промышленное предприятие»',
};

const SafetyCert = ({ onBack, onNavigate }: SafetyCertProps) => {
  const daysLeft = Math.ceil(
    (new Date('2026-05-03').getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );
  const isExpiringSoon = daysLeft < 30;
  const isExpired = daysLeft < 0;

  const statusColor = isExpired ? '#E24B4A' : isExpiringSoon ? '#EF9F27' : '#1D9E75';
  const statusLabel = isExpired ? 'Истёк' : isExpiringSoon ? 'Скоро истекает' : 'Действителен';

  return (
    <div
      className="min-h-screen pb-32"
      style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button
          onClick={onBack}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: '#1A1D26',
            border: '1px solid #232638',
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
        <div>
          <h1 style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>
            Сертификат ТБ
          </h1>
          <p style={{ color: '#8B8FA8', fontSize: 12, margin: 0 }}>
            {MOCK_CERT.id}
          </p>
        </div>

        {/* Статус */}
        <div style={{ marginLeft: 'auto' }}>
          <span
            style={{
              background: `${statusColor}20`,
              color: statusColor,
              border: `1px solid ${statusColor}40`,
              borderRadius: 20,
              padding: '4px 10px',
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Карточка-сертификат */}
        <div
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid #232638',
            background: '#1A1D26',
          }}
        >
          {/* Шапка сертификата — оранжевая полоса */}
          <div
            style={{
              background: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
              padding: '20px 20px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em' }}>
                РАБОТАЮ
              </div>
              <div style={{ color: '#fff', fontSize: 16, fontWeight: 800, marginTop: 2 }}>
                Сертификат безопасности
              </div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 }}>
                {MOCK_CERT.enterprise}
              </div>
            </div>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={28} color="#fff" />
            </div>
          </div>

          {/* Тело сертификата */}
          <div style={{ padding: '20px' }}>
            {/* Данные сотрудника */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ color: '#8B8FA8', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 4 }}>
                СОТРУДНИК
              </div>
              <div style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>
                {MOCK_CERT.workerName}
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 13, marginTop: 2 }}>
                {MOCK_CERT.position}
              </div>
            </div>

            {/* Название курса */}
            <div
              style={{
                background: '#0F1119',
                borderRadius: 12,
                padding: '14px 16px',
                marginBottom: 16,
              }}
            >
              <div style={{ color: '#8B8FA8', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 6 }}>
                КУРС
              </div>
              <div style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>
                {MOCK_CERT.courseName}
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 3 }}>
                {MOCK_CERT.courseSubtitle}
              </div>
            </div>

            {/* Строка: балл + QR */}
            <div className="flex items-start gap-4">
              {/* Балл */}
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-3 mb-3">
                  <div
                    style={{
                      background: '#1D9E7520',
                      border: '1px solid #1D9E7540',
                      borderRadius: 12,
                      padding: '10px 14px',
                      flex: 1,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ color: '#1D9E75', fontSize: 22, fontWeight: 800 }}>
                      {MOCK_CERT.score}
                      <span style={{ fontSize: 13, fontWeight: 500 }}>/{MOCK_CERT.maxScore}</span>
                    </div>
                    <div style={{ color: '#8B8FA8', fontSize: 10, marginTop: 1 }}>БАЛЛ</div>
                  </div>
                  <Award size={20} color="#EF9F27" />
                </div>

                {/* Даты */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={13} color="#8B8FA8" />
                    <div>
                      <div style={{ color: '#8B8FA8', fontSize: 10 }}>Выдан</div>
                      <div style={{ color: '#E2E4EC', fontSize: 12, fontWeight: 600 }}>
                        {MOCK_CERT.passedDate}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={13} color={isExpiringSoon ? '#EF9F27' : '#8B8FA8'} />
                    <div>
                      <div style={{ color: '#8B8FA8', fontSize: 10 }}>Действителен до</div>
                      <div
                        style={{
                          color: isExpiringSoon ? '#EF9F27' : '#E2E4EC',
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                      >
                        {MOCK_CERT.expiryDate}
                        {!isExpired && (
                          <span style={{ color: '#8B8FA8', fontWeight: 400, marginLeft: 4 }}>
                            ({daysLeft} дн.)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR-код верификации */}
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 80,
                    height: 80,
                    background: '#fff',
                    borderRadius: 10,
                    padding: 6,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* SVG QR-placeholder (реальный QR через API) */}
                  <svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Угловые маркеры QR */}
                    <rect x="2" y="2" width="22" height="22" rx="3" fill="#0D0F14" />
                    <rect x="5" y="5" width="16" height="16" rx="2" fill="white" />
                    <rect x="8" y="8" width="10" height="10" rx="1" fill="#0D0F14" />

                    <rect x="44" y="2" width="22" height="22" rx="3" fill="#0D0F14" />
                    <rect x="47" y="5" width="16" height="16" rx="2" fill="white" />
                    <rect x="50" y="8" width="10" height="10" rx="1" fill="#0D0F14" />

                    <rect x="2" y="44" width="22" height="22" rx="3" fill="#0D0F14" />
                    <rect x="5" y="47" width="16" height="16" rx="2" fill="white" />
                    <rect x="8" y="50" width="10" height="10" rx="1" fill="#0D0F14" />

                    {/* Тело QR (паттерн) */}
                    <rect x="28" y="2" width="4" height="4" fill="#0D0F14" />
                    <rect x="34" y="2" width="4" height="4" fill="#0D0F14" />
                    <rect x="28" y="8" width="4" height="4" fill="#0D0F14" />
                    <rect x="28" y="14" width="4" height="4" fill="#0D0F14" />
                    <rect x="34" y="8" width="4" height="8" fill="#0D0F14" />

                    <rect x="2" y="28" width="4" height="4" fill="#0D0F14" />
                    <rect x="8" y="28" width="4" height="4" fill="#0D0F14" />
                    <rect x="2" y="34" width="8" height="4" fill="#0D0F14" />
                    <rect x="14" y="28" width="4" height="10" fill="#0D0F14" />

                    <rect x="28" y="28" width="10" height="10" rx="2" fill="#F97316" />
                    <rect x="40" y="28" width="4" height="4" fill="#0D0F14" />
                    <rect x="46" y="28" width="4" height="4" fill="#0D0F14" />
                    <rect x="52" y="28" width="4" height="4" fill="#0D0F14" />
                    <rect x="62" y="28" width="4" height="4" fill="#0D0F14" />
                    <rect x="40" y="34" width="4" height="4" fill="#0D0F14" />
                    <rect x="52" y="34" width="4" height="4" fill="#0D0F14" />
                    <rect x="46" y="40" width="4" height="4" fill="#0D0F14" />
                    <rect x="62" y="34" width="4" height="8" fill="#0D0F14" />

                    <rect x="28" y="40" width="4" height="4" fill="#0D0F14" />
                    <rect x="28" y="46" width="4" height="4" fill="#0D0F14" />
                    <rect x="34" y="46" width="4" height="4" fill="#0D0F14" />
                    <rect x="28" y="52" width="10" height="4" fill="#0D0F14" />
                    <rect x="28" y="58" width="4" height="4" fill="#0D0F14" />
                    <rect x="34" y="56" width="4" height="8" fill="#0D0F14" />
                  </svg>
                </div>
                <div style={{ color: '#8B8FA8', fontSize: 9, marginTop: 4, fontWeight: 600 }}>
                  QR ВЕРИФИКАЦИИ
                </div>
              </div>
            </div>

            {/* Подпись мастера */}
            <div
              style={{
                borderTop: '1px solid #232638',
                marginTop: 16,
                paddingTop: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#232638',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#8B8FA8',
                  flexShrink: 0,
                }}
              >
                ИС
              </div>
              <div>
                <div style={{ color: '#8B8FA8', fontSize: 10, fontWeight: 600, letterSpacing: '0.06em' }}>
                  ПОДПИСЬ МАСТЕРА
                </div>
                <div style={{ color: '#E2E4EC', fontSize: 13, fontWeight: 600, marginTop: 1 }}>
                  {MOCK_CERT.masterName}
                </div>
                <div style={{ color: '#8B8FA8', fontSize: 11 }}>
                  {MOCK_CERT.masterPosition}
                </div>
              </div>
              {/* Галочка верификации */}
              <div style={{ marginLeft: 'auto' }}>
                <div
                  style={{
                    background: '#1D9E7520',
                    border: '1px solid #1D9E7540',
                    borderRadius: 20,
                    padding: '3px 8px',
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#1D9E75',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  ✓ Верифицирован
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Предупреждение об истечении */}
        {isExpiringSoon && !isExpired && (
          <div
            style={{
              background: 'rgba(239,159,39,0.1)',
              border: '1px solid rgba(239,159,39,0.3)',
              borderRadius: 14,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Calendar size={18} color="#EF9F27" />
            <div>
              <div style={{ color: '#EF9F27', fontSize: 13, fontWeight: 700 }}>
                Сертификат скоро истекает
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 1 }}>
                Осталось {daysLeft} дней. Обратитесь к мастеру для переаттестации.
              </div>
            </div>
          </div>
        )}

        {isExpired && (
          <div
            style={{
              background: 'rgba(226,75,74,0.1)',
              border: '1px solid rgba(226,75,74,0.3)',
              borderRadius: 14,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <ShieldCheck size={18} color="#E24B4A" />
            <div>
              <div style={{ color: '#E24B4A', fontSize: 13, fontWeight: 700 }}>
                Срок сертификата истёк
              </div>
              <div style={{ color: '#8B8FA8', fontSize: 12, marginTop: 1 }}>
                Необходимо пройти повторный инструктаж.
              </div>
            </div>
          </div>
        )}

        {/* Кнопки действий */}
        <div className="flex gap-3">
          <button
            style={{
              flex: 1,
              height: 52,
              borderRadius: 16,
              background: '#F97316',
              border: 'none',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Download size={18} />
            Скачать PDF
          </button>
          <button
            style={{
              flex: 1,
              height: 52,
              borderRadius: 16,
              background: '#1A1D26',
              border: '1px solid #232638',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Share2 size={18} />
            Поделиться
          </button>
        </div>

        {/* Инфо об инструктаже */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 16,
            padding: '14px 16px',
          }}
        >
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600, marginBottom: 10, letterSpacing: '0.05em' }}>
            О СЕРТИФИКАТЕ
          </div>
          {[
            ['Вид инструктажа', 'Вводный + первичный на рабочем месте'],
            ['Нормативная база', 'Приказ Минтруда №771н от 29.10.2021'],
            ['Период действия', '1 год с даты прохождения'],
            ['Регистрационный №', MOCK_CERT.id],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-start justify-between"
              style={{ marginBottom: 8, gap: 8 }}
            >
              <span style={{ color: '#8B8FA8', fontSize: 12 }}>{label}</span>
              <span style={{ color: '#E2E4EC', fontSize: 12, fontWeight: 500, textAlign: 'right', maxWidth: '55%' }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default SafetyCert;
