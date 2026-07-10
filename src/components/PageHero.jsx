import { motion } from 'framer-motion'

export default function PageHero({ label, title, description, children, visual }) {
  return (
    <section className="relative overflow-hidden bg-transparent pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* Hero-local accent only — page-wide studio bg handled by StudioPageBackground */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-white/[0.03] to-transparent" />

      {visual && (
        <div
          className="pointer-events-none absolute right-0 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 translate-x-1/4 opacity-70 lg:block"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.22) 0%, transparent 65%)' }}
        />
      )}

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className={visual ? 'grid items-center gap-10 lg:grid-cols-2 lg:gap-12' : undefined}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            {label && (
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-purple/50 flex-shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  {label}
                </span>
              </div>
            )}
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            )}
            {children}
          </motion.div>

          {visual && (
            <div className="relative flex items-center justify-center">
              {visual}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
