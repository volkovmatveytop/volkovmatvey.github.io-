import React from 'react';
import { Maximize, Zap, MapPin } from 'lucide-react';

const ShiftStart = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen flex flex-col px-6 pt-24 pb-32">
    <div className="w-full mb-6 flex justify-between items-center px-4 py-3 bg-surface-container rounded-2xl">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
        <span className="text-[10px] uppercase tracking-[0.1em] font-bold text-blue-400">Система готова</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
        <span className="text-[10px] uppercase tracking-[0.1em] font-bold text-blue-400">GPS активен</span>
      </div>
    </div>

    <div className="relative w-full aspect-square max-w-[320px] mx-auto bg-black rounded-3xl overflow-hidden flex items-center justify-center shadow-inner group">
      <div className="absolute inset-0 opacity-40 grayscale">
        <img src="https://picsum.photos/seed/factory/600/600" alt="Camera" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>

      {/* Viewfinder Corners */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
      <div className="absolute top-8 right-8 w-10 h-10 border-t-4 border-r-4 border-primary rounded-tr-xl"></div>
      <div className="absolute bottom-8 left-8 w-10 h-10 border-b-4 border-l-4 border-primary rounded-bl-xl"></div>
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b-4 border-r-4 border-primary rounded-br-xl"></div>

      <div className="absolute w-4/5 h-[2px] bg-primary/50 shadow-[0_0_15px_rgba(249,115,22,0.8)] top-1/2 -translate-y-1/2 animate-pulse"></div>

      <div className="relative z-10 flex flex-col items-center gap-4">
        <Maximize className="text-on-surface/30" size={48} />
        <p className="text-[10px] uppercase tracking-widest text-on-surface/50 font-bold">Наведите на QR-код турникета</p>
      </div>
    </div>

    <div className="w-full mt-10 space-y-4">
      <button
        onClick={onNext}
        className="w-full py-5 bg-primary text-surface rounded-2xl font-black text-lg uppercase tracking-wider shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
      >
        <Zap size={20} />
        Начать смену вручную
      </button>
      <div className="flex items-center gap-3 justify-center text-on-surface-variant/30">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <span className="text-[10px] uppercase tracking-widest font-bold">или используйте NFC</span>
        <div className="h-[1px] flex-grow bg-white/5"></div>
      </div>
    </div>

    <div className="w-full mt-8 p-6 bg-surface-container-high rounded-3xl flex items-center gap-4">
      <div className="p-3 bg-surface-container rounded-full">
        <MapPin className="text-primary" size={20} />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-widest text-on-surface-variant/50 font-bold">Текущий объект</span>
        <span className="text-on-surface font-semibold">Цех №4 · Северная проходная</span>
      </div>
    </div>
  </div>
);

export default ShiftStart;
