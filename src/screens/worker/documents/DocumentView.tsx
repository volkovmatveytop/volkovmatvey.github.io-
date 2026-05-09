// D-02 · Просмотр документа + D-03 · Подписание · P2
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, FileText } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
const MOCK_DOC = {
  name: 'Согласие на обработку персональных данных',
  date: '03.05.2025',
  text: `СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ

Я, _____________________________, в соответствии с требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных», свободно, своей волей и в своём интересе даю согласие ООО «Промышленное предприятие» (далее — Оператор) на обработку моих персональных данных.

1. ПЕРЕЧЕНЬ ПЕРСОНАЛЬНЫХ ДАННЫХ
Оператору предоставляется право на обработку следующих персональных данных: фамилия, имя, отчество; дата и место рождения; адрес регистрации и места проживания; паспортные данные; идентификационный номер налогоплательщика (ИНН); страховой номер индивидуального лицевого счёта (СНИЛС); сведения о трудовой деятельности.

2. ЦЕЛИ ОБРАБОТКИ
Обработка персональных данных осуществляется в целях ведения кадрового учёта, начисления заработной платы, предоставления отчётности в государственные органы.

3. ПЕРЕЧЕНЬ ДЕЙСТВИЙ
Оператор вправе осуществлять сбор, систематизацию, накопление, хранение, уточнение, использование, передачу, блокирование, обезличивание, уничтожение персональных данных.

4. СРОК ДЕЙСТВИЯ
Настоящее согласие действует в течение всего периода трудовых отношений и в течение 5 лет после их прекращения.

5. ОТЗЫВ СОГЛАСИЯ
Вы вправе отозвать данное согласие путём подачи письменного заявления работодателю.`,
};

interface DocumentViewProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const DocumentView = ({ onBack, onNavigate }: DocumentViewProps) => {
  const [showModal, setShowModal] = useState(false);
  const [signed, setSigned] = useState(false);

  const now = new Date();
  const dateStr = now.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

  const handleSign = () => {
    setSigned(true);
    setTimeout(() => { setShowModal(false); onNavigate('doc-list'); }, 2000);
  };

  return (
    <div className="min-h-screen pb-36" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div>
          <p style={{ fontSize: 11, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: 1 }}>Документ</p>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', lineHeight: 1.3 }}>{MOCK_DOC.name}</p>
        </div>
      </div>

      {/* Иконка */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(55,138,221,0.1)' }}>
          <FileText size={32} color="#378ADD" />
        </div>
      </div>

      {/* Текст документа */}
      <div className="mx-5 rounded-2xl p-5 mb-4" style={{ background: '#0F1119', border: '1px solid #232638' }}>
        <pre style={{ fontSize: 13, color: '#E2E4EC', lineHeight: 1.7, fontFamily: 'Inter, sans-serif', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {MOCK_DOC.text}
        </pre>
      </div>

      {/* Кнопка подписать — фиксированная */}
      <div className="fixed bottom-20 left-0 w-full px-5 pb-4">
        <button onClick={() => setShowModal(true)}
          className="w-full rounded-2xl flex items-center justify-center"
          style={{ height: 56, background: '#F97316', border: 'none', fontSize: 16, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
          Подписать документ
        </button>
      </div>

      {/* Модал подписания */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end"
          style={{ background: 'rgba(0,0,0,0.75)' }}
          onClick={() => !signed && setShowModal(false)}>
          <div className="w-full rounded-t-3xl p-6"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
            onClick={e => e.stopPropagation()}>
            {signed ? (
              <div className="text-center py-6">
                <CheckCircle2 size={48} color="#1D9E75" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: 18, fontWeight: 700, color: '#1D9E75' }}>✓ Документ подписан</p>
              </div>
            ) : (
              <>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>
                  Подтвердите подпись
                </p>
                <p style={{ fontSize: 13, color: '#8B8FA8', marginBottom: 5 }}>Вы подписываете:</p>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#E2E4EC', marginBottom: 14 }}>{MOCK_DOC.name}</p>
                <div className="flex items-center gap-4 px-4 py-3 rounded-xl mb-5"
                  style={{ background: '#0F1119', border: '1px solid #232638' }}>
                  <div>
                    <p style={{ fontSize: 11, color: '#4B4F63' }}>Дата и время</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>{dateStr} · {timeStr}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setShowModal(false)} className="flex-1 rounded-2xl"
                    style={{ height: 52, background: '#232638', border: 'none', fontSize: 15, fontWeight: 600, color: '#8B8FA8', cursor: 'pointer' }}>
                    Отмена
                  </button>
                  <button onClick={handleSign} className="flex-1 rounded-2xl"
                    style={{ height: 52, background: '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer' }}>
                    Подписать
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default DocumentView;
