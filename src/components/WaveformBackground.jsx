import { motion } from 'framer-motion'

const BAR_COUNT = 80

function FrequencyBars({ className = '', barWidth = 3, gap = 2.5, minH = 8, maxH = 80, opacity = 1 }) {
  return (
    <div className={`flex items-end justify-center ${className}`} style={{ gap: `${gap}px` }}>
      {Array.from({ length: BAR_COUNT }, (_, i) => {
        const peak = minH + Math.abs(Math.sin(i * 0.33 + 0.4)) * (maxH - minH)
        return (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: barWidth,
              opacity,
              background: `linear-gradient(180deg, #E85AD9 0%, #A78BFA 100%)`,
            }}
            animate={{ height: [minH, peak, minH + 12, peak * 0.78, minH] }}
            transition={{
              duration: 1.4 + (i % 9) * 0.1,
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

function CircularFrequency({ size = 360, className = '' }) {
  const ticks = 44

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="rGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="50%" stopColor="#C870F0" />
          <stop offset="100%" stopColor="#E85AD9" />
        </linearGradient>
        <filter id="glowF" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glowStrong" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer ring */}
      <motion.circle
        cx={size / 2} cy={size / 2} r={size * 0.46}
        fill="none" stroke="url(#rGrad)" strokeWidth="1.5"
        strokeOpacity="0.5" filter="url(#glowF)"
        animate={{ strokeOpacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Mid ring */}
      <motion.circle
        cx={size / 2} cy={size / 2} r={size * 0.36}
        fill="none" stroke="url(#rGrad)" strokeWidth="1"
        strokeOpacity="0.35" filter="url(#glowF)"
        animate={{ strokeOpacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      {/* Inner ring */}
      <motion.circle
        cx={size / 2} cy={size / 2} r={size * 0.26}
        fill="none" stroke="url(#rGrad)" strokeWidth="0.75"
        strokeOpacity="0.25" filter="url(#glowF)"
        animate={{ strokeOpacity: [0.15, 0.38, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Tick marks */}
      {Array.from({ length: ticks }, (_, i) => {
        const angle = (i / ticks) * Math.PI * 2
        const inner = size * 0.27
        const outer = inner + 6 + Math.abs(Math.sin(i * 1.1)) * 18
        const cx = size / 2, cy = size / 2
        const isMajor = i % 4 === 0
        return (
          <motion.line
            key={i}
            x1={cx + Math.cos(angle) * inner} y1={cy + Math.sin(angle) * inner}
            x2={cx + Math.cos(angle) * outer} y2={cy + Math.sin(angle) * outer}
            stroke="url(#rGrad)"
            strokeWidth={isMajor ? 2 : 1}
            strokeLinecap="round"
            filter={isMajor ? 'url(#glowF)' : undefined}
            animate={{ opacity: [0.2, isMajor ? 1 : 0.7, 0.2] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: (i / ticks) * 1.6,
            }}
          />
        )
      })}
    </svg>
  )
}

export default function WaveformBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Grain texture */}
      <div className="grain absolute inset-0 opacity-80" />

      {/* Dot grid */}
      <div className="dot-grid absolute inset-0 opacity-30" />

      {/* Primary purple orb — centre */}
      <motion.div
        className="absolute left-1/2 top-[38%] h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-1/2 sm:h-[900px] sm:w-[900px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.38) 0%, rgba(232,90,217,0.12) 40%, transparent 68%)' }}
        animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary pink orb — top right */}
      <motion.div
        className="absolute right-[8%] top-[15%] h-[340px] w-[340px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(232,90,217,0.30) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Tertiary purple orb — bottom left */}
      <motion.div
        className="absolute bottom-[5%] left-[5%] h-[250px] w-[250px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.22) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Circular frequency visual */}
      <div className="absolute left-1/2 top-[35%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 sm:left-[66%] sm:top-1/2 sm:h-[480px] sm:w-[480px]">
        <CircularFrequency size={280} className="sm:hidden" />
        <CircularFrequency size={480} className="hidden sm:block" />
      </div>

      {/* Animated sine wave — mid */}
      <svg className="absolute left-0 top-[30%] w-full opacity-55" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="wg1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA" />
            <stop offset="0.5" stopColor="#C870F0" />
            <stop offset="1" stopColor="#E85AD9" />
          </linearGradient>
        </defs>
        <motion.path d="M0 60 C240 20 480 100 720 60 S1200 20 1440 60"
          stroke="url(#wg1)" strokeWidth="2" strokeLinecap="round"
          animate={{ d: ['M0 60 C240 20 480 100 720 60 S1200 20 1440 60','M0 60 C240 100 480 20 720 60 S1200 100 1440 60','M0 60 C240 20 480 100 720 60 S1200 20 1440 60'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path d="M0 70 C360 110 720 30 1080 70 S1320 110 1440 70"
          stroke="url(#wg1)" strokeWidth="1.2" strokeOpacity="0.55" strokeLinecap="round"
          animate={{ d: ['M0 70 C360 110 720 30 1080 70 S1320 110 1440 70','M0 70 C360 30 720 110 1080 70 S1320 30 1440 70','M0 70 C360 110 720 30 1080 70 S1320 110 1440 70'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        />
      </svg>

      {/* Frequency bars — bottom */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-6 sm:pb-10">
        <div className="mx-auto max-w-5xl">
          <FrequencyBars className="h-24 sm:h-32" barWidth={3} gap={2.5} minH={8} maxH={90} opacity={0.75} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-base via-base/80 to-transparent" />
      </div>

      {/* Secondary faint bars */}
      <div className="absolute inset-x-0 bottom-20 hidden px-10 sm:block">
        <FrequencyBars className="h-14" barWidth={2} gap={3.5} minH={4} maxH={48} opacity={0.35} />
      </div>

      {/* Bottom sine wave */}
      <svg className="absolute bottom-0 left-0 w-full opacity-50" viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="wg2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA" stopOpacity="0.9" />
            <stop offset="1" stopColor="#E85AD9" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <motion.path d="M0 100 Q360 40 720 100 T1440 100" stroke="url(#wg2)" strokeWidth="2.5" strokeLinecap="round" fill="none"
          animate={{ d: ['M0 100 Q360 40 720 100 T1440 100','M0 100 Q360 160 720 100 T1440 100','M0 100 Q360 40 720 100 T1440 100'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  )
}
