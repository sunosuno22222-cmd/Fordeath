import React, { useState } from 'react';
import { motion } from 'motion/react';
import coupleLeft from '../assets/images/couple_left.png';
import coupleRight from '../assets/images/couple_right.png';

export const ConnectedPortraits: React.FC = () => {
  const [leftError, setLeftError] = useState(false);
  const [rightError, setRightError] = useState(false);

  // Coiled blue thread SVG path connecting left portrait to right portrait
  const coiledThreadPath =
    'M 0 60 C 32 60, 48 24, 66 28 C 82 32, 64 88, 50 76 C 36 64, 72 40, 108 58 C 142 76, 158 24, 174 30 C 188 36, 168 88, 154 76 C 140 64, 180 60, 220 60';

  return (
    <div className="w-full max-w-2xl mx-auto flex items-center justify-center px-2">
      {/* Image 1 - Left */}
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[36%] max-w-[220px] aspect-[3/4] rounded-xl overflow-hidden border border-zinc-800/90 bg-zinc-950 shadow-[0_0_28px_rgba(56,189,248,0.08)] shrink-0"
      >
        {!leftError ? (
          <img
            src={coupleLeft}
            alt="Mateus"
            referrerPolicy="no-referrer"
            onError={() => setLeftError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500 font-mono">
            Mateus
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
      </motion.div>

      {/* Animated Coiling Blue Thread */}
      <div className="relative w-[28%] max-w-[180px] flex items-center justify-center -mx-1 z-10 pointer-events-none">
        <svg
          viewBox="0 0 220 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="blueThreadGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft ambient halo along the coiled thread */}
          <motion.path
            d={coiledThreadPath}
            stroke="#38bdf8"
            strokeWidth="5"
            strokeLinecap="round"
            strokeOpacity="0.22"
            filter="url(#blueThreadGlow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          />

          {/* Crisp main blue thread */}
          <motion.path
            d={coiledThreadPath}
            stroke="#60a5fa"
            strokeWidth="2.4"
            strokeLinecap="round"
            filter="url(#blueThreadGlow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          />

          {/* Travelling light pulse along the connected wire */}
          <motion.path
            d={coiledThreadPath}
            stroke="#e0f2fe"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="18 210"
            initial={{ strokeDashoffset: 228, opacity: 0 }}
            animate={{
              strokeDashoffset: [228, 0],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'linear',
              delay: 2.5,
            }}
          />

          {/* Connection anchor nodes */}
          <motion.circle
            cx="2"
            cy="60"
            r="3.2"
            fill="#60a5fa"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          />
          <motion.circle
            cx="218"
            cy="60"
            r="3.2"
            fill="#60a5fa"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 2.4 }}
          />
        </svg>
      </div>

      {/* Image 2 - Right */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[36%] max-w-[220px] aspect-[3/4] rounded-xl overflow-hidden border border-zinc-800/90 bg-zinc-950 shadow-[0_0_28px_rgba(56,189,248,0.08)] shrink-0"
      >
        {!rightError ? (
          <img
            src={coupleRight}
            alt="Anny"
            referrerPolicy="no-referrer"
            onError={() => setRightError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500 font-mono">
            Anny
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
};
