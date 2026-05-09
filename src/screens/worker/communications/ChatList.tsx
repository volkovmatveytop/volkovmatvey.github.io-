// C-01 · Список чатов · P1
import React, { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

// TODO: заменить на API
type ChatTab = 'hr' | 'master' | 'support';

interface Chat {
  id: string;
  tab: ChatTab;
  name: string;
  initials: string;
  preview: string;
  time: string;
  unread: number;
  color: string;
}

const CHATS: Chat[] = [
  { id: '1', tab: 'hr',      name: 'Иванова С. (HR)',     initials: 'ИС', preview: 'Ваша заявка на отпуск одобрена!', time: '10:42', unread: 1, color: '#F97316' },
  { id: '2', tab: 'master',  name: 'Кузнецов П. (мастер)', initials: 'КП', preview: 'Не забудь про задачу в секции B', time: '09:15', unread: 2, color: '#378ADD' },
  { id: '3', tab: 'support', name: 'Поддержка РАБОТАЮ',   initials: 'П',  preview: 'Ваш запрос #4471 обработан.',      time: 'Вчера', unread: 0, color: '#1D9E75' },
];

const TAB_LABELS: Record<ChatTab, string> = {
  hr: 'HR', master: 'Мастер', support: 'Поддержка',
};

interface ChatListProps {
  onChatOpen: (s: Screen) => void;
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const ChatList = ({ onChatOpen, onBack, onNavigate }: ChatListProps) => {
  const [tab, setTab] = useState<ChatTab>('hr');
  const filtered = CHATS.filter(c => c.tab === tab);

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-2xl"
          style={{ background: '#1A1D26', border: '1px solid #232638' }}>
          <ArrowLeft size={20} color="#E2E4EC" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>Сообщения</h1>
      </div>

      {/* Табы */}
      <div className="flex gap-2 px-5 mb-4">
        {(['hr', 'master', 'support'] as ChatTab[]).map(t => {
          const cnt = CHATS.filter(c => c.tab === t && c.unread > 0).reduce((s, c) => s + c.unread, 0);
          return (
            <button key={t} onClick={() => setTab(t)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl"
              style={{ background: tab === t ? '#F97316' : '#1A1D26', border: `1px solid ${tab === t ? '#F97316' : '#232638'}`, fontSize: 14, fontWeight: 600, color: tab === t ? '#FFFFFF' : '#8B8FA8', cursor: 'pointer' }}>
              {TAB_LABELS[t]}
              {cnt > 0 && (
                <span className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: tab === t ? 'rgba(255,255,255,0.25)' : '#E24B4A', fontSize: 10, fontWeight: 700, color: '#FFFFFF' }}>
                  {cnt}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Список чатов */}
      <div className="px-5 space-y-2">
        {filtered.map(chat => (
          <button key={chat.id} onClick={() => onChatOpen('chat-dialog')}
            className="w-full flex items-center gap-4 rounded-2xl p-4 text-left"
            style={{ background: '#1A1D26', border: `1px solid ${chat.unread > 0 ? 'rgba(249,115,22,0.25)' : '#232638'}`, cursor: 'pointer' }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${chat.color}18`, fontSize: 13, fontWeight: 700, color: chat.color }}>
              {chat.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>{chat.name}</p>
                <p style={{ fontSize: 11, color: '#4B4F63' }}>{chat.time}</p>
              </div>
              <p style={{ fontSize: 13, color: '#8B8FA8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {chat.preview}
              </p>
            </div>
            {chat.unread > 0 && (
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#F97316', fontSize: 11, fontWeight: 700, color: '#FFFFFF' }}>
                {chat.unread}
              </div>
            )}
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <MessageCircle size={40} color="#232638" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 14, color: '#4B4F63' }}>Нет диалогов</p>
          </div>
        )}
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default ChatList;
