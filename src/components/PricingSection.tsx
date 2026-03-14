'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const tiers = [
  {
    name: 'Free',
    price: null,
    period: null,
    description: 'Basic dopamine tracking',
    features: ['Basic dopamine tracking', 'Urge button', 'Weekly insights'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '9.99',
    period: '/ month',
    description: 'Advanced recovery tools',
    features: ['Advanced analytics', 'Long term recovery graphs', 'Focus tools'],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Annual',
    price: '59',
    period: '/ year',
    description: 'Best Value',
    features: ['Everything in Pro', 'Save over 50%', 'Priority support'],
    cta: 'Get Best Value',
    highlighted: true,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-dark-bgSecondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display font-semibold text-3xl md:text-4xl text-dark-textPrimary text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Simple, Transparent Pricing
        </motion.h2>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              className={`relative rounded-2xl border p-8 ${
                tier.highlighted
                  ? 'border-accent-primary bg-dark-card ring-2 ring-accent-primary/30'
                  : 'border-dark-divider/50 bg-dark-card'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-medium bg-accent-primary text-white">
                  Best Value
                </span>
              )}
              <h3 className="font-semibold text-lg text-dark-textPrimary">{tier.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                {tier.price && (
                  <>
                    <span className="text-3xl font-bold text-dark-textPrimary">${tier.price}</span>
                    <span className="text-dark-textSecondary">{tier.period}</span>
                  </>
                )}
                {!tier.price && <span className="text-dark-textPrimary">Free</span>}
              </div>
              <p className="mt-2 text-sm text-dark-textSecondary">{tier.description}</p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-dark-textSecondary">
                    <svg className="w-4 h-4 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="#download"
                className={`mt-8 block w-full text-center py-3 rounded-full text-sm font-medium transition ${
                  tier.highlighted
                    ? 'bg-accent-primary text-white hover:bg-accent-primary/90'
                    : 'bg-dark-divider/50 text-dark-textPrimary hover:bg-dark-divider'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
