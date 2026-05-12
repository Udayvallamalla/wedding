import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations'

export function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <motion.section
      className={`relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24 ${className}`}
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      variants={fadeUp}
    >
      <div className="mb-9 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-[#b98a4a]">
          {eyebrow}
        </p>
        <h2 className="font-serif text-4xl leading-tight text-[#5e1230] sm:text-5xl dark:text-[#ffd8aa]">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  )
}
