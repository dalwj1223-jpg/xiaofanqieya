import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import { HeaderBar } from './HeaderBar';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface QuestionPageProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedOptionId: string | null;
  onSelectOption: (optionId: 'A' | 'B' | 'C' | 'D') => void;
  onNext: () => void;
  onPrev: () => void;
  onBackToHome: () => void;
  onShare?: () => void;
}

export const QuestionPage: React.FC<QuestionPageProps> = ({
  question,
  currentIndex,
  totalQuestions,
  selectedOptionId,
  onSelectOption,
  onNext,
  onPrev,
  onBackToHome,
  onShare,
}) => {
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isOptionSelected = selectedOptionId !== null;

  // Background sticky note styling presets to match Figure 2
  const cardStyles = [
    {
      bg: 'bg-[#ff7e50]',
      textColor: 'text-slate-900',
      rotation: 'rotate-[-6deg]',
      pinnedPos: 'top-2 right-6',
      borderStyle: 'rounded-xl border-2 border-black/10',
    },
    {
      bg: 'bg-[#bae6fd]',
      textColor: 'text-slate-900',
      rotation: 'rotate-[4deg]',
      pinnedPos: 'top-2 left-6',
      borderStyle: 'rounded-[18px] border-4 border-dashed border-white/80',
    },
    {
      bg: 'bg-[#fef08a]',
      textColor: 'text-slate-900',
      rotation: 'rotate-[-3deg]',
      pinnedPos: 'top-2 right-8',
      borderStyle: 'rounded-lg border-2 border-black/10',
    },
    {
      bg: 'bg-[#fbcfe8]',
      textColor: 'text-slate-900',
      rotation: 'rotate-[5deg]',
      pinnedPos: 'top-2 left-8',
      borderStyle: 'rounded-2xl border-2 border-black/10',
    },
  ];

  return (
    <div className="relative w-full h-full min-h-[680px] bg-[#fbf8ed] flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* SVG Turbulence Filter for White Wavy Border */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="wavy-white-outline" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Background Texture & Collage Patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] opacity-[0.03] pointer-events-none" />
      
      {/* Blue Sky with Clouds Photo Cutout Layer */}
      <div className="absolute top-28 inset-x-2 h-72 bg-sky-300 rounded-[2rem] rotate-[-2deg] opacity-90 overflow-hidden border-2 border-white shadow-inner pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-200" />
        <div className="absolute top-6 left-8 w-32 h-16 bg-white/80 rounded-full blur-[2px]" />
        <div className="absolute top-12 right-6 w-36 h-18 bg-white/90 rounded-full blur-[2px]" />
      </div>

      {/* Checkered Paper & Mesh Collage Highlights */}
      <div className="absolute bottom-20 -right-6 w-40 h-40 bg-[repeating-linear-gradient(45deg,#eab308_0,#eab308_10px,#fef08a_10px,#fef08a_20px)] opacity-30 rotate-12 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-36 bg-red-600 rotate-[-1deg] border-t-4 border-black pointer-events-none" />

      {/* Top Header */}
      <HeaderBar
        showBack={true}
        onBack={currentIndex === 0 ? onBackToHome : onPrev}
        onShare={onShare}
      />

      {/* Main Content Area */}
      <div className="relative flex-1 px-4 pt-1 pb-4 flex flex-col justify-between z-10">
        
        {/* Question Header Tape Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            className="relative w-full my-1 flex flex-col items-center"
          >
            {/* Yellow Tape Card Container */}
            <div className="relative w-full bg-[#fef08a] text-amber-950 font-bold px-5 py-3.5 rounded-2xl border border-amber-900/20 shadow-md rotate-[-0.5deg]">
              <div className="flex items-start gap-2">
                <span className="text-2xl font-serif font-black leading-none text-amber-900">
                  {question.id}、
                </span>
                <h2 className="text-base leading-snug font-bold text-stone-900 tracking-tight flex-1">
                  {question.title}
                </h2>
              </div>
              <div className="mt-2 text-xs font-bold text-amber-900 bg-amber-200/80 inline-block px-3 py-0.5 rounded-full border border-amber-400/50">
                第 {currentIndex + 1} 题 / 共 {totalQuestions} 题
              </div>
            </div>

            {/* Decorative Red Starburst Sticker (Top Right) */}
            <div className="absolute -top-3 -right-2 w-10 h-10 text-red-600 pointer-events-none rotate-[15deg]">
              <svg viewBox="0 0 100 100" fill="currentColor">
                <path d="M 50 0 L 62 30 L 95 18 L 78 48 L 100 70 L 68 74 L 68 100 L 48 78 L 22 95 L 32 65 L 0 52 L 30 38 Z" />
              </svg>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4 Sticky Note Option Cards */}
        <div className="relative flex-1 my-3 grid grid-cols-2 gap-3.5 items-center justify-center min-h-[300px]">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOptionId === opt.id;
            const style = cardStyles[idx % cardStyles.length];

            return (
              <motion.div
                key={opt.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectOption(opt.id)}
                className={`relative p-3.5 cursor-pointer min-h-[115px] flex flex-col justify-between rounded-2xl border border-stone-800/15 transition-all ${
                  style.bg
                } ${style.rotation} ${
                  isSelected
                    ? 'scale-[1.03] shadow-2xl z-20'
                    : 'shadow-md hover:shadow-lg z-10'
                }`}
              >
                {/* White Wavy Outline Effect when Selected */}
                {isSelected && (
                  <>
                    <div
                      className="absolute -inset-1.5 rounded-2xl border-4 border-white pointer-events-none z-30 shadow-[0_0_14px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.3)]"
                      style={{ filter: 'url(#wavy-white-outline)' }}
                    />
                    <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none z-30 overflow-visible">
                      <rect
                        x="2"
                        y="2"
                        width="100%"
                        height="100%"
                        rx="22"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="3.5"
                        strokeDasharray="10 5"
                        style={{ filter: 'drop-shadow(0px 0px 6px rgba(255,255,255,0.95))' }}
                      />
                    </svg>
                  </>
                )}

                {/* Red Thumbtack / Push Pin Sticker */}
                <div className={`absolute ${style.pinnedPos} w-5 h-5 drop-shadow-md z-30 pointer-events-none`}>
                  <div className="w-4 h-4 bg-red-500 rounded-full border border-red-700/50 flex items-center justify-center shadow-xs">
                    <div className="w-1.5 h-1.5 bg-amber-100 rounded-full" />
                  </div>
                  <div className="w-0.5 h-2 bg-stone-500 mx-auto -mt-0.5" />
                </div>


                {/* Option Text Content with ABCD Prefix */}
                <div className="mt-3 text-left flex-1 flex items-center justify-start gap-1.5 px-0.5">
                  <span className="font-serif font-black text-xs text-stone-900 bg-white/80 px-1.5 py-0.5 rounded-md border border-stone-800/15 shrink-0 shadow-xs">
                    {opt.id}.
                  </span>
                  <p className="font-extrabold text-xs sm:text-sm leading-snug tracking-tight text-stone-900 flex-1">
                    {opt.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Control Buttons Bar */}
        <div className="relative z-20 pt-2 pb-1 flex items-center justify-between gap-3">
          
          {/* Previous Button ("上一题") */}
          <button
            onClick={currentIndex === 0 ? onBackToHome : onPrev}
            className="flex-1 py-3 px-4 bg-white hover:bg-stone-50 active:scale-95 text-stone-800 font-bold text-sm tracking-wide rounded-full border border-stone-900/10 shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
            <span>上一题</span>
          </button>

          {/* Next / Submit Button ("下一题" / "查看结果") */}
          <button
            onClick={onNext}
            disabled={!isOptionSelected}
            className={`flex-1 py-3 px-4 font-bold text-sm tracking-wide rounded-full border transition-all flex items-center justify-center gap-1.5 ${
              isOptionSelected
                ? 'bg-[#ff4d2e] hover:bg-[#e03a1d] active:scale-95 text-white border-amber-950/20 shadow-md hover:shadow-lg cursor-pointer'
                : 'bg-stone-200/80 text-stone-400 border-stone-300 cursor-not-allowed shadow-none'
            }`}
          >
            <span>{isLastQuestion ? '查看结果' : '下一题'}</span>
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>

        </div>

      </div>
    </div>
  );
};
