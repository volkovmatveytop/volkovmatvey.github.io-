import { Home, ClipboardList, GraduationCap, User, MoreHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Screen } from '../../types';

interface BottomNavBarProps {
  activeScreen: Screen;
  onNavigate: (s: Screen) => void;
}

const BottomNavBar = ({ activeScreen, onNavigate }: BottomNavBarProps) => {
  const navItems = [
    { id: 'dashboard', label: 'Главная', icon: Home },
    { id: 'task-list', label: 'Задачи', icon: ClipboardList },
    { id: 'training', label: 'Обучение', icon: GraduationCap },
    { id: 'profile', label: 'Профиль', icon: User },
    { id: 'more', label: 'Ещё', icon: MoreHorizontal },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-3 bg-surface/80 backdrop-blur-2xl z-50 rounded-t-[2rem] border-t border-white/5 shadow-[0_-8px_32px_rgba(0,0,0,0.4)]">
      {navItems.map((item) => {
        const isActive =
          activeScreen === item.id ||
          (item.id === 'profile' && activeScreen === 'digital-id');
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as Screen)}
            className={cn(
              'flex flex-col items-center justify-center py-2 px-4 transition-all duration-300 rounded-2xl',
              isActive
                ? 'text-primary bg-primary/10 shadow-[0_0_12px_rgba(249,115,22,0.2)]'
                : 'text-on-surface-variant',
            )}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] uppercase tracking-wider font-bold mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNavBar;
