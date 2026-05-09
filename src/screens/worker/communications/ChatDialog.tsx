// C-02 · Диалог · P1
import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Paperclip } from 'lucide-react';
import { Screen } from '../../../types';

// TODO: заменить на API
interface Message {
  id: string;
  text: string;
  time: string;
  own: boolean;
  date?: string;
}

const INITIAL_MESSAGES: Message[] = [
  { id: '1', text: 'Виктор, добрый день!',                          time: '09:00', own: false, date: 'Сегодня' },
  { id: '2', text: 'Ваша заявка на отпуск с 20 по 25 мая одобрена.', time: '09:01', own: false },
  { id: '3', text: 'Добрый день! Спасибо за информацию.',            time: '09:15', own: true  },
  { id: '4', text: 'Можно уточнить — оформление будет через приложение?', time: '09:16', own: true },
  { id: '5', text: 'Да, документы придут вам на подпись в разделе «Документы» до конца дня.', time: '09:22', own: false },
  { id: '6', text: 'Отлично, понял. Спасибо!', time: '09:25', own: true },
];

interface ChatDialogProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const ChatDialog = ({ onBack, onNavigate }: ChatDialogProps) => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
    setMessages(prev => [...prev, { id: Date.now().toString(), text: input.trim(), time, own: true }]);
    setInput('');
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="flex flex-col h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4"
        style={{ borderBottom: '1px solid #232638', background: '#1A1D26' }}>
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#0F1119', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(249,115,22,0.15)', fontSize: 13, fontWeight: 700, color: '#F97316' }}>
          ИС
        </div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>Иванова С. (HR)</p>
          <p style={{ fontSize: 11, color: '#1D9E75' }}>Онлайн</p>
        </div>
      </div>

      {/* Сообщения */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
        {messages.map((msg, i) => {
          const showDate = msg.date && (i === 0 || !messages[i - 1]?.date);
          return (
            <React.Fragment key={msg.id}>
              {showDate && (
                <div className="text-center my-3">
                  <span className="px-3 py-1 rounded-full"
                    style={{ fontSize: 11, color: '#4B4F63', background: '#1A1D26' }}>
                    {msg.date}
                  </span>
                </div>
              )}
              <div className={`flex ${msg.own ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[80%] rounded-2xl px-4 py-2.5"
                  style={{ background: msg.own ? '#7A3A0A' : '#1A1D26', borderRadius: msg.own ? '20px 20px 4px 20px' : '20px 20px 20px 4px' }}>
                  <p style={{ fontSize: 14, color: '#FFFFFF', lineHeight: 1.5 }}>{msg.text}</p>
                  <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 2, textAlign: msg.own ? 'right' : 'left' }}>
                    {msg.time}
                  </p>
                </div>
              </div>
            </React.Fragment>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Поле ввода */}
      <div className="px-4 py-3 flex items-end gap-3"
        style={{ background: '#1A1D26', borderTop: '1px solid #232638' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, marginBottom: 4 }}>
          <Paperclip size={20} color="#4B4F63" />
        </button>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Сообщение..."
          rows={1}
          className="flex-1 rounded-2xl px-4 py-3 outline-none resize-none"
          style={{ background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF', fontFamily: 'Inter, sans-serif', maxHeight: 120 }}
        />
        <button onClick={send} disabled={!input.trim()}
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: input.trim() ? '#F97316' : '#232638', border: 'none', cursor: input.trim() ? 'pointer' : 'not-allowed', transition: 'background 0.2s' }}>
          <Send size={18} color={input.trim() ? '#FFFFFF' : '#4B4F63'} />
        </button>
      </div>
    </div>
  );
};

export default ChatDialog;
