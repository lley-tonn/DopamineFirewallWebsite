'use client'

import { motion } from 'framer-motion'

const screens = [
  { name: 'Home Dashboard', color: 'from-dark-card to-dark-bgSecondary' },
  { name: 'Dopamine Level Meter', color: 'from-dark-card to-dark-bgSecondary' },
  { name: 'Weekly Dopamine Rings', color: 'from-dark-card to-dark-bgSecondary' },
  { name: 'Urge Mode', color: 'from-dark-card to-dark-bgSecondary' },
  { name: 'Insights Screen', color: 'from-dark-card to-dark-bgSecondary' },
]

export function ProductPreview() {
  return (
    <section id="product" className="py-20 md:py-28 bg-dark-bgSecondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display font-semibold text-3xl md:text-4xl text-dark-textPrimary text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          See It In Action
        </motion.h2>
        <motion.p
          className="mt-4 text-dark-textSecondary text-center max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Home Dashboard · Dopamine Level Meter · Weekly Rings · Urge Mode · Insights
        </motion.p>

        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* iPhone mockup */}
          <div className="relative">
            <div className="w-[280px] sm:w-[320px] rounded-[2.5rem] border-[10px] border-dark-divider bg-dark-bgPrimary p-2 shadow-2xl">
              <div className="rounded-[1.5rem] overflow-hidden bg-dark-card aspect-[9/19] max-h-[560px]">
                <div className="h-full flex flex-col">
                  {/* Status bar */}
                  <div className="h-12 bg-dark-bgPrimary flex items-center justify-between px-6 pt-2">
                    <span className="text-xs text-dark-textSecondary">9:41</span>
                    <div className="flex gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2 11h2v2H2zm4 0h2v2H6zm14 0h2v2h-2zM4 17h16v2H4zM6 11h12v6H6z"/></svg>
                    </div>
                  </div>
                  {/* App content placeholder */}
                  <div className="flex-1 p-4 space-y-3">
                    <div className="h-8 w-24 rounded-lg bg-dark-divider/50" />
                    <div className="flex-1 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/10 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border-4 border-accent-primary/50 border-dashed" />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 rounded-xl bg-dark-divider/50" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-dark-bgPrimary rounded-b-2xl" />
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {screens.map((s, i) => (
            <span
              key={s.name}
              className="px-3 py-1 rounded-full text-xs text-dark-textSecondary bg-dark-card border border-dark-divider/50"
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
