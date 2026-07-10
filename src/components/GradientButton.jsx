import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function GradientButton({
  children,
  href,
  to,
  onClick,
  variant = 'primary',
  className = '',
  external = false,
  type = 'button',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50'

  const variants = {
    primary:
      'bg-primary text-base shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-[1.02] active:scale-[0.98]',
    outline:
      'border border-white/10 bg-white/5 text-primary hover:border-white/25 hover:bg-white/10 active:scale-[0.98]',
    ghost: 'text-muted hover:text-primary',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <motion.div whileTap={{ scale: 0.98 }} className="inline-flex">
        <Link to={to} className={classes}>{children}</Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.button>
  )
}
