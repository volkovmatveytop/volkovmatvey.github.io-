// More · Ещё · P1
import React from 'react';
import { Screen } from '../../types';
import { BottomNavBar } from '../../components/layout';
import { FileText, MessageCircle, Settings, Lightbulb, Cloud, Users2, ChevronRight, LogOut } from 'lucide-react';

const More = ({ onNavigate }: { onNavigate?: (s: Screen) => void }) => {
  const nav = onNavigate ?? (() => {});

  const items = [
    { icon: FileText,      label: 'Документы',       desc: 'Расчётные листы, КЭДО',       screen: 'doc-list' as Screen },
    { icon: MessageCircle, label: 'Коммуникации',     desc: 'Чат, новости, FAQ',            screen: 'chat-list' as Screen },
    { icon: Lightbulb,     label: 'Инициативы',       desc: 'Предложи улучшение',           screen: 'initiative-submit' as Screen },
    { icon: Users2,        label: 'Клубы',            desc: 'Интересы по увлечениям',       screen: 'club-list' as Screen },
    { icon: Cloud,         label: 'Прогноз на смену', desc: 'Погода, здоровье, советы',     screen: 'worker-forecast' as Screen },
    { icon: Settings,      label: 'Настройки',        desc: 'Уведомления, безопасность',   screen: 'profile-settings' as Screen },
  ];

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <div className="px-5 pt-14 pb-6">
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Ещё</h1>
      </div>

      <div className="px-5 space-y-2">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => nav(item.screen)}
            className="w-full flex items-center gap-4 rounded-2xl px-4 py-4 text-left"
            style={{ background: '#1A1D26', border: '1px solid #232638' }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)' }}
            >
              <item.icon size={20} color="#F97316" />
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>{item.label}</p>
              <p style={{ fontSize: 12, color: '#8B8FA8' }}>{item.desc}</p>
            </div>
            <ChevronRight size={18} color="#4B4F63" />
          </button>
        ))}

        <button
          className="w-full flex items-center gap-4 rounded-2xl px-4 py-4 text-left mt-4"
          style={{ background: 'rgba(226,75,74,0.08)', border: '1px solid rgba(226,75,74,0.2)' }}
        >
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(226,75,74,0.12)' }}
          >
            <LogOut size={20} color="#E24B4A" />
          </div>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#E24B4A' }}>Выйти</p>
        </button>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={nav} />
    </div>
  );
};

export default More;
