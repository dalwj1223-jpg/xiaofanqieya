import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Share2, Sparkles } from 'lucide-react';
import { PersonalityDetail } from '../types';
import { VeggieSticker } from './VeggieSticker';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  personality?: PersonalityDetail;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, personality }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyShare = () => {
    let textToCopy = '';
    if (personality) {
      textToCopy = `【购物人格DNA测试】我的鉴定结果是：【${personality.title}】！${personality.slogan} 测测你的购物人格DNA吧！👉 ${window.location.href}`;
    } else {
      textToCopy = `【购物人格DNA测试】你是精打细蒜、葱动消费，还是笋失惨重？快来测测你的购物人格DNA吧！👉 ${window.location.href}`;
    }
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-sm bg-[#fbf8ed] border border-stone-800/20 rounded-3xl p-5 shadow-2xl flex flex-col items-center max-h-[90vh] overflow-y-auto text-stone-900"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-stone-900 text-white rounded-full flex items-center justify-center hover:bg-stone-800 transition-colors shadow-xs cursor-pointer"
          >
            <X size={16} strokeWidth={2.5} />
          </button>

          {/* Modal Header Tag */}
          <div className="bg-amber-200 text-stone-900 font-extrabold text-xs px-4 py-1 rounded-full border border-amber-400/50 rotate-[-1deg] shadow-xs mb-3 flex items-center gap-1.5">
            <Sparkles size={13} className="text-amber-800" />
            <span>{personality ? '分享鉴定结果' : '分享测试 APP'}</span>
          </div>

          {/* Share Poster Preview Card */}
          {personality ? (
            <div className="w-full bg-[#fffef7] border border-stone-800/15 rounded-2xl p-4 shadow-md flex flex-col items-center">
              <p className="text-xs font-bold text-stone-600 tracking-wider">Shopping Personality DNA</p>
              <h3 className="text-3xl font-black text-stone-900 mt-1 font-serif italic drop-shadow-xs">
                {personality.title}
              </h3>
              
              {/* Sticker Preview */}
              <div className="w-36 h-36 my-2">
                <VeggieSticker type={personality.id} />
              </div>

              <p className="text-xs font-bold text-amber-950 text-center italic bg-amber-100 px-3 py-1 rounded-full border border-amber-300/50 my-1">
                {personality.slogan}
              </p>
              
              <p className="text-[11px] text-stone-700 text-center mt-2 font-medium">
                人设：{personality.persona}
              </p>
            </div>
          ) : (
            <div className="w-full bg-[#fffef7] border border-stone-800/15 rounded-2xl p-5 shadow-md flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-2 border border-rose-200">
                <Share2 size={28} strokeWidth={2.2} />
              </div>
              <h3 className="text-xl font-black text-stone-900 font-serif italic">
                购物人格 DNA 测试
              </h3>
              <p className="text-xs text-stone-600 font-medium mt-2 leading-relaxed">
                测测你的购物性格！你是精打细蒜、葱动消费，还是笋失惨重？快邀请好友一起参与吧！
              </p>
              <div className="mt-3 px-3 py-1.5 bg-amber-100/80 rounded-lg text-[11px] font-bold text-amber-950 border border-amber-300/40">
                包含 5 大灵魂蔬菜性格分类
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="w-full flex flex-col gap-2 mt-4">
            <button
              onClick={handleCopyShare}
              className="w-full py-3 bg-[#ff4d2e] hover:bg-[#e03a1d] text-white font-extrabold text-sm rounded-full border border-amber-950/20 shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={18} className="text-white" strokeWidth={2.5} />
                  <span>已复制分享文案与链接！</span>
                </>
              ) : (
                <>
                  <Copy size={18} strokeWidth={2.2} />
                  <span>{personality ? '复制结果分享文案' : '复制 APP 测试链接与口令'}</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="w-full py-2 bg-white hover:bg-stone-50 text-stone-800 font-bold text-xs rounded-full border border-stone-900/10 shadow-xs transition-all cursor-pointer"
            >
              关闭
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

