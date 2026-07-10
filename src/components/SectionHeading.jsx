import { motion } from 'framer-motion'

export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${isCenter ? 'text-center mx-auto' : 'text-left'} ${className}`}
    >
      {label && (
        <div className={`mb-4 flex items-center gap-2.5 ${isCenter ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-white/40 flex-shrink-0" />
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            {label}
          </p>
        </div>
      )}
      <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${isCenter ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
