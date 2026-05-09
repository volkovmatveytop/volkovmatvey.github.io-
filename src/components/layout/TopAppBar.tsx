import { ArrowLeft, Bell } from 'lucide-react';
import { Screen } from '../../types';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showProfile?: boolean;
}

const TopAppBar = ({ title, showBack, onBack, showProfile = true }: TopAppBarProps) => (
  <header className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 h-16">
    <div className="flex items-center gap-3">
      {showBack && (
        <button onClick={onBack} className="text-primary p-1 active:scale-90 transition-transform">
          <ArrowLeft size={24} />
        </button>
      )}
      <span className="text-xl font-black text-on-surface uppercase tracking-widest">
        {title || 'РАБОТАЮ'}
      </span>
    </div>
    <div className="flex items-center gap-4">
      <button className="text-primary relative active:scale-90 transition-transform">
        <Bell size={24} />
        <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-surface"></span>
      </button>
      {showProfile && (
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-surface-container-highest">
          <img
            src="https://picsum.photos/seed/worker/100/100"
            alt="Профиль"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  </header>
);

export default TopAppBar;
