import { motion } from 'framer-motion'

export default function RuleCard({ title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass glass-hover group relative rounded-2xl p-6 sm:p-7"
    >
      <div className="mb-4 h-[2px] w-10 overflow-hidden rounded-full bg-white/15">
        <motion.div
          className="h-full rounded-full bg-white/60"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: index * 0.06 + 0.25, ease: 'easeOut' }}
        />
      </div>
      <h3 className="font-display text-[15px] font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </motion.div>
  )
}
