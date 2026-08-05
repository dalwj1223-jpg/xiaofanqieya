import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { HeaderBar } from './HeaderBar';
import { VeggieSticker } from './VeggieSticker';
import { PersonalityType } from '../types';
import { Dna, Sparkles } from 'lucide-react';

interface LoadingPageProps {
  onComplete: () => void;
  onShare?: () => void;
}

const VEGGIES: PersonalityType[] = ['笋失惨重', '葱动消费', '精打细蒜', '菇注一掷', '姜就一下'];

export const LoadingPage: React.FC<LoadingPageProps> = ({ onComplete, onShare }) => {
  const [progress, setProgress] = useState(0);
  const [veggieIndex, setVeggieIndex] = useState(0);

  useEffect(() => {
    // Progress counter timer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + 2;
        return next > 100 ? 100 : next;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Cycle veggie sticker every 450ms
    const veggieInterval = setInterval(() => {
      setVeggieIndex((prev) => (prev + 1) % VEGGIES.length);
    }, 450);

    return () => clearInterval(veggieInterval);
  }, []);

  useEffect(() => {
    // When progress hits 100%, delay slightly then trigger onComplete
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <div className="relative w-full h-full min-h-[680px] bg-[#fbf8ed] flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] opacity-[0.03] pointer-events-none" />

      {/* Header */}
      <HeaderBar
        showBack={false}
        onShare={onShare}
      />

      {/* Main Content Center */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-4 text-center z-10">
        {/* Animated Sticker Stage */}
        <div className="relative w-48 h-48 sm:w-52 sm:h-52 my-2 flex items-center justify-center">
          {/* Pulsing Outer Glow */}
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-amber-200/50 rounded-full blur-2xl"
          />

          {/* Rotating Veggie Sticker */}
          <motion.div
            key={veggieIndex}
            initial={{ scale: 0.8, opacity: 0.5, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-44 h-44 sm:w-48 sm:h-48 drop-shadow-xl"
          >
            <VeggieSticker type={VEGGIES[veggieIndex]} />
          </motion.div>

          {/* DNA Floating Badge */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-1 -right-1 bg-stone-900 text-amber-300 px-3 py-1 rounded-full border border-amber-400/40 text-xs font-black shadow-md flex items-center gap-1.5 rotate-6"
          >
            <Dna size={14} className="animate-spin text-amber-300" style={{ animationDuration: '3s' }} />
            <span>DNA 比对中</span>
          </motion.div>
        </div>

        {/* Title */}
        <div className="mt-4 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-950 rounded-full border border-amber-300/60 text-xs font-bold shadow-xs">
            <Sparkles size={13} className="text-amber-800" />
            <span>性格演算中</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 font-serif italic tracking-tight drop-shadow-xs">
            正在解析你的购物人格DNA...
          </h2>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="w-full max-w-xs mt-6 space-y-2">
          <div className="relative w-full h-4 bg-stone-200/80 rounded-full border border-stone-800/15 p-0.5 overflow-hidden shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-[#ff4d2e] rounded-full shadow-xs"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <div className="flex items-center justify-between px-1 text-xs font-black text-stone-700 font-mono">
            <span>PARSING DNA</span>
            <span className="text-sm text-[#ff4d2e]">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Footer hint */}
      <div className="pb-8 text-center text-[11px] font-bold text-stone-500 tracking-wider">
        QNGZi SHOPPING DNA LAB
      </div>
    </div>
  );
};
