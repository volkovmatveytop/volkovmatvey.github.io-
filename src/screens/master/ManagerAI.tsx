// M-09 · ИИ-ассистент мастера · P2
import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, RefreshCw } from 'lucide-react';
import { Screen } from '../../types';
import { ManagerSidebar } from '../../components/layout';

// TODO: заменить на Gemini AI API
interface AIMessage {
  role: 'user' | 'assistant';
  text: string;
  action?: { label: string; screen: Screen };
}

const QUICK_CHIPS = [
  { label: '🔄 Найти замену',       prompt: 'Кто может заменить заболевшего рабочего завтра в утреннюю смену?' },
  { label: '🌡️ Прогноз болезней',   prompt: 'Какой прогноз по больничным на следующей неделе?' },
  { label: '📅 Состав смены',       prompt: 'Предложи оптимальный состав бригады на завтра с учётом разрядов.' },
  { label: '⚠️ Риск выгорания',     prompt: 'Кто из бригады сейчас в зоне риска выгорания?' },
  { label: '☁️ Погода на неделю',   prompt: 'Как погода повлияет на явку бригады в эту неделю?' },
];

const AI_RESPONSES: Record<string, AIMessage['action'] & { text: string }> = {
  default: {
    text: 'Анализирую данные по вашей бригаде... На основе поведенческих паттернов и исторических данных я подготовил рекомендацию. Пожалуйста, уточните запрос для более точного ответа.',
    label: '', screen: 'manager-dashboard',
  },
  replace: {
    text: 'Для замены Иванова А.В. (токарь 4 разряда) на завтра рекомендую: Морозов И.В. — доступен, разряд 3, уровень B. Также подойдёт Сидоров И.П. (разряд 4, уровень B, но выходной — потребуется согласие).',
    label: 'Открыть список кандидатов', screen: 'manager-replacement',
  },
  sick: {
    text: 'Прогноз на следующую неделю: 2–3 больничных с вероятностью 65%. В группе риска: Громов Д.С. (снижение активности 14 дней) и Иванов А.В. (прогул в прошлую пятницу). Рекомендую добавить 1 резервного рабочего.',
    label: 'Открыть прогноз', screen: 'manager-forecast',
  },
  formation: {
    text: 'Оптимальный состав на завтра (08:00–20:00, Цех №4): Петров В.А. (4 разряд, A), Козлов М.Н. (5 разряд, A), Сидоров И.П. (4 разряд, B), Волков С.А. (4 разряд, B), Фёдоров О.Д. (4 разряд, A). Покрыты все разряды, хорошая совместимость типов личности.',
    label: 'Сформировать смену', screen: 'manager-formation',
  },
  burnout: {
    text: 'Выявлено 2 сотрудника с риском выгорания: Громов Д.С. (высокий риск, 87%) — 14 дней без активности в приложении, 5 опозданий. Иванов А.В. (высокий риск, 79%) — 2 прогула за месяц. Рекомендую провести личные беседы.',
    label: '', screen: 'manager-dashboard',
  },
  weather: {
    text: 'Погода на неделю: Пн–Вт снег, –18°C (гололёд, риск опозданий +25%). Ср–Чт потепление до –5°C. Пт–Сб снегопад, –12°C. Риск повышенной заболеваемости в понедельник и пятницу.',
    label: 'Прогноз подробнее', screen: 'manager-forecast',
  },
};

function getResponse(text: string): typeof AI_RESPONSES['default'] {
  const t = text.toLowerCase();
  if (t.includes('замен')) return AI_RESPONSES.replace;
  if (t.includes('болезн') || t.includes('больничн')) return AI_RESPONSES.sick;
  if (t.includes('состав') || t.includes('смен') || t.includes('бригад')) return AI_RESPONSES.formation;
  if (t.includes('выгор') || t.includes('риск')) return AI_RESPONSES.burnout;
  if (t.includes('погод')) return AI_RESPONSES.weather;
  return AI_RESPONSES.default;
}

const HISTORY_CHIPS = [
  { text: 'Найти замену', date: '4 мая' },
  { text: 'Прогноз смены', date: '3 мая' },
  { text: 'Состав бригады', date: '2 мая' },
];

interface ManagerAIProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
}

const ManagerAI = ({ onBack, onNavigate }: ManagerAIProps) => {
  const [messages, setMessages]   = useState<AIMessage[]>([]);
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const nav = (s: Screen) => { if (s === 'manager-dashboard') onBack(); else onNavigate(s); };
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim() || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text }]);
    setLoading(true);
    setTimeout(() => {
      const resp = getResponse(text);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: resp.text,
        action: resp.label ? { label: resp.label, screen: resp.screen } : undefined,
      }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <ManagerSidebar activeScreen="manager-dashboard" onNavigate={nav} />

      <main className="flex flex-col" style={{ flex: 1, marginLeft: 240, height: '100vh' }}>
        {/* Шапка */}
        <div className="flex items-center gap-4 px-8 pt-8 pb-4"
          style={{ borderBottom: '1px solid #232638' }}>
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF' }}>ИИ-ассистент</h1>
            <p style={{ fontSize: 13, color: '#8B8FA8' }}>Powered by Gemini AI</p>
          </div>
        </div>

        {/* Быстрые чипы */}
        <div className="flex gap-2 flex-wrap px-8 py-4" style={{ borderBottom: '1px solid #232638' }}>
          {QUICK_CHIPS.map((c, i) => (
            <button key={i} onClick={() => sendMessage(c.prompt)}
              className="px-4 py-2 rounded-xl"
              style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 13, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
              {c.label}
            </button>
          ))}
        </div>

        {/* Сообщения */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <p style={{ fontSize: 48, marginBottom: 12 }}>🤖</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#E2E4EC', marginBottom: 6 }}>Готов помочь</p>
              <p style={{ fontSize: 14, color: '#4B4F63' }}>Задайте вопрос или выберите быстрый запрос</p>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' ? (
                <div className="max-w-2xl rounded-2xl p-5"
                  style={{ background: '#1A1D26', border: '1px solid rgba(249,115,22,0.2)' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ fontSize: 16 }}>🤖</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#F97316' }}>ИИ-ассистент</span>
                  </div>
                  <p style={{ fontSize: 14, color: '#E2E4EC', lineHeight: 1.6 }}>{msg.text}</p>
                  {msg.action && (
                    <button onClick={() => onNavigate(msg.action!.screen)}
                      className="mt-3 px-4 py-2 rounded-xl"
                      style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)', fontSize: 13, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                      {msg.action.label} →
                    </button>
                  )}
                </div>
              ) : (
                <div className="max-w-xl rounded-2xl px-5 py-3"
                  style={{ background: '#F97316' }}>
                  <p style={{ fontSize: 14, color: '#FFFFFF', lineHeight: 1.5 }}>{msg.text}</p>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl p-4 flex items-center gap-3"
                style={{ background: '#1A1D26', border: '1px solid rgba(249,115,22,0.2)' }}>
                <RefreshCw size={16} color="#F97316" className="animate-spin" />
                <span style={{ fontSize: 13, color: '#8B8FA8' }}>Анализирую данные...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* История */}
        <div className="px-8 py-3" style={{ borderTop: '1px solid #232638' }}>
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {HISTORY_CHIPS.map((c, i) => (
              <button key={i} onClick={() => sendMessage(c.text)}
                className="flex-shrink-0 px-3 py-1.5 rounded-xl"
                style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 12, color: '#8B8FA8', cursor: 'pointer' }}>
                {c.text} · {c.date}
              </button>
            ))}
          </div>
        </div>

        {/* Поле ввода */}
        <div className="flex items-end gap-3 px-8 py-4" style={{ borderTop: '1px solid #232638' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }}}
            placeholder="Опишите ситуацию или задайте вопрос..."
            rows={2}
            className="flex-1 rounded-xl px-4 py-3 outline-none resize-none"
            style={{ background: '#1A1D26', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF', fontFamily: 'Inter, sans-serif' }}
          />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading}
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: input.trim() && !loading ? '#F97316' : '#232638', border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed' }}>
            <Send size={18} color={input.trim() && !loading ? '#FFFFFF' : '#4B4F63'} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default ManagerAI;
