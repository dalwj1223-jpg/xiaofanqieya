import React from 'react';
import { motion } from 'motion/react';
import { HeaderBar } from './HeaderBar';

interface HomePageProps {
  onStart: () => void;
  onShare?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStart, onShare }) => {
  return (
    <div className="relative w-full h-full min-h-[680px] bg-[#fbf8ed] flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Background Texture & Halftone Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
      
      {/* Top Header */}
      <HeaderBar showBack={false} onShare={onShare} />

      {/* Main Content Collage Stage */}
      <div className="relative flex-1 px-4 flex flex-col items-center justify-between pb-6 pt-2 z-10">
        
        {/* Top Tag & Quote Section */}
        <div className="w-full pl-2 self-start flex flex-col items-start gap-1">
          <div className="flex items-center gap-1.5 bg-red-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-sm shadow-xs">
            <span className="tracking-wider">小红书</span>
          </div>
          <p className="text-red-600 font-extrabold text-sm tracking-tight leading-tight max-w-[200px] text-left">
            花出去的每一分钱，<br />
            都在投票<br />
            过你想过的生活
          </p>
          <div className="flex items-center gap-1 text-red-600 font-black text-xs mt-0.5">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            <span className="tracking-widest">&gt; RED BOOK</span>
          </div>
        </div>

        {/* Cyan Lightning Scribble Header Decorative */}
        <div className="absolute top-8 right-6 w-20 h-20 text-cyan-400 opacity-90 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 60 5 L 20 50 L 55 50 L 30 95 L 85 45 L 50 45 Z" />
          </svg>
        </div>

        {/* Center Main Poster Graphic Collage */}
        <div className="relative w-full max-w-[340px] my-auto flex flex-col items-center justify-center">
          
          {/* Blue Sky Cutout Shape Background */}
          <div className="absolute w-[240px] h-[220px] bg-sky-400 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] rotate-[-8deg] overflow-hidden shadow-inner border-2 border-white">
            <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-200 opacity-90" />
            {/* Fluffy white clouds */}
            <div className="absolute top-4 left-6 w-24 h-12 bg-white/80 rounded-full blur-[2px]" />
            <div className="absolute top-10 right-4 w-28 h-14 bg-white/90 rounded-full blur-[2px]" />
            <div className="absolute bottom-2 left-12 w-32 h-16 bg-white/70 rounded-full blur-[1px]" />
          </div>

          {/* Halftone Pop Art Face Cutout (Left) */}
          <div className="absolute -left-2 top-10 w-28 h-32 opacity-85 mix-blend-multiply pointer-events-none rotate-[-12deg]">
            <svg viewBox="0 0 100 120" className="w-full h-full">
              <defs>
                <pattern id="halftone" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                  <circle cx="4" cy="4" r="2.5" fill="#a855f7" />
                </pattern>
              </defs>
              <path d="M 10 100 Q 30 10 70 30 Q 90 70 60 110 Z" fill="url(#halftone)" />
              {/* Angry Sticker Eyes */}
              <text x="35" y="55" fontSize="16" fill="#ef4444">💢</text>
              <text x="50" y="55" fontSize="16" fill="#ef4444">😡</text>
            </svg>
          </div>

          {/* Main Title "测一测" */}
          <motion.div 
            initial={{ scale: 0.9, rotate: -4 }}
            animate={{ scale: [0.95, 1.02, 0.98], rotate: [-4, -2, -4] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="relative z-20 mt-2"
          >
            <h1 className="text-7xl font-extrabold tracking-tight text-red-600 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.9)] stroke-white stroke-2 select-none font-serif">
              测一测
            </h1>
            {/* Wavy arrow from left pointing to title */}
            <div className="absolute -left-12 top-6 w-12 h-12 text-pink-600 rotate-[-20deg]">
              <svg viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="4">
                <path d="M 5 10 Q 25 30 45 20 M 35 12 L 45 20 L 38 32" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </motion.div>

          {/* Subtitle "你的 购物人格 DNA" */}
          <div className="relative z-20 mt-1 flex flex-col items-center">
            <div className="bg-slate-900 text-white font-black text-2xl tracking-wider px-3 py-1 rounded-md shadow-md border-2 border-white rotate-[-2deg]">
              你的
            </div>
            <div className="bg-slate-900 text-white font-black text-3xl tracking-wider px-4 py-1.5 rounded-lg shadow-lg border-2 border-white mt-1 rotate-[1deg]">
              购物人格
            </div>
            <div className="text-red-600 font-black text-5xl tracking-widest mt-1 drop-shadow-[3px_3px_0px_#000] rotate-[-3deg] italic font-mono">
              DNA
            </div>
          </div>

          {/* Vegetable Cluster Collage (Right / Bottom) */}
          <div className="absolute -right-4 bottom-[-10px] w-36 h-36 z-20 pointer-events-none">
            {/* Vegetables Graphic (Green onions, garlic, mushroom, ginger, apple) */}
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
              {/* Apple */}
              <circle cx="160" cy="140" r="28" fill="#dc2626" stroke="#000" strokeWidth="3" />
              <path d="M 160 112 Q 162 100 168 95" stroke="#15803d" strokeWidth="3" fill="none" />
              {/* Garlic */}
              <path d="M 110 130 Q 125 100 140 130 Q 130 160 110 130 Z" fill="#fef08a" stroke="#000" strokeWidth="3" />
              {/* Mushroom */}
              <path d="M 60 130 Q 80 100 100 130 Z" fill="#78350f" stroke="#000" strokeWidth="3" />
              <path d="M 75 130 L 75 160 L 85 160 L 85 130 Z" fill="#fef08a" stroke="#000" strokeWidth="2" />
              {/* Scallion */}
              <path d="M 130 90 L 150 20 M 135 90 L 165 25 M 140 90 L 180 35" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

        </div>

        {/* Bottom CTA Button Section */}
        <div className="w-full max-w-[320px] relative mt-4 flex flex-col items-center z-30">
          
          {/* Main Action Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="group relative w-full flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
          >
            {/* Big Tomato Graphic Cutout on left of button */}
            <div className="absolute -left-4 -top-6 w-20 h-20 z-20 drop-shadow-lg">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Red Tomato Body */}
                <path d="M 20 50 Q 15 20 50 15 Q 85 20 80 50 Q 80 85 50 85 Q 15 85 20 50 Z" fill="#ef4444" stroke="#000" strokeWidth="4" />
                {/* Green Stem */}
                <path d="M 40 20 L 50 5 L 60 20 M 35 18 L 50 15 L 65 18 M 50 15 L 50 25" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
                {/* Yellow Arrow inside Tomato */}
                <path d="M 35 60 L 60 60 L 60 35 L 75 50 M 60 60 L 75 45" stroke="#facc15" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>

            {/* Main Action Button in Vintage Collage Pill Style */}
            <div className="w-full pl-10 pr-6 py-4 bg-[#ff4d2e] hover:bg-[#e03a1d] active:scale-95 text-white font-black text-2xl tracking-wider rounded-full border-2 border-amber-950/20 shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2">
              <span>点击测试</span>
              <span className="font-serif italic text-3xl transform group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </motion.button>

        </div>

      </div>
    </div>
  );
};
