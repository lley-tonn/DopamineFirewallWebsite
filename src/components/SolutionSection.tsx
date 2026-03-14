'use client'

import { motion } from 'framer-motion'
import { DopamineCreature } from './DopamineCreature'

const cards = [
  {
    title: 'Dopamine Level Meter',
    description:
      "Track your brain's recovery in real time using a visual dopamine ring system.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Urge Recovery Mode',
    description: 'When urges hit, activate tools designed to help your brain reset.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Behavior Insights',
    description: 'Understand your dopamine patterns and build healthier habits.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export function SolutionSection() {
  return (
    <section id="solution" className="py-20 md:py-28 bg-dark-bgPrimary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <motion.div
            className="flex-shrink-0 hidden lg:block"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <DopamineCreature size="lg" animate />
          </motion.div>
          <div className="flex-1">
            <motion.h2
              className="font-display font-semibold text-3xl md:text-4xl text-dark-textPrimary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Rewire Your Dopamine System
            </motion.h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card, i) => (
                <motion.div
                  key={card.title}
                  className="p-6 rounded-2xl bg-dark-card border border-dark-divider/50 hover:border-dark-divider transition"
                  style={{ backgroundColor: '#1A1A22' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <span className="text-accent-primary">{card.icon}</span>
                  <h3 className="mt-4 font-semibold text-dark-textPrimary">{card.title}</h3>
                  <p className="mt-2 text-sm text-dark-textSecondary">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:hidden flex justify-center mt-10">
          <DopamineCreature size="md" animate />
        </div>
      </div>
    </section>
  )
}
