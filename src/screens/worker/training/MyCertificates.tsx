// L-09 · Мои сертификаты · P1
import React, { useState } from 'react';
import { ArrowLeft, Award, Share2, QrCode, X } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
interface Certificate {
  id: string;
  course: string;
  category: string;
  date: string;
  score: number;
  color: string;
}

const CERTS: Certificate[] = [
  { id: '1', course: 'Охрана труда 2024',            category: 'Безопасность',        date: '15.03.2025', score: 96, color: '#E24B4A' },
  { id: '2', course: 'Работа с ЧПУ станками',        category: 'Проф. навыки',        date: '28.02.2025', score: 89, color: '#378ADD' },
  { id: '3', course: 'Противопожарная безопасность', category: 'Безопасность',        date: '10.01.2025', score: 100, color: '#EF9F27' },
  { id: '4', course: 'Токарная обработка базовый',   category: 'Проф. навыки',        date: '05.12.2024', score: 92, color: '#1D9E75' },
];

interface CertModalProps {
  cert: Certificate;
  onClose: () => void;
}

const CertModal = ({ cert, onClose }: CertModalProps) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-5"
    style={{ background: 'rgba(0,0,0,0.85)', fontFamily: 'Inter, sans-serif' }}
    onClick={onClose}>
    <div className="w-full rounded-3xl p-6 max-w-sm"
      style={{ background: '#1A1D26', border: `2px solid ${cert.color}40` }}
      onClick={e => e.stopPropagation()}>
      {/* Закрыть */}
      <div className="flex justify-end mb-2">
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
          <X size={18} color="#4B4F63" />
        </button>
      </div>
      {/* Лого */}
      <div className="text-center mb-5">
        <span className="tracking-tighter uppercase" style={{ fontSize: 18, fontWeight: 900, color: '#F97316' }}>
          РАБОТАЮ
        </span>
        <p style={{ fontSize: 10, color: '#4B4F63', marginTop: 2, textTransform: 'uppercase', letterSpacing: 1 }}>
          Сертификат об обучении
        </p>
      </div>
      {/* Медаль */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: `${cert.color}15`, border: `2px solid ${cert.color}40` }}>
          <Award size={32} color={cert.color} />
        </div>
      </div>
      {/* Данные */}
      <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', textAlign: 'center', marginBottom: 4 }}>
        {cert.course}
      </p>
      <p style={{ fontSize: 12, color: '#8B8FA8', textAlign: 'center', marginBottom: 16 }}>
        Пройдено: {cert.date} · Балл: {cert.score}/100
      </p>
      {/* QR-код-заглушка */}
      <div className="flex justify-center mb-5">
        <div className="w-20 h-20 rounded-xl flex items-center justify-center"
          style={{ background: '#0F1119', border: '1px solid #232638' }}>
          <QrCode size={40} color="#4B4F63" />
        </div>
      </div>
      <button className="w-full flex items-center justify-center gap-2 rounded-2xl"
        style={{ height: 48, background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)', fontSize: 14, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
        <Share2 size={16} />
        Поделиться
      </button>
    </div>
  </div>
);

interface MyCertificatesProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const MyCertificates = ({ onBack, onNavigate }: MyCertificatesProps) => {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Мои сертификаты</h1>
          <p style={{ fontSize: 12, color: '#8B8FA8' }}>{CERTS.length} документа</p>
        </div>
      </div>

      <div className="px-5 space-y-3">
        {CERTS.map(cert => (
          <div key={cert.id} className="rounded-2xl p-4"
            style={{ background: '#1A1D26', border: '1px solid #232638', cursor: 'pointer' }}
            onClick={() => setSelected(cert)}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${cert.color}15` }}>
                <Award size={24} color={cert.color} />
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3 }}>{cert.course}</p>
                <p style={{ fontSize: 11, color: '#8B8FA8', marginTop: 2 }}>
                  <span className="px-2 py-0.5 rounded-full" style={{ background: `${cert.color}15`, color: cert.color, fontSize: 10, fontWeight: 700 }}>
                    {cert.category}
                  </span>
                  {' '} · {cert.date}
                </p>
              </div>
              <div className="text-right">
                <p style={{ fontSize: 20, fontWeight: 900, color: cert.color }}>{cert.score}</p>
                <p style={{ fontSize: 10, color: '#4B4F63' }}>из 100</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 rounded-xl mt-3"
              style={{ height: 36, background: 'rgba(249,115,22,0.08)', border: 'none', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}
              onClick={e => { e.stopPropagation(); }}>
              <Share2 size={13} />
              Поделиться
            </button>
          </div>
        ))}
      </div>

      {selected && <CertModal cert={selected} onClose={() => setSelected(null)} />}
      <BottomNavBar activeScreen="training" onNavigate={onNavigate} />
    </div>
  );
};

export default MyCertificates;
