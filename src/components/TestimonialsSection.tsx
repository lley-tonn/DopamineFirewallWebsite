'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote:
      "I finally understand why I kept relapsing. The dopamine insights changed everything.",
    author: 'Anonymous',
  },
  {
    quote: 'Within two weeks my focus improved dramatically.',
    author: 'Anonymous',
  },
  {
    quote: 'The urge button and recovery tracking gave me back a sense of control.',
    author: 'Anonymous',
  },
]

export function TestimonialsSection() {
  return (
    <section id="insights" className="py-20 md:py-28 bg-dark-bgPrimary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display font-semibold text-3xl md:text-4xl text-dark-textPrimary text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          People Are Reclaiming Their Focus
        </motion.h2>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              className="p-6 rounded-2xl bg-dark-card border border-dark-divider/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <p className="text-dark-textPrimary italic">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 text-sm text-dark-textSecondary">— {t.author}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
