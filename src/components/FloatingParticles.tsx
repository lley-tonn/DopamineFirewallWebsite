'use client'

import { motion } from 'framer-motion'

const PARTICLE_COUNT = 12

export function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-accent-primary/20"
          style={{
            width: 4 + Math.random() * 6,
            height: 4 + Math.random() * 6,
            left: `${Math.random() * 100}%`,
            bottom: '-20px',
          }}
          animate={{
            y: [-20, -1200],
            x: [0, (Math.random() - 0.5) * 80],
            opacity: [0, 0.4, 0.4, 0],
          }}
          transition={{
            duration: 12 + Math.random() * 8,
            repeat: Infinity,
            delay: i * 1.2,
          }}
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`s-${i}`}
          className="absolute rounded-full bg-accent-secondary/15"
          style={{
            width: 3 + Math.random() * 4,
            height: 3 + Math.random() * 4,
            left: `${Math.random() * 100}%`,
            bottom: '-10px',
          }}
          animate={{
            y: [-10, -1100],
            opacity: [0, 0.3, 0.3, 0],
          }}
          transition={{
            duration: 15 + Math.random() * 5,
            repeat: Infinity,
            delay: i * 2,
          }}
        />
      ))}
    </div>
  )
}
