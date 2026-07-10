import { motion } from 'framer-motion'

const BAR_COUNT = 64

function AmbientFrequencyBars({ className = '' }) {
  return (
    <div className={`flex items-end justify-center ${className}`} style={{ gap: '2.5px' }}>
      {Array.from({ length: BAR_COUNT }, (_, i) => {
        const peak = 6 + Math.abs(Math.sin(i * 0.33 + 0.4)) * 48
        return (
          <motion.div
            key={i}
            className="rounded-full bg-gradient-to-t from-purple/25 to-purple-light/10"
            style={{ width: 2.5, opacity: 0.35 }}
            animate={{ height: [6, peak, 10, peak * 0.75, 6] }}
            transition={{
              duration: 1.6 + (i % 9) * 0.1,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.02,
            }}
          />
        )
      })}
    </div>
  )
}

function StudioDial({ className = '' }) {
  const ticks = 36
  const size = 320

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="studioDialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {[0.44, 0.34, 0.24].map((scale) => (
        <circle
          key={scale}
          cx={size / 2}
          cy={size / 2}
          r={size * scale}
          stroke="url(#studioDialGrad)"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: ticks }, (_, i) => {
        const angle = (i / ticks) * Math.PI * 2
        const inner = size * 0.26
        const outer = inner + 4 + Math.abs(Math.sin(i * 1.1)) * 12
        const cx = size / 2
        const cy = size / 2
        return (
          <line
            key={i}
            x1={cx + Math.cos(angle) * inner}
            y1={cy + Math.sin(angle) * inner}
            x2={cx + Math.cos(angle) * outer}
            y2={cy + Math.sin(angle) * outer}
            stroke="url(#studioDialGrad)"
            strokeWidth={i % 4 === 0 ? 1.5 : 0.75}
            strokeLinecap="round"
          />
        )
      })}
    </svg>
  )
}

export default function StudioPageBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 min-h-full overflow-hidden bg-base" aria-hidden>
      {/* Black gradient base */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-base to-black" />
      <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black/90" />

      {/* Dot grid */}
      <div className="dot-grid absolute inset-0 opacity-25" />

      {/* Studio vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.55)_72%,rgba(0,0,0,0.95)_100%)]" />

      {/* Purple studio glow — top */}
      <div
        className="absolute -left-24 top-0 h-[480px] w-[480px] rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 68%)' }}
      />

      {/* Purple studio glow — bottom right */}
      <div
        className="absolute -bottom-32 -right-24 h-[560px] w-[560px] rounded-full opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(126,34,206,0.14) 0%, transparent 70%)' }}
      />

      {/* Frequency dial — top right */}
      <StudioDial className="absolute -right-16 top-24 h-64 w-64 opacity-[0.18] sm:h-80 sm:w-80 sm:opacity-[0.22]" />

      {/* Frequency dial — bottom left */}
      <StudioDial className="absolute -bottom-20 -left-20 h-56 w-56 rotate-45 opacity-[0.12] sm:h-72 sm:w-72" />

      {/* Wave lines */}
      <svg
        className="absolute left-0 top-[38%] w-full opacity-[0.12]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="studioWave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="0.5" stopColor="#c084fc" stopOpacity="0.4" />
            <stop offset="1" stopColor="#7e22ce" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 60 C240 20 480 100 720 60 S1200 20 1440 60"
          stroke="url(#studioWave)"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{
            d: [
              'M0 60 C240 20 480 100 720 60 S1200 20 1440 60',
              'M0 60 C240 100 480 20 720 60 S1200 100 1440 60',
              'M0 60 C240 20 480 100 720 60 S1200 20 1440 60',
            ],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Bottom frequency bars */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:pb-12">
        <div className="mx-auto max-w-5xl">
          <AmbientFrequencyBars className="h-16 sm:h-24" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* Side fade to black */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/80 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/80 to-transparent" />
    </div>
  )
}
