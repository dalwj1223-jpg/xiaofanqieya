import React from 'react';
import { PersonalityType } from '../types';

interface VeggieStickerProps {
  type: PersonalityType;
  className?: string;
}

export const VeggieSticker: React.FC<VeggieStickerProps> = ({ type, className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {type === '笋失惨重' && (
        <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-xl overflow-visible">
          <defs>
            <filter id="pastel-texture" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <linearGradient id="bamboo-grad" x1="0%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor="#eab308" />
              <stop offset="50%" stopColor="#84cc16" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>

          {/* Outer Sticker Background Layers */}
          <path
            d="M 120 20 Q 210 10 270 90 Q 300 180 250 270 Q 180 310 90 280 Q 20 230 40 140 Q 60 40 120 20 Z"
            fill="#a855f7"
            filter="url(#pastel-texture)"
          />
          <path
            d="M 122 25 Q 208 15 265 92 Q 295 178 245 265 Q 178 305 92 275 Q 25 225 45 138 Q 62 45 122 25 Z"
            fill="#22c55e"
            stroke="#ffffff"
            strokeWidth="8"
            filter="url(#pastel-texture)"
          />

          {/* Bamboo Shoot Body */}
          <g filter="url(#pastel-texture)">
            {/* Base stalk */}
            <path d="M 110 260 L 210 260 L 225 210 L 95 210 Z" fill="#fef08a" stroke="#854d0e" strokeWidth="4" />
            {/* Outer Sheaths */}
            <path d="M 95 210 Q 70 140 130 60 Q 180 120 225 210 Z" fill="url(#bamboo-grad)" stroke="#166534" strokeWidth="5" />
            <path d="M 120 210 Q 100 130 160 50 Q 190 110 205 210 Z" fill="#84cc16" stroke="#15803d" strokeWidth="4" />
            {/* Leaf Tip Spikes */}
            <path d="M 140 80 L 130 25 L 155 60 Z" fill="#15803d" />
            <path d="M 155 60 L 165 20 L 175 65 Z" fill="#166534" />
            <path d="M 170 70 L 195 35 L 185 80 Z" fill="#15803d" />
            {/* Texture details */}
            <path d="M 105 200 C 130 190, 170 190, 210 200" fill="none" stroke="#713f12" strokeWidth="3" strokeDasharray="4 3" />
            <path d="M 115 160 C 135 152, 165 152, 195 160" fill="none" stroke="#713f12" strokeWidth="3" strokeDasharray="4 3" />
            <path d="M 125 120 C 140 115, 160 115, 180 120" fill="none" stroke="#713f12" strokeWidth="3" strokeDasharray="4 3" />
          </g>

          {/* Badges & Stickers */}
          {/* QNGZi logo sticker */}
          <g transform="translate(185, 100) rotate(-10)" filter="url(#pastel-texture)">
            <rect x="-5" y="-5" width="85" height="36" rx="18" fill="#bef264" stroke="#4d7c0f" strokeWidth="3" />
            <text x="37" y="20" textAnchor="middle" fill="#365314" fontSize="16" fontWeight="900" fontFamily="sans-serif">QNGZi</text>
          </g>

          {/* Circle Badge FRUIT SLICES */}
          <g transform="translate(75, 155) rotate(-15)">
            <circle cx="28" cy="28" r="28" fill="#fed7aa" stroke="#c2410c" strokeWidth="3" strokeDasharray="6 3" />
            <text x="28" y="24" textAnchor="middle" fill="#9a3412" fontSize="9" fontWeight="900">FRUIT</text>
            <text x="28" y="36" textAnchor="middle" fill="#9a3412" fontSize="9" fontWeight="900">SLICES</text>
          </g>

          {/* Oil Pastel pill */}
          <g transform="translate(70, 220) rotate(-8)">
            <rect x="0" y="0" width="85" height="26" rx="13" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
            <text x="42" y="17" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">Oil Pastel</text>
          </g>

          {/* Veg Name Label */}
          <g transform="translate(155, 230) rotate(6)">
            <rect x="0" y="0" width="100" height="30" rx="8" fill="#15803d" stroke="#fef08a" strokeWidth="2.5" />
            <text x="50" y="20" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">笋 Bamboo ...</text>
          </g>
        </svg>
      )}

      {type === '葱动消费' && (
        <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-xl overflow-visible">
          <defs>
            <filter id="pastel-texture-2" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <linearGradient id="scallion-stem" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="35%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>

          {/* Sticker Background Layer */}
          <path
            d="M 120 15 Q 220 10 260 80 Q 290 170 240 260 Q 180 305 100 285 Q 25 240 40 140 Q 55 40 120 15 Z"
            fill="#f43f5e"
            filter="url(#pastel-texture-2)"
          />
          <path
            d="M 122 20 Q 218 15 255 82 Q 285 168 236 255 Q 178 300 102 280 Q 30 236 45 138 Q 58 43 122 20 Z"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="8"
            filter="url(#pastel-texture-2)"
          />

          {/* Scallion Illustration */}
          <g filter="url(#pastel-texture-2)">
            {/* White/Yellow Roots */}
            <path d="M 105 260 Q 110 285 100 295 M 120 260 Q 125 288 120 298 M 135 260 Q 140 285 145 295 M 150 260 Q 155 288 160 296" stroke="#ca8a04" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            
            {/* Main Bulb Base */}
            <path d="M 95 260 Q 90 200 110 140 L 165 140 Q 180 200 170 260 Z" fill="#fef08a" stroke="#854d0e" strokeWidth="4" />
            
            {/* Stems Fan Out */}
            <path d="M 110 140 Q 80 80 50 25 L 80 20 Q 115 70 130 140 Z" fill="#22c55e" stroke="#14532d" strokeWidth="3" />
            <path d="M 125 140 Q 120 70 115 15 L 140 10 Q 145 70 145 140 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
            <path d="M 140 140 Q 160 70 185 15 L 210 20 Q 180 75 155 140 Z" fill="#15803d" stroke="#14532d" strokeWidth="3" />
            <path d="M 155 140 Q 195 85 245 40 L 260 55 Q 200 100 165 140 Z" fill="#4ade80" stroke="#14532d" strokeWidth="3" />

            {/* Gradient Overlay for Bulb */}
            <path d="M 100 240 Q 130 220 165 240 L 168 260 L 97 260 Z" fill="#fef9c3" opacity="0.8" />
          </g>

          {/* Badges & Stickers */}
          {/* QNGZi Logo */}
          <g transform="translate(180, 95) rotate(-12)" filter="url(#pastel-texture-2)">
            <rect x="-5" y="-5" width="85" height="36" rx="18" fill="#bef264" stroke="#4d7c0f" strokeWidth="3" />
            <text x="37" y="20" textAnchor="middle" fill="#365314" fontSize="16" fontWeight="900">QNGZi</text>
          </g>

          {/* Circle Badge SLICE FRUIT */}
          <g transform="translate(70, 140) rotate(15)">
            <circle cx="28" cy="28" r="28" fill="#fbcfe8" stroke="#be185d" strokeWidth="3" strokeDasharray="5 3" />
            <text x="28" y="23" textAnchor="middle" fill="#9d174d" fontSize="8" fontWeight="900">SLICE</text>
            <text x="28" y="35" textAnchor="middle" fill="#9d174d" fontSize="8" fontWeight="900">FRUIT</text>
          </g>

          {/* Oil Pastel Pill */}
          <g transform="translate(180, 175) rotate(-10)">
            <rect x="0" y="0" width="85" height="26" rx="13" fill="#c084fc" stroke="#6b21a8" strokeWidth="3" />
            <text x="42" y="17" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">Oil Pastel</text>
          </g>

          {/* Veg Tag */}
          <g transform="translate(140, 235) rotate(-5)">
            <rect x="0" y="0" width="120" height="32" rx="16" fill="#15803d" stroke="#86efac" strokeWidth="2.5" />
            <text x="60" y="21" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">葱 Scallion (小葱)</text>
          </g>
        </svg>
      )}

      {type === '精打细蒜' && (
        <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-xl overflow-visible">
          <defs>
            <filter id="pastel-texture-3" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>

          {/* Outer Sticker Background */}
          <path
            d="M 120 20 Q 220 10 270 80 Q 305 170 250 265 Q 170 310 90 280 Q 20 230 40 130 Q 60 40 120 20 Z"
            fill="#a855f7"
            filter="url(#pastel-texture-3)"
          />
          <path
            d="M 122 25 Q 218 15 265 82 Q 300 168 245 260 Q 168 305 92 275 Q 25 226 44 128 Q 62 44 122 25 Z"
            fill="#4ade80"
            stroke="#ffffff"
            strokeWidth="8"
            filter="url(#pastel-texture-3)"
          />

          {/* Garlic Bulb Illustration */}
          <g filter="url(#pastel-texture-3)">
            {/* Garlic Top Stem */}
            <path d="M 150 40 L 170 40 L 165 90 L 152 90 Z" fill="#a7f3d0" stroke="#047857" strokeWidth="3" />
            
            {/* Main Bulb Lobes */}
            {/* Center Lobe */}
            <path d="M 125 100 C 120 190, 130 240, 160 250 C 190 240, 200 190, 195 100 Z" fill="#fefce8" stroke="#a21caf" strokeWidth="3" />
            {/* Left Lobe */}
            <path d="M 85 140 C 70 200, 100 250, 145 255 C 130 220, 125 170, 135 110 Z" fill="#faf5ff" stroke="#a21caf" strokeWidth="3" />
            {/* Right Lobe */}
            <path d="M 235 140 C 250 200, 220 250, 175 255 C 190 220, 195 170, 185 110 Z" fill="#faf5ff" stroke="#a21caf" strokeWidth="3" />

            {/* Root Base */}
            <path d="M 130 252 Q 160 265 190 252 L 180 270 Q 160 275 140 270 Z" fill="#d97706" stroke="#78350f" strokeWidth="3" />
            <path d="M 140 270 L 135 285 M 155 272 L 155 290 M 170 270 L 175 286" stroke="#92400e" strokeWidth="3" fill="none" />

            {/* Clove Texture Lines */}
            <path d="M 140 100 Q 145 170 148 240" fill="none" stroke="#e879f9" strokeWidth="2.5" strokeDasharray="3 3" />
            <path d="M 180 100 Q 175 170 172 240" fill="none" stroke="#e879f9" strokeWidth="2.5" strokeDasharray="3 3" />
          </g>

          {/* Badges & Stickers */}
          {/* QNGZi Logo */}
          <g transform="translate(175, 95) rotate(-8)" filter="url(#pastel-texture-3)">
            <rect x="-5" y="-5" width="85" height="36" rx="18" fill="#bef264" stroke="#4d7c0f" strokeWidth="3" />
            <text x="37" y="20" textAnchor="middle" fill="#365314" fontSize="16" fontWeight="900">QNGZi</text>
          </g>

          {/* Circle Badge SLICE SPRUTY */}
          <g transform="translate(65, 145) rotate(-12)">
            <circle cx="28" cy="28" r="28" fill="#f5d0fe" stroke="#c084fc" strokeWidth="3" strokeDasharray="5 3" />
            <text x="28" y="23" textAnchor="middle" fill="#7e22ce" fontSize="8" fontWeight="900">SLICE</text>
            <text x="28" y="35" textAnchor="middle" fill="#7e22ce" fontSize="8" fontWeight="900">SPRUTY</text>
          </g>

          {/* Oil Pastel Pill */}
          <g transform="translate(195, 175) rotate(12)">
            <rect x="0" y="0" width="85" height="26" rx="13" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="3" />
            <text x="42" y="17" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">Oil Pastel</text>
          </g>

          {/* Garlic Tag */}
          <g transform="translate(90, 230) rotate(-8)">
            <rect x="0" y="0" width="115" height="32" rx="8" fill="#15803d" stroke="#86efac" strokeWidth="2.5" />
            <text x="57" y="20" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">GARLIC 100% FRESH</text>
          </g>
        </svg>
      )}

      {type === '菇注一掷' && (
        <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-xl overflow-visible">
          <defs>
            <filter id="pastel-texture-4" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <radialGradient id="shroom-cap" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#a16207" />
              <stop offset="70%" stopColor="#713f12" />
              <stop offset="100%" stopColor="#451a03" />
            </radialGradient>
          </defs>

          {/* Outer Sticker Background */}
          <path
            d="M 120 20 Q 220 10 270 80 Q 305 170 250 265 Q 170 310 90 280 Q 20 230 40 130 Q 60 40 120 20 Z"
            fill="#38bdf8"
            filter="url(#pastel-texture-4)"
          />
          <path
            d="M 122 25 Q 218 15 265 82 Q 300 168 245 260 Q 168 305 92 275 Q 25 226 44 128 Q 62 44 122 25 Z"
            fill="#ec4899"
            stroke="#ffffff"
            strokeWidth="8"
            filter="url(#pastel-texture-4)"
          />

          {/* Mushroom Illustration */}
          <g filter="url(#pastel-texture-4)">
            {/* Thick Mushroom Stem */}
            <path d="M 125 150 Q 110 230 130 260 Q 160 275 185 260 Q 200 220 185 150 Z" fill="#fef08a" stroke="#a16207" strokeWidth="4" />
            {/* Stem Texture Lines */}
            <path d="M 145 160 Q 140 210 150 250" stroke="#ca8a04" strokeWidth="2.5" fill="none" />
            <path d="M 165 160 Q 168 210 168 250" stroke="#ca8a04" strokeWidth="2.5" fill="none" />

            {/* Rich Brown Cap */}
            <path
              d="M 60 140 Q 60 40 160 40 Q 260 40 260 140 Q 220 160 160 160 Q 100 160 60 140 Z"
              fill="url(#shroom-cap)"
              stroke="#292524"
              strokeWidth="5"
            />
            {/* Cap Texture Lines */}
            <path d="M 80 135 C 100 120, 140 110, 160 110 C 180 110, 220 120, 240 135" fill="none" stroke="#d97706" strokeWidth="3" opacity="0.6" />
            <path d="M 90 100 C 120 85, 160 80, 200 85" fill="none" stroke="#fef08a" strokeWidth="2.5" opacity="0.5" />
          </g>

          {/* Badges & Stickers */}
          {/* QNGZi Logo */}
          <g transform="translate(185, 90) rotate(-10)" filter="url(#pastel-texture-4)">
            <rect x="-5" y="-5" width="85" height="36" rx="18" fill="#bef264" stroke="#4d7c0f" strokeWidth="3" />
            <text x="37" y="20" textAnchor="middle" fill="#365314" fontSize="16" fontWeight="900">QNGZi</text>
          </g>

          {/* Circle Badge SLICES FRUIT */}
          <g transform="translate(60, 145) rotate(-15)">
            <circle cx="28" cy="28" r="28" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="3" strokeDasharray="5 3" />
            <text x="28" y="23" textAnchor="middle" fill="#5b21b6" fontSize="8" fontWeight="900">SLICES</text>
            <text x="28" y="35" textAnchor="middle" fill="#5b21b6" fontSize="8" fontWeight="900">FRUIT</text>
          </g>

          {/* Oil Pastel Pill */}
          <g transform="translate(180, 185) rotate(-6)">
            <rect x="0" y="0" width="85" height="26" rx="13" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
            <text x="42" y="17" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="800">Oil Pastel</text>
          </g>

          {/* Mushroom Label Tag */}
          <g transform="translate(75, 235) rotate(-4)">
            <rect x="0" y="0" width="125" height="32" rx="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
            <text x="62" y="21" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="900">香菇 MUSHROOM</text>
          </g>
        </svg>
      )}

      {type === '姜就一下' && (
        <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-xl overflow-visible">
          <defs>
            <filter id="pastel-texture-5" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <linearGradient id="ginger-body" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="60%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
          </defs>

          {/* Outer Sticker Background */}
          <path
            d="M 120 20 Q 220 10 270 80 Q 305 170 250 265 Q 170 310 90 280 Q 20 230 40 130 Q 60 40 120 20 Z"
            fill="#a855f7"
            filter="url(#pastel-texture-5)"
          />
          <path
            d="M 122 25 Q 218 15 265 82 Q 300 168 245 260 Q 168 305 92 275 Q 25 226 44 128 Q 62 44 122 25 Z"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="8"
            filter="url(#pastel-texture-5)"
          />

          {/* Ginger Root Illustration */}
          <g filter="url(#pastel-texture-5)">
            {/* Knobby Knuckles Body */}
            <path
              d="M 90 180 Q 60 140 85 100 Q 120 90 140 120 Q 160 80 200 80 Q 240 90 250 140 Q 260 190 210 220 Q 160 230 130 200 Q 100 230 90 180 Z"
              fill="url(#ginger-body)"
              stroke="#854d0e"
              strokeWidth="4"
            />
            {/* Extra Top Knob */}
            <path d="M 115 100 Q 120 60 150 65 Q 165 95 140 115 Z" fill="#fef08a" stroke="#854d0e" strokeWidth="3" />
            
            {/* Cut Slice revealing yellow interior */}
            <ellipse cx="230" cy="180" rx="35" ry="25" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" transform="rotate(-15 230 180)" />
            <ellipse cx="230" cy="180" rx="25" ry="17" fill="#fef9c3" stroke="#eab308" strokeWidth="2" strokeDasharray="3 2" transform="rotate(-15 230 180)" />

            {/* Skin Wrinkle Rings */}
            <path d="M 95 125 C 105 130, 115 130, 125 125" fill="none" stroke="#a16207" strokeWidth="2.5" />
            <path d="M 165 110 C 180 115, 195 115, 210 110" fill="none" stroke="#a16207" strokeWidth="2.5" />
            <path d="M 110 170 C 125 175, 140 175, 155 170" fill="none" stroke="#a16207" strokeWidth="2.5" />
          </g>

          {/* Badges & Stickers */}
          {/* QNGZi Logo */}
          <g transform="translate(180, 90) rotate(-10)" filter="url(#pastel-texture-5)">
            <rect x="-5" y="-5" width="85" height="36" rx="18" fill="#bef264" stroke="#4d7c0f" strokeWidth="3" />
            <text x="37" y="20" textAnchor="middle" fill="#365314" fontSize="16" fontWeight="900">QNGZi</text>
          </g>

          {/* Circle Badge SLICES FRUIT */}
          <g transform="translate(50, 140) rotate(-15)">
            <circle cx="28" cy="28" r="28" fill="#fecdd3" stroke="#e11d48" strokeWidth="3" strokeDasharray="5 3" />
            <text x="28" y="23" textAnchor="middle" fill="#be123c" fontSize="8" fontWeight="900">SLICES</text>
            <text x="28" y="35" textAnchor="middle" fill="#be123c" fontSize="8" fontWeight="900">FRUIT</text>
          </g>

          {/* Oil Pastel Pill */}
          <g transform="translate(85, 168) rotate(-10)">
            <rect x="0" y="0" width="85" height="26" rx="13" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
            <text x="42" y="17" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">Oil Pastel</text>
          </g>

          {/* Ginger Tag */}
          <g transform="translate(150, 225) rotate(4)">
            <rect x="0" y="0" width="110" height="30" rx="15" fill="#15803d" stroke="#86efac" strokeWidth="2.5" />
            <text x="55" y="19" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">- 姜 Ginger -</text>
          </g>
        </svg>
      )}
    </div>
  );
};
