import { motion } from 'framer-motion'
import { useId } from 'react'

export default function FrequencyDial({ className = '' }) {
  const id = useId().replace(/:/g, '')
  const gradId = `htg-${id}`

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-center justify-center ${className}`}
    >
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            border: '1.5px solid rgba(167,139,250,0.4)',
            boxShadow: '0 0 40px rgba(167,139,250,0.25)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-7 rounded-full"
          style={{ border: '1px solid rgba(232,90,217,0.30)' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 320">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#E85AD9" />
            </linearGradient>
          </defs>
          {Array.from({ length: 32 }).map((_, i) => {
            const angle = (i / 32) * Math.PI * 2 - Math.PI / 2
            const inner = 128
            const outer = inner + 8 + (i % 4) * 10
            const cx = 160
            const cy = 160
            return (
              <motion.line
                key={i}
                x1={cx + Math.cos(angle) * inner}
                y1={cy + Math.sin(angle) * inner}
                x2={cx + Math.cos(angle) * outer}
                y2={cy + Math.sin(angle) * outer}
                stroke={`url(#${gradId})`}
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{
                  duration: 1.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: (i / 32) * 1.3,
                }}
              />
            )
          })}
        </svg>
        <div className="relative z-10 flex flex-col items-center">
          <div
            className="flex h-28 w-28 items-center justify-center rounded-2xl sm:h-36 sm:w-36"
            style={{
              background: 'linear-gradient(135deg, rgba(167,139,250,0.15), rgba(232,90,217,0.08))',
              border: '1px solid rgba(167,139,250,0.35)',
              boxShadow: '0 0 60px rgba(167,139,250,0.35)',
            }}
          >
            <div className="flex items-end gap-[3px]">
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-[3px] rounded-full bg-gradient-brand"
                  animate={{ height: [8, 22 + Math.sin(i * 0.9) * 14, 8] }}
                  transition={{
                    duration: 0.95 + i * 0.07,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.06,
                  }}
                />
              ))}
            </div>
          </div>
          <p className="mt-5 font-display text-[10px] font-bold tracking-[0.38em] text-muted">
            FREQUENCY ROOM
          </p>
        </div>
      </div>
    </motion.div>
  )
}
