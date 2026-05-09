// P-02 · Цифровой ID · P2
import React from 'react';
import { Share2, Download, CheckCircle2, ShieldCheck, Factory, Cpu, ArrowLeft } from 'lucide-react';
import { Screen } from '../../../types';

interface DigitalIDProps {
  onNavigate: (s: Screen) => void;
}

const SKILLS = [
  { title: 'Токарная обработка (4 разряд)', sub: 'Сертификат #A-442', icon: Factory,    date: '12.01.2024', color: '#1D9E75' },
  { title: 'Работа на станках ЧПУ',         sub: 'Siemens Sinumerik', icon: Cpu,         date: '05.11.2023', color: '#378ADD' },
  { title: 'Промышленная безопасность',      sub: 'Уровень II',        icon: ShieldCheck, date: '20.02.2024', color: '#F97316' },
];

const DigitalID = ({ onNavigate }: DigitalIDProps) => (
  <div className="min-h-screen pb-10" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
    {/* Шапка */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 20px 16px' }}>
      <button onClick={() => onNavigate('profile')} style={{
        width: 36, height: 36, borderRadius: 10, background: '#1A1D26', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <ArrowLeft size={18} color="#8B8FA8" />
      </button>
      <h1 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Цифровой ID</h1>
    </div>

    <div style={{ padding: '0 20px 32px', maxWidth: 480, margin: '0 auto' }}>
      {/* QR-карточка */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 20, padding: '24px', marginBottom: 20, textAlign: 'center' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>Алексей Романов</h2>
        <p style={{ fontSize: 12, color: '#F97316', fontWeight: 600, letterSpacing: 1, marginBottom: 20 }}>
          ID: 882-991-042
        </p>

        {/* QR */}
        <div style={{
          background: '#FFFFFF', padding: 16, borderRadius: 16, display: 'inline-block', marginBottom: 20,
          boxShadow: '0 8px 32px rgba(249,115,22,0.15)',
        }}>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=882-991-042"
            alt="QR код"
            style={{ width: 180, height: 180, display: 'block' }}
          />
        </div>

        {/* Рейтинг */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          <div style={{ background: '#13151C', borderRadius: 14, padding: '14px 12px' }}>
            <p style={{ fontSize: 10, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 4 }}>Рейтинг</p>
            <p style={{ fontSize: 28, fontWeight: 900, color: '#F97316', lineHeight: 1 }}>4.9</p>
            <p style={{ fontSize: 11, color: '#4B4F63' }}>из 5.0</p>
          </div>
          <div style={{ background: '#13151C', borderRadius: 14, padding: '14px 12px' }}>
            <p style={{ fontSize: 10, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 4 }}>Статус</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
              <CheckCircle2 size={14} color="#1D9E75" />
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1D9E75' }}>Верифицирован</p>
            </div>
            <p style={{ fontSize: 11, color: '#4B4F63' }}>до 12.05.2027</p>
          </div>
        </div>

        {/* Кнопки */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{
            flex: 1, height: 48, borderRadius: 14, background: '#F97316', border: 'none',
            fontSize: 13, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <Share2 size={16} />
            Поделиться
          </button>
          <button style={{
            flex: 1, height: 48, borderRadius: 14, background: '#1A1D26', border: '1px solid #232638',
            fontSize: 13, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <Download size={16} />
            Скачать PDF
          </button>
        </div>
      </div>

      {/* Навыки */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '16px 18px', marginBottom: 16 }}>
        <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
          Подтверждённые навыки
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SKILLS.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#13151C', borderRadius: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <s.icon size={18} color={s.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', marginBottom: 2 }}>{s.title}</p>
                <p style={{ fontSize: 11, color: '#4B4F63' }}>{s.sub}</p>
              </div>
              <p style={{ fontSize: 11, color: '#4B4F63', flexShrink: 0 }}>{s.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* История занятости */}
      <div style={{ background: '#1A1D26', border: '1px solid #232638', borderRadius: 16, padding: '16px 18px' }}>
        <p style={{ fontSize: 11, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
          История занятости
        </p>
        {[
          { factory: 'АО «Уралмашзавод»', period: '2022 — н.в.', grade: '4 разряд' },
          { factory: 'ООО «Стальмаш»',    period: '2019 — 2022', grade: '3 разряд' },
        ].map((h, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: i > 0 ? '1px solid #232638' : 'none' }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', marginBottom: 2 }}>{h.factory}</p>
              <p style={{ fontSize: 12, color: '#4B4F63' }}>{h.period}</p>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#F97316', background: 'rgba(249,115,22,0.1)', padding: '3px 10px', borderRadius: 20 }}>
              {h.grade}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default DigitalID;
