'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { DopamineCreature } from './DopamineCreature'
import { FloatingParticles } from './FloatingParticles'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-hero-gradient pt-20">
      <FloatingParticles />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-dark-textPrimary tracking-tight"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Reset Your Brain.
              <br />
              Rebuild Your Focus.
            </motion.h1>
            <motion.p
              className="mt-6 text-base sm:text-lg text-dark-textSecondary max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Dopamine Firewall helps you break unhealthy dopamine loops, overcome digital addiction, and regain
              control of your focus.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                href="#download"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-white bg-accent-primary hover:bg-accent-primary/90 transition shadow-lg shadow-accent-primary/25"
              >
                Download the App
              </Link>
              <Link
                href="#solution"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-medium text-dark-textSecondary border border-dark-divider hover:border-dark-textSecondary hover:text-dark-textPrimary transition"
              >
                Learn How It Works
              </Link>
            </motion.div>
          </div>
          <motion.div
            className="flex-shrink-0 hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <DopamineCreature size="lg" animate />
          </motion.div>
          <div className="lg:hidden flex justify-center">
            <DopamineCreature size="md" animate />
          </div>
        </div>
      </div>
    </section>
  )
}
