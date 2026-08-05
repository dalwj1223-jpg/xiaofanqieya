import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { PERSONALITY_DETAILS } from '../data';
import { PersonalityType } from '../types';
import { VeggieSticker } from './VeggieSticker';

interface AllTypesModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentType?: PersonalityType;
}

export const AllTypesModal: React.FC<AllTypesModalProps> = ({ isOpen, onClose, currentType }) => {
  const [activeType, setActiveType] = useState<PersonalityType>(currentType || '笋失惨重');

  if (!isOpen) return null;

  const allTypes: PersonalityType[] = ['笋失惨重', '葱动消费', '精打细蒜', '菇注一掷', '姜就一下'];
  const detail = PERSONALITY_DETAILS[activeType];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/75 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-[#fbf8ed] border border-stone-800/20 rounded-3xl p-5 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden text-stone-900"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 w-8 h-8 bg-stone-900 text-white rounded-full flex items-center justify-center hover:bg-stone-800 transition-colors shadow-xs"
          >
            <X size={16} strokeWidth={2.5} />
          </button>

          {/* Title */}
          <div className="text-center mb-3">
            <h3 className="text-base font-black text-stone-900 tracking-tight font-serif">全部 5 种购物人格解读</h3>
            <p className="text-xs text-stone-600 font-medium">点击不同人格图鉴，查看专属分析</p>
          </div>

          {/* Tab Selection Row */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-amber-900/15">
            {allTypes.map((type) => {
              const isActive = activeType === type;
              return (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer rounded-full border ${
                    isActive
                      ? 'bg-[#ff4d2e] text-white border-amber-950/20 shadow-md'
                      : 'bg-white text-stone-800 border-stone-900/10 hover:bg-amber-100/60 shadow-xs'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

          {/* Personality Card Content */}
          <div className="flex-1 overflow-y-auto pt-3 pb-2 px-1 space-y-3">
            {/* Sticker Header */}
            <div className="flex items-center gap-3 bg-amber-100 p-3 rounded-2xl border border-amber-900/15 shadow-sm">
              <div className="w-20 h-20 shrink-0 bg-white rounded-xl border border-amber-900/10 p-1 shadow-xs">
                <VeggieSticker type={detail.id} />
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-bold tracking-widest text-white bg-stone-900 px-2 py-0.5 rounded-full">
                  {detail.englishName}
                </span>
                <h4 className="text-lg font-black text-stone-900 mt-1 font-serif italic">{detail.title}</h4>
                <p className="text-xs font-bold text-stone-700 italic leading-snug mt-1">
                  {detail.slogan}
                </p>
              </div>
            </div>

            {/* Detailed Breakdown */}
            <div className="bg-[#fffef7] p-4 rounded-2xl border border-stone-800/15 shadow-md space-y-2.5 text-xs text-stone-900 font-bold">
              <div className="flex items-start gap-1.5">
                <span className="shrink-0 font-extrabold text-stone-900 bg-amber-200/80 px-2 py-0.5 rounded-md border border-amber-400/40">
                  人设
                </span>
                <span className="font-medium text-stone-800">{detail.persona}</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="shrink-0 font-extrabold text-stone-900 bg-sky-200/80 px-2 py-0.5 rounded-md border border-sky-400/40">
                  行为
                </span>
                <span className="font-medium text-stone-800">{detail.behavior}</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="shrink-0 font-extrabold text-stone-900 bg-pink-200/80 px-2 py-0.5 rounded-md border border-pink-400/40">
                  内心OS
                </span>
                <span className="font-medium text-stone-800 italic">{detail.innerOS}</span>
              </div>
              <div className="flex items-start gap-1.5 pt-1.5 border-t border-amber-900/15">
                <span className="shrink-0 font-extrabold text-white bg-rose-600 px-2 py-0.5 rounded-md border border-rose-700/40">
                  建议
                </span>
                <span className="font-extrabold text-rose-800">{detail.advice}</span>
              </div>
            </div>
          </div>

          {/* Bottom Button */}
          <div className="pt-2 border-t border-amber-900/15">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-[#ff4d2e] hover:bg-[#e03a1d] text-white font-extrabold text-xs rounded-full border border-amber-950/20 shadow-md cursor-pointer transition-all"
            >
              完成查看
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
