'use client'

import { motion } from 'framer-motion'

interface DopamineCreatureProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  animate?: boolean
}

const sizes = {
  sm: 80,
  md: 140,
  lg: 200,
}

export function DopamineCreature({ className = '', size = 'md', animate = true }: DopamineCreatureProps) {
  const s = sizes[size]

  return (
    <motion.div
      className={className}
      animate={animate ? { y: [0, -12, 0] } : {}}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ width: s, height: s }}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl"
      >
        {/* Main body - soft brain/creature shape */}
        <ellipse cx="60" cy="68" rx="42" ry="38" fill="#1A1A22" stroke="#2A2A33" strokeWidth="2" />
        <ellipse cx="60" cy="64" rx="38" ry="34" fill="url(#creatureGrad)" />
        {/* Dopamine "glow" accent */}
        <ellipse cx="60" cy="58" rx="22" ry="18" fill="url(#accentGrad)" opacity="0.4" />
        {/* Eyes */}
        <motion.ellipse
          cx="48"
          cy="52"
          rx="6"
          ry="8"
          fill="#0B0B0F"
          animate={animate ? { scaleY: [1, 1.1, 1] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.ellipse
          cx="72"
          cy="52"
          rx="6"
          ry="8"
          fill="#0B0B0F"
          animate={animate ? { scaleY: [1, 1.1, 1] } : {}}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        />
        <ellipse cx="48" cy="50" rx="2" ry="3" fill="#5AC8FA" />
        <ellipse cx="72" cy="50" rx="2" ry="3" fill="#5AC8FA" />
        {/* Smile */}
        <path
          d="M 44 62 Q 60 72 76 62"
          stroke="#A1A1AA"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Little antenna / dopamine spark */}
        <motion.path
          d="M 60 28 L 58 18 M 60 28 L 62 18 M 60 28 L 60 14"
          stroke="#FF2D55"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.8"
          animate={animate ? { opacity: [0.6, 1, 0.6] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <defs>
          <linearGradient id="creatureGrad" x1="20" y1="30" x2="100" y2="95" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2A2A33" />
            <stop offset="1" stopColor="#1A1A22" />
          </linearGradient>
          <radialGradient id="accentGrad" cx="60" cy="55" r="25" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF2D55" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FF2D55" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

export function DopamineCreatureIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <ellipse cx="20" cy="22" rx="14" ry="12" fill="#1A1A22" stroke="#2A2A33" strokeWidth="1" />
      <ellipse cx="20" cy="21" rx="12" ry="10" fill="#2A2A33" />
      <ellipse cx="16" cy="18" rx="2.5" ry="3" fill="#0B0B0F" />
      <ellipse cx="24" cy="18" rx="2.5" ry="3" fill="#0B0B0F" />
      <ellipse cx="16" cy="17" rx="0.8" ry="1" fill="#5AC8FA" />
      <ellipse cx="24" cy="17" rx="0.8" ry="1" fill="#5AC8FA" />
      <path d="M 15 22 Q 20 26 25 22" stroke="#A1A1AA" strokeWidth="0.8" strokeLinecap="round" fill="none" />
      <path d="M 20 10 L 20 6" stroke="#FF2D55" strokeWidth="0.8" strokeLinecap="round" opacity="0.9" />
    </svg>
  )
}
