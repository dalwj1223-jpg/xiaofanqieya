import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PersonalityDetail, PersonalityType } from '../types';
import { HeaderBar } from './HeaderBar';
import { VeggieSticker } from './VeggieSticker';
import { ShareModal } from './ShareModal';
import { RotateCcw, Share2 } from 'lucide-react';

interface ResultPageProps {
  personality: PersonalityDetail;
  scores: Record<PersonalityType, number>;
  onRestart: () => void;
  onShare?: () => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({
  personality,
  onRestart,
  onShare,
}) => {
  const [isShareOpen, setIsShareOpen] = useState(false);

  const handleShareClick = () => {
    if (onShare) {
      onShare();
    } else {
      setIsShareOpen(true);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[680px] bg-[#fbf8ed] flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Background Texture & Collage Patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] opacity-[0.03] pointer-events-none" />
      
      {/* Sky Blue Clouds Photo Cutout Background */}
      <div className="absolute top-24 inset-x-2 h-72 bg-sky-300 rounded-[2.5rem] rotate-[-2deg] opacity-90 overflow-hidden border-2 border-white shadow-inner pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-200" />
        <div className="absolute top-4 left-6 w-36 h-18 bg-white/80 rounded-full blur-[2px]" />
        <div className="absolute top-10 right-4 w-40 h-20 bg-white/90 rounded-full blur-[2px]" />
      </div>

      {/* Checkered & Torn Red Paper Background Accents */}
      <div className="absolute bottom-16 -left-8 w-44 h-44 bg-[repeating-linear-gradient(45deg,#eab308_0,#eab308_10px,#fef08a_10px,#fef08a_20px)] opacity-25 rotate-[-12deg] pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-red-600 rotate-[-1deg] border-t-4 border-black pointer-events-none" />

      {/* Top Header */}
      <HeaderBar
        showBack={true}
        onBack={onRestart}
        onShare={handleShareClick}
      />

      {/* Main Content Area */}
      <div className="relative flex-1 px-4 pt-1 pb-4 flex flex-col items-center justify-between z-10 overflow-y-auto">
        
        {/* Top Header Title Tape Banner */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: -10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-[340px] flex flex-col items-center my-1 text-center"
        >
          {/* Paper Tape Ribbon */}
          <div className="bg-stone-900 text-amber-200 px-4 py-1 inline-block transform -rotate-2 text-xs font-bold rounded-sm shadow-md mb-2">
            你的鉴定结果为：
          </div>

          {/* Large Result Title */}
          <div className="text-5xl font-black tracking-tight leading-none mb-1 text-stone-900 font-serif italic drop-shadow-sm">
            {personality.title}
          </div>

          {/* Subtitle Badge */}
          <div className="bg-rose-500/90 text-white px-3 py-0.5 text-xs font-bold inline-block mb-3 rounded-full border border-rose-300/40 rotate-1 shadow-xs">
            {personality.enTitle || 'SHOPPING PERSONALITY DNA'}
          </div>
        </motion.div>

        {/* Center Vegetable Sticker Illustration Stage */}
        <motion.div
          initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.1 }}
          className="relative w-full max-w-[260px] h-48 my-1 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-amber-200/60 rounded-full rotate-6 border border-amber-900/10 blur-xs"></div>
          <div className="absolute inset-0 bg-sky-200/50 rounded-full -rotate-12 translate-x-2 translate-y-2 border border-sky-900/10 blur-xs"></div>
          <div className="absolute inset-0 bg-white/95 rounded-full border border-stone-800/10 flex items-center justify-center p-2 z-10 overflow-hidden shadow-xl">
            <VeggieSticker type={personality.id} />
          </div>
        </motion.div>

        {/* Text Analysis Card (Vintage Notebook Paper Style) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="relative w-full max-w-[340px] bg-[#fffef7] p-5 rounded-2xl border border-stone-800/15 shadow-xl rotate-[-0.5deg] my-2 text-stone-900"
        >
          {/* Quote Slogan */}
          <p className="text-left font-extrabold text-sm leading-relaxed text-stone-900 border-b border-amber-900/15 pb-2.5 mb-2.5 italic">
            {personality.slogan}
          </p>

          {/* Persona, Behavior, Inner OS, Advice Breakdown */}
          <div className="space-y-2 text-xs leading-relaxed font-bold">
            <div className="flex items-start gap-1.5">
              <span className="shrink-0 font-extrabold text-stone-900 bg-amber-200/80 px-2 py-0.5 rounded-md border border-amber-400/40">
                人设：
              </span>
              <span className="font-medium text-stone-800">{personality.persona}</span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="shrink-0 font-extrabold text-stone-900 bg-sky-200/80 px-2 py-0.5 rounded-md border border-sky-400/40">
                行为：
              </span>
              <span className="font-medium text-stone-800">{personality.behavior}</span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="shrink-0 font-extrabold text-stone-900 bg-pink-200/80 px-2 py-0.5 rounded-md border border-pink-400/40">
                内心OS：
              </span>
              <span className="font-medium text-stone-800 italic">{personality.innerOS}</span>
            </div>

            <div className="flex items-start gap-1.5 pt-1.5 border-t border-amber-900/15">
              <span className="shrink-0 font-extrabold text-white bg-rose-600 px-2 py-0.5 rounded-md border border-rose-700/40">
                建议：
              </span>
              <span className="font-extrabold text-rose-800">{personality.advice}</span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons Section */}
        <div className="w-full max-w-[340px] relative mt-2 flex flex-col items-center gap-2.5 z-30">
          
          {/* Share Button ("分享给好友") */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleShareClick}
            className="w-full bg-[#ff4d2e] hover:bg-[#e03a1d] text-white py-3.5 px-6 font-extrabold text-lg rounded-full border border-amber-950/20 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>分享给好友</span>
            <Share2 size={18} strokeWidth={2.5} />
          </motion.button>

          {/* Restart Button */}
          <button
            onClick={onRestart}
            className="w-full bg-white hover:bg-stone-50 text-stone-800 py-3 font-bold text-sm rounded-full border border-stone-900/10 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={16} strokeWidth={2.2} />
            <span>再测一次</span>
          </button>

        </div>

      </div>

      {/* Share Poster Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        personality={personality}
      />
    </div>
  );
};
