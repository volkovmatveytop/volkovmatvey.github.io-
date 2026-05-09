// D-01 · Список документов · P2
import React, { useState } from 'react';
import { ArrowLeft, FileText, Clock, CheckCircle2 } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
type DocTab = 'unsigned' | 'signed';

interface DocItem {
  id: string;
  name: string;
  date: string;
  deadline?: string;
  signed: boolean;
}

const DOCS: DocItem[] = [
  { id: '1', name: 'Согласие на обработку персональных данных',  date: '03.05.2025', deadline: '10.05.2025', signed: false },
  { id: '2', name: 'Уведомление об изменении сменного графика',    date: '01.05.2025', deadline: '07.05.2025', signed: false },
  { id: '3', name: 'Дополнительное соглашение к трудовому договору', date: '28.04.2025', signed: true  },
  { id: '4', name: 'Договор о материальной ответственности',       date: '15.03.2025', signed: true  },
];

interface DocumentListProps {
  onDocOpen: (s: Screen) => void;
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const DocumentList = ({ onDocOpen, onBack, onNavigate }: DocumentListProps) => {
  const [tab, setTab] = useState<DocTab>('unsigned');

  const unsigned = DOCS.filter(d => !d.signed);
  const signed   = DOCS.filter(d =>  d.signed);
  const items    = tab === 'unsigned' ? unsigned : signed;

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Документы</h1>
      </div>

      {/* Табы */}
      <div className="flex gap-3 px-5 mb-4">
        <button onClick={() => setTab('unsigned')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl"
          style={{ background: tab === 'unsigned' ? '#F97316' : '#1A1D26', border: `1px solid ${tab === 'unsigned' ? '#F97316' : '#232638'}`, fontSize: 14, fontWeight: 600, color: tab === 'unsigned' ? '#FFFFFF' : '#8B8FA8', cursor: 'pointer' }}>
          На подпись
          {unsigned.length > 0 && (
            <span className="w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: tab === 'unsigned' ? 'rgba(255,255,255,0.25)' : '#E24B4A', fontSize: 10, fontWeight: 700, color: '#FFFFFF' }}>
              {unsigned.length}
            </span>
          )}
        </button>
        <button onClick={() => setTab('signed')}
          className="px-4 py-2.5 rounded-2xl"
          style={{ background: tab === 'signed' ? '#F97316' : '#1A1D26', border: `1px solid ${tab === 'signed' ? '#F97316' : '#232638'}`, fontSize: 14, fontWeight: 600, color: tab === 'signed' ? '#FFFFFF' : '#8B8FA8', cursor: 'pointer' }}>
          Подписанные
        </button>
      </div>

      {/* Список */}
      <div className="px-5 space-y-3">
        {items.map(doc => (
          <button key={doc.id} onClick={() => onDocOpen('doc-view')}
            className="w-full text-left rounded-2xl p-4"
            style={{ background: '#1A1D26', border: `1px solid ${!doc.signed ? 'rgba(249,115,22,0.2)' : '#232638'}`, cursor: 'pointer' }}>
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: doc.signed ? 'rgba(29,158,117,0.1)' : 'rgba(55,138,221,0.1)' }}>
                {doc.signed
                  ? <CheckCircle2 size={22} color="#1D9E75" />
                  : <FileText     size={22} color="#378ADD" />
                }
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4 }}>{doc.name}</p>
                <p style={{ fontSize: 12, color: '#8B8FA8', marginTop: 4 }}>
                  {doc.signed ? `Подписан ${doc.date}` : `Получен ${doc.date}`}
                </p>
                {!doc.signed && doc.deadline && (
                  <div className="flex items-center gap-1.5 mt-2">
                    <Clock size={11} color="#EF9F27" />
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#EF9F27' }}>до {doc.deadline}</span>
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
        {items.length === 0 && (
          <div className="text-center py-16">
            <FileText size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 14, color: '#4B4F63' }}>
              {tab === 'unsigned' ? 'Нет документов для подписи' : 'Нет подписанных документов'}
            </p>
          </div>
        )}
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default DocumentList;
