import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'

export default function ServiceCard({
  number,
  icon: Icon,
  title,
  description,
  linkTo,
  linkLabel = 'Learn More',
  price,
  duration,
  includes = [],
  ctaLabel,
  ctaHref,
  featured = false,
  index = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col rounded-2xl transition-all duration-400 ${
        featured ? 'glass border-white/20 shadow-[0_4px_32px_rgba(255,255,255,0.05)]' : 'glass glass-hover border-white/5'
      }`}
    >
      {/* Top gradient accent */}
      {featured && (
        <div className="absolute inset-x-0 top-0 h-px rounded-full bg-white/40" />
      )}
      {!featured && (
        <div className="absolute inset-x-0 top-0 h-px rounded-full bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        {number && !Icon && (
          <span className="mb-4 block font-display text-5xl font-bold leading-none text-muted opacity-20 group-hover:opacity-40 transition-opacity duration-300">
            {number}
          </span>
        )}
        {Icon && (
          <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
            featured
              ? 'bg-primary text-base shadow-[0_0_15px_rgba(255,255,255,0.2)]'
              : 'border border-white/10 bg-white/5 text-primary group-hover:bg-white/10 group-hover:border-white/20'
          }`}>
            <Icon size={20} strokeWidth={1.5} />
          </div>
        )}

        <h3 className="font-display text-xl font-semibold text-primary">{title}</h3>

        {price && (
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-gradient">{price}</span>
            {duration && <span className="text-sm text-muted">/ {duration}</span>}
          </div>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        {includes.length > 0 && (
          <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
            {includes.map((item) => (
               <li key={item} className="flex items-start gap-3 text-sm">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 mt-0.5">
                  <Check size={10} className="text-primary" strokeWidth={3} />
                </span>
                <span className="text-muted">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {ctaHref && ctaLabel && (
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
              featured
                ? 'bg-primary text-base shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-[1.01]'
                : 'border border-white/10 bg-white/5 text-primary hover:bg-white/10 hover:border-white/25 hover:scale-[1.01]'
            }`}
          >
            {ctaLabel}
          </a>
        )}

        {linkTo && (
          <Link
            to={linkTo}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-all hover:gap-2.5 hover:text-primary"
          >
            {linkLabel}
            <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </motion.div>
  )
}
