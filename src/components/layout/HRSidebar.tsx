import { type FC } from 'react';
import { LayoutDashboard, Users, BarChart2, BookOpen, FileText, Calendar, Trophy, Settings, LogOut, ClipboardList, Megaphone, ShieldCheck, TrendingUp, Users2, type LucideIcon } from 'lucide-react';
import { Screen } from '../../types';

interface HRSidebarProps {
  activeScreen: Screen;
  onNavigate: (s: Screen) => void;
}

const NAV_ITEMS: { id: string; label: string; icon: LucideIcon; disabled?: boolean }[] = [
  { id: 'hr-dashboard',              label: 'Дашборд',      icon: LayoutDashboard },
  { id: 'hr-employees',              label: 'Сотрудники',    icon: Users           },
  { id: 'hr-analytics',              label: 'Аналитика',     icon: BarChart2       },
  { id: 'hr-training',               label: 'Обучение',      icon: BookOpen        },
  { id: 'hr-documents',              label: 'Документы',     icon: FileText        },
  { id: 'hr-requests',               label: 'Заявки',        icon: Calendar        },
  { id: 'hr-broadcast',              label: 'Рассылка',      icon: Megaphone       },
  { id: 'hr-labour-report',          label: 'Трудинспекция', icon: ClipboardList   },
  { id: 'hr-gamification-settings',  label: 'Геймификация',  icon: Trophy          },
  { id: 'hr-audit',                  label: 'HR-аудит',      icon: ShieldCheck     },
  { id: 'hr-daas',                   label: 'Бенчмарки',     icon: TrendingUp      },
  { id: 'hr-club-management',        label: 'Клубы',         icon: Users2          },
  { id: 'hr-settings-company',       label: 'Настройки',     icon: Settings        },
];

const HRSidebar: FC<HRSidebarProps> = ({ activeScreen, onNavigate }) => (
  <aside
    className="fixed left-0 top-0 h-screen flex flex-col z-40"
    style={{ width: 240, background: '#1A1D26', borderRight: '1px solid #232638', fontFamily: 'Inter, sans-serif' }}
  >
    {/* Лого */}
    <div className="px-5 pt-5 pb-4" style={{ borderBottom: '1px solid #232638' }}>
      <p style={{ fontSize: 20, fontWeight: 900, color: '#F97316' }}>РАБОТАЮ</p>
      <p style={{ fontSize: 12, color: '#4B4F63', marginTop: 2 }}>Кабинет HR</p>
    </div>

    {/* Навигация */}
    <nav className="flex-1 px-3 py-3 overflow-y-auto" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {NAV_ITEMS.map(item => {
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => !item.disabled && onNavigate(item.id as Screen)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(249,115,22,0.12)' : 'transparent',
              borderLeft: isActive ? '3px solid #F97316' : '3px solid transparent',
              color: isActive ? '#F97316' : item.disabled ? '#2A2D3A' : '#8B8FA8',
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              cursor: item.disabled ? 'default' : 'pointer',
              border: 'none',
              borderLeftStyle: 'solid' as const,
              borderLeftWidth: 3,
              borderLeftColor: isActive ? '#F97316' : 'transparent',
              textAlign: 'left' as const,
              width: '100%',
            }}
          >
            <item.icon size={17} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>

    {/* Профиль + выход */}
    <div style={{ borderTop: '1px solid #232638', padding: '12px 12px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', marginBottom: 4 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
          background: 'rgba(249,115,22,0.15)', fontSize: 12, fontWeight: 700, color: '#F97316',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          ИС
        </div>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Иванова С.</p>
          <p style={{ fontSize: 11, color: '#4B4F63' }}>HR-менеджер</p>
        </div>
      </div>
      <button
        onClick={() => onNavigate('dashboard')}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 12px', borderRadius: 12, background: 'none', border: 'none',
          color: '#4B4F63', fontSize: 13, cursor: 'pointer',
        }}
      >
        <LogOut size={15} />
        <span>Выйти</span>
      </button>
    </div>
  </aside>
);

export default HRSidebar;
