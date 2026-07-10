import { motion } from 'framer-motion'

export default function TimelineStep({ step, title, description, index = 0, isLast = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex gap-5 lg:flex-col lg:gap-5"
    >
      {/* Connector line — desktop horizontal, mobile vertical */}
      {!isLast && (
        <div className="absolute left-[15px] top-9 hidden h-[calc(100%-12px)] w-px bg-gradient-to-b from-white/10 to-transparent lg:left-[34px] lg:top-[17px] lg:block lg:h-px lg:w-[calc(100%-34px)] lg:bg-gradient-to-r" />
      )}

      {/* Step indicator */}
      <div className="relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface transition-all duration-300 group-hover:border-white/20">
        <span className="font-display text-[11px] font-bold text-primary">{step}</span>
      </div>

      <div className="pb-10 lg:pb-0">
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
          Step {step}
        </p>
        <h3 className="font-display text-[17px] font-semibold text-primary">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted/80">{description}</p>
      </div>
    </motion.div>
  )
}
