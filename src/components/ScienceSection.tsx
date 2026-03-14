'use client'

import { motion } from 'framer-motion'

export function ScienceSection() {
  return (
    <section id="science" className="py-20 md:py-28 bg-dark-bgPrimary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display font-semibold text-3xl md:text-4xl text-dark-textPrimary text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Built on Dopamine Science
        </motion.h2>
        <motion.p
          className="mt-6 text-base md:text-lg text-dark-textSecondary text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Dopamine is the brain chemical responsible for motivation and reward.
        </motion.p>
        <motion.p
          className="mt-2 text-dark-textSecondary text-center max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Constant overstimulation weakens the system.
        </motion.p>
        <motion.p
          className="mt-4 text-dark-textPrimary text-center max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Dopamine Firewall helps you restore balance through habit change, behavioral awareness, and recovery
          tracking.
        </motion.p>

        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full max-w-md rounded-2xl bg-dark-card border border-dark-divider/50 p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <div className="h-3 rounded-full bg-dark-divider overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
                    initial={{ width: 0 }}
                    whileInView={{ width: '70%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
                <p className="mt-2 text-xs text-dark-textSecondary">Dopamine sensitivity (recovery)</p>
              </div>
              <div className="w-14 h-14 rounded-full bg-accent-primary/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {['Habit change', 'Behavioral awareness', 'Recovery tracking'].map((label, i) => (
                <div key={label} className="p-3 rounded-xl bg-dark-bgSecondary border border-dark-divider/50">
                  <span className="text-sm text-dark-textPrimary">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
