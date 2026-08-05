import React from 'react';
import { ChevronLeft, Share2 } from 'lucide-react';

interface HeaderBarProps {
  onBack?: () => void;
  onShare?: () => void;
  showBack?: boolean;
  showShare?: boolean;
  time?: string;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onBack,
  onShare,
  showBack = false,
  showShare = true,
  time = '9:41',
}) => {
  return (
    <div className="w-full select-none z-30 bg-[#f7f3e6] border-b border-amber-900/10 px-5 pt-3 pb-2 flex flex-col justify-between shrink-0 shadow-xs">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between text-xs font-bold text-stone-700 tracking-tight mb-1">
        <span>{time}</span>
        <div className="flex items-center gap-1.5">
          {/* Signal bars */}
          <div className="flex items-end gap-0.5 h-3">
            <span className="w-1 h-1.5 bg-stone-700 rounded-xs"></span>
            <span className="w-1 h-2 bg-stone-700 rounded-xs"></span>
            <span className="w-1 h-2.5 bg-stone-700 rounded-xs"></span>
            <span className="w-1 h-3 bg-stone-700 rounded-xs"></span>
          </div>
          {/* Wifi */}
          <svg className="w-3.5 h-3.5 fill-current text-stone-700" viewBox="0 0 24 24">
            <path d="M12 3c-4.97 0-9.4 1.93-12.68 5.08l2.12 2.12c2.72-2.61 6.38-4.2 10.56-4.2s7.84 1.59 10.56 4.2l2.12-2.12c-3.28-3.15-7.71-5.08-12.68-5.08zm0 6c-3.31 0-6.27 1.29-8.45 3.39l2.12 2.12c1.63-1.57 3.82-2.51 6.33-2.51s4.7 0.94 6.33 2.51l2.12-2.12c-2.18-2.1-5.14-3.39-8.45-3.39zm0 6c-1.66 0-3.14 0.65-4.24 1.71l4.24 4.24 4.24-4.24c-1.1-1.06-2.58-1.71-4.24-1.71z" />
          </svg>
          {/* Battery */}
          <div className="w-5 h-2.5 border border-stone-700 rounded-xs p-0.5 flex items-center">
            <div className="w-full h-full bg-stone-700 rounded-xs"></div>
          </div>
        </div>
      </div>

      {/* Nav Controls Bar */}
      <div className="flex items-center justify-between h-9">
        {showBack ? (
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-white border border-stone-900/10 shadow-xs flex items-center justify-center font-bold text-stone-800 text-sm active:scale-95 cursor-pointer hover:bg-amber-50 transition-all"
            aria-label="返回上一页"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
        ) : (
          <div className="w-8"></div>
        )}

        <div className="px-3 py-0.5 bg-[#fef08a] border border-amber-400/50 rounded-full rotate-[-1deg] shadow-xs">
          <h1 className="font-serif font-black text-xs tracking-wider uppercase text-amber-950 italic">
            Shopping DNA
          </h1>
        </div>

        <div className="flex items-center gap-1.5">
          {showShare ? (
            <button
              onClick={onShare}
              className="w-8 h-8 rounded-full bg-white border border-stone-900/10 shadow-xs flex items-center justify-center text-stone-800 active:scale-95 cursor-pointer hover:bg-amber-50 transition-all"
              aria-label="分享测试"
            >
              <Share2 size={15} strokeWidth={2.2} />
            </button>
          ) : (
            <div className="w-8"></div>
          )}
        </div>
      </div>
    </div>
  );
};
