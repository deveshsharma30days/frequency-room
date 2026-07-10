/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * FREQUENCY ROOM — HOMEPAGE (SINGLE FILE EXPORT)
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Brand: Premium underground recording studio in Delhi for independent artists.
 * Tagline: "Find Your Frequency." | "Record better. Perform better. Release better."
 *
 * Stack: React, Tailwind CSS, Framer Motion, Lucide React
 * Fonts: Space Grotesk (headlines), Inter (body) — load via Google Fonts
 *
 * To use in this project: replace src/pages/Home.jsx contents (keep the export).
 * To improve with AI: paste this entire file. Ask it to return an updated version.
 *
 * Custom Tailwind theme needed (tailwind.config.js):
 *   colors: base #07071A, surface #0C0B22, card #100F28, primary #F0F0FA, muted #8A8AAE,
 *           purple #A78BFA, pink #E85AD9, border rgba(167,139,250,0.16)
 *   backgroundImage: gradient-brand, gradient-brand-h
 *   boxShadow: glow, glow-sm
 *
 * Custom CSS utilities needed (index.css):
 *   .text-gradient, .border-gradient, .glass, .glass-hover, .grain, .dot-grid, .orb, .orb-purple, .orb-pink
 *   (see bottom of this file for full CSS block)
 *
 * External packages:
 *   npm install framer-motion lucide-react react-router-dom
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Mic, AudioWaveform, Sparkles, Music, Wand2, Disc3, Crown,
  Users, Radio, Video, Handshake, Instagram, ArrowUpRight, ArrowRight, Check,
} from 'lucide-react'

// ─── CONSTANTS (homepage only) ───────────────────────────────────────────────

const WHATSAPP_BOOK =
  'https://wa.me/919870539931?text=' +
  encodeURIComponent('Hi Frequency Room, I want to book a session.')

const WHATSAPP_ARTIST_PLAN =
  'https://wa.me/919870539931?text=' +
  encodeURIComponent('Hi Frequency Room, I want to join the Artist Plan.')

const INSTAGRAM_URL = 'https://instagram.com/frequencyroom.in'
const INSTAGRAM_HANDLE = '@frequencyroom.in'

const ARTISTS = [
  { name: 'Arjun K.', role: 'Rapper', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80', instagram: 'https://instagram.com' },
  { name: 'Simran V.', role: 'Singer', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', instagram: 'https://instagram.com' },
  { name: 'Rohan D.', role: 'Hip-Hop Artist', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', instagram: 'https://instagram.com' },
  { name: 'Kavya M.', role: 'Indie Musician', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80', instagram: 'https://instagram.com' },
  { name: 'Dev P.', role: 'Producer', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', instagram: 'https://instagram.com' },
  { name: 'Naina S.', role: 'Punjabi Artist', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80', instagram: 'https://instagram.com' },
]

const experienceCards = [
  { icon: Mic, title: 'Record Better', text: 'Sessions built around your sound, not rushed hourly blocks. We take the time your track actually needs.' },
  { icon: AudioWaveform, title: 'Perform Better', text: 'Vocal direction, take-by-take feedback, and a room that helps you give your best performance.' },
  { icon: Sparkles, title: 'Release Better', text: 'From rough vocal to something you can actually put out. Recording, polish, and honest release guidance.' },
]

const servicePreview = [
  { number: '01', icon: Music, title: 'First Take Session', description: 'Song ideas, hooks, reels, and first recordings.' },
  { number: '02', icon: Wand2, title: 'Sound Polish', description: 'Vocal editing, tuning, balance, and rough mix support.' },
  { number: '03', icon: Disc3, title: 'Release Ready', description: 'Recording, vocal polish, mix direction, and artist guidance.' },
  { number: '04', icon: Crown, title: 'Artist Plan', description: 'Monthly access for artists who want a consistent creative home.' },
]

const timelineSteps = [
  { step: '01', title: 'Tell Us Your Vibe', text: "Whether it's a song, reel, hook, or full EP, just tell us what you're working on." },
  { step: '02', title: 'Book Your Slot', text: 'Pick your session type and lock in your time.' },
  { step: '03', title: 'Record With Direction', text: 'We help you find stronger takes, not just hit record and hope for the best.' },
  { step: '04', title: 'Leave With Progress', text: 'You walk out with your files, clear next steps, and a better sense of where the track is going.' },
]

const spaceImages = [
  { src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80', label: 'Clean Setup', alt: 'Recording studio setup' },
  { src: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80', label: 'Artist First', alt: 'Music production setup' },
  { src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=80', label: 'Safe Creative Space', alt: 'Artist recording vocals' },
]

const rulePreview = [
  { title: 'Respect Booked Time', description: 'Sessions start and end at the booked time.' },
  { title: 'Payment Before Export', description: 'Remaining payment needs to be done before we export your files.' },
  { title: 'Maximum 3 People', description: 'Keeps the session focused and productive.' },
  { title: 'No Smoking Inside', description: 'Keeps the recording area clean and comfortable.' },
  { title: 'Backup Your Files', description: "We'll hold your files for 48 hours. Back them up after that." },
  { title: 'Vibe Over Ego', description: 'No shouting, harassment, or disrespect. Period.' },
]

const communityCards = [
  { icon: Users, title: 'Open Room Sessions' },
  { icon: Radio, title: 'Artist Showcases' },
  { icon: Video, title: 'Live Content' },
  { icon: Handshake, title: 'Collaborations' },
]

const artistPlanFeatures = [
  'Priority booking',
  'Recording access',
  'Mix and master support',
  'Saved vocal preset for consistent sound',
  'Artist guidance',
  'Community access',
  'Fair-use booking system',
]

const stats = [
  { value: '50+', label: 'Artists' },
  { value: '300+', label: 'Sessions' },
  { value: 'Delhi', label: 'Based in' },
]

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────

function GradientButton({ children, href, to, onClick, variant = 'primary', className = '', external = false, type = 'button' }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple/50'
  const variants = {
    primary: 'bg-gradient-brand text-white shadow-glow-sm hover:shadow-glow hover:scale-[1.03] active:scale-[0.97]',
    outline: 'border border-purple/30 bg-purple/8 text-primary hover:border-purple/55 hover:bg-purple/16 active:scale-[0.97]',
    ghost: 'text-muted hover:text-primary',
  }
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <motion.div whileTap={{ scale: 0.97 }} className="inline-flex">
        <Link to={to} className={classes}>{children}</Link>
      </motion.div>
    )
  }
  if (href) {
    return (
      <motion.a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={classes} whileTap={{ scale: 0.97 }}>
        {children}
      </motion.a>
    )
  }
  return <motion.button type={type} onClick={onClick} className={classes} whileTap={{ scale: 0.97 }}>{children}</motion.button>
}

function SectionHeading({ label, title, description, align = 'left', className = '' }) {
  const isCenter = align === 'center'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${isCenter ? 'text-center mx-auto' : 'text-left'} ${className}`}
    >
      {label && (
        <div className={`mb-4 flex items-center gap-2.5 ${isCenter ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-gradient-to-r from-purple to-pink opacity-75 flex-shrink-0" />
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-purple">{label}</p>
        </div>
      )}
      <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-primary sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${isCenter ? 'mx-auto' : ''}`}>{description}</p>}
    </motion.div>
  )
}

function ServiceCard({ number, icon: Icon, title, description, linkTo, linkLabel = 'Learn More', index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-2xl glass glass-hover"
    >
      <div className="absolute inset-x-0 top-0 h-px rounded-full bg-gradient-brand-h opacity-0 transition-opacity duration-300 group-hover:opacity-70" />
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        {Icon && (
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple/25 bg-purple/10 text-purple transition-all duration-300 group-hover:bg-purple/20 group-hover:border-purple/40">
            <Icon size={20} strokeWidth={1.5} />
          </div>
        )}
        <h3 className="font-display text-xl font-semibold text-primary">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{description}</p>
        {linkTo && (
          <Link to={linkTo} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-purple transition-all hover:gap-2.5 hover:text-pink">
            {linkLabel}<ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </motion.div>
  )
}

function RuleCard({ title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass glass-hover group relative rounded-2xl p-6 sm:p-7"
    >
      <div className="mb-4 h-[2px] w-10 overflow-hidden rounded-full bg-purple/15">
        <motion.div className="h-full rounded-full bg-gradient-brand-h" initial={{ scaleX: 0, transformOrigin: 'left' }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.06 + 0.25 }} />
      </div>
      <h3 className="font-display text-[15px] font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </motion.div>
  )
}

function TimelineStep({ step, title, description, index = 0, isLast = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex gap-5 lg:flex-col lg:gap-5"
    >
      {!isLast && <div className="absolute left-[15px] top-9 hidden h-[calc(100%-12px)] w-px bg-gradient-to-b from-border to-transparent lg:left-[34px] lg:top-[17px] lg:block lg:h-px lg:w-[calc(100%-34px)] lg:bg-gradient-to-r" />}
      <div className="relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-purple/30 bg-surface shadow-inner-subtle transition-all duration-300 group-hover:border-purple/55 group-hover:shadow-glow-sm">
        <span className="font-display text-[11px] font-bold text-purple">{step}</span>
      </div>
      <div className="pb-10 lg:pb-0">
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-purple/60">Step {step}</p>
        <h3 className="font-display text-[17px] font-semibold text-primary">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </motion.div>
  )
}

function ArtistCard({ name, role, image, instagram, index = 0 }) {
  return (
    <motion.a
      href={instagram}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-purple/25 hover:shadow-glow-sm"
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-base via-base/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-purple/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-display text-base font-semibold text-primary">{name}</p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-muted">{role}</p>
      </div>
    </motion.a>
  )
}

function ExperienceCard({ icon: Icon, title, text, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="glass glass-hover group relative rounded-2xl p-7 sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-px rounded-full bg-gradient-brand-h opacity-0 transition-opacity duration-300 group-hover:opacity-80" />
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple/25 bg-purple/12 text-purple transition-all duration-300 group-hover:bg-purple/22 group-hover:border-purple/45 group-hover:shadow-glow-sm">
        <Icon size={22} strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
    </motion.div>
  )
}

// ─── WAVEFORM BACKGROUND ─────────────────────────────────────────────────────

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
            style={{ width: barWidth, opacity, background: 'linear-gradient(180deg, #E85AD9 0%, #A78BFA 100%)' }}
            animate={{ height: [minH, peak, minH + 12, peak * 0.78, minH] }}
            transition={{ duration: 1.4 + (i % 9) * 0.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.02 }}
          />
        )
      })}
    </div>
  )
}

function CircularFrequency({ size = 360, className = '' }) {
  const ticks = 44
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={`absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <linearGradient id="rGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" /><stop offset="50%" stopColor="#C870F0" /><stop offset="100%" stopColor="#E85AD9" />
        </linearGradient>
        <filter id="glowF"><feGaussianBlur stdDeviation="3.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {[0.46, 0.36, 0.26].map((scale, ri) => (
        <motion.circle key={scale} cx={size / 2} cy={size / 2} r={size * scale} fill="none" stroke="url(#rGrad)" strokeWidth={1.5 - ri * 0.25} strokeOpacity={0.5 - ri * 0.12} filter="url(#glowF)"
          animate={{ strokeOpacity: [0.3 - ri * 0.05, 0.65 - ri * 0.12, 0.3 - ri * 0.05] }}
          transition={{ duration: 4 + ri, repeat: Infinity, ease: 'easeInOut', delay: ri * 0.5 }}
        />
      ))}
      {Array.from({ length: ticks }, (_, i) => {
        const angle = (i / ticks) * Math.PI * 2
        const inner = size * 0.27
        const outer = inner + 6 + Math.abs(Math.sin(i * 1.1)) * 18
        const cx = size / 2, cy = size / 2
        const isMajor = i % 4 === 0
        return (
          <motion.line key={i}
            x1={cx + Math.cos(angle) * inner} y1={cy + Math.sin(angle) * inner}
            x2={cx + Math.cos(angle) * outer} y2={cy + Math.sin(angle) * outer}
            stroke="url(#rGrad)" strokeWidth={isMajor ? 2 : 1} strokeLinecap="round"
            animate={{ opacity: [0.2, isMajor ? 1 : 0.7, 0.2] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: (i / ticks) * 1.6 }}
          />
        )
      })}
    </svg>
  )
}

function WaveformBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="grain absolute inset-0 opacity-80" />
      <div className="dot-grid absolute inset-0 opacity-30" />
      <motion.div
        className="absolute left-1/2 top-[38%] h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-1/2 sm:h-[900px] sm:w-[900px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.38) 0%, rgba(232,90,217,0.12) 40%, transparent 68%)' }}
        animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div className="absolute right-[8%] top-[15%] h-[340px] w-[340px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(232,90,217,0.30) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
      <div className="absolute left-1/2 top-[35%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 sm:left-[66%] sm:top-1/2 sm:h-[480px] sm:w-[480px]">
        <CircularFrequency size={280} className="sm:hidden" />
        <CircularFrequency size={480} className="hidden sm:block" />
      </div>
      <svg className="absolute left-0 top-[30%] w-full opacity-55" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
        <defs><linearGradient id="wg1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#A78BFA" /><stop offset="0.5" stopColor="#C870F0" /><stop offset="1" stopColor="#E85AD9" /></linearGradient></defs>
        <motion.path d="M0 60 C240 20 480 100 720 60 S1200 20 1440 60" stroke="url(#wg1)" strokeWidth="2" strokeLinecap="round"
          animate={{ d: ['M0 60 C240 20 480 100 720 60 S1200 20 1440 60', 'M0 60 C240 100 480 20 720 60 S1200 100 1440 60', 'M0 60 C240 20 480 100 720 60 S1200 20 1440 60'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 px-4 pb-6 sm:pb-10">
        <div className="mx-auto max-w-5xl"><FrequencyBars className="h-24 sm:h-32" barWidth={3} gap={2.5} minH={8} maxH={90} opacity={0.75} /></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-base via-base/80 to-transparent" />
      </div>
    </div>
  )
}

// ─── HOMEPAGE ────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <WaveformBackground />
        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-32 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-0 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-7 bg-gradient-brand-h opacity-80 flex-shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-purple">Delhi's Creative Recording Space</span>
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.03] tracking-tight text-primary sm:text-6xl lg:text-[4.5rem]">
              Find Your <span className="text-gradient">Frequency.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              A recording space for artists who want to sound better, perform better, and actually release their music.
            </p>
            <p className="mt-2 text-sm text-muted/60">Come with an idea. Leave with something real.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GradientButton href={WHATSAPP_BOOK} external>Book a Session</GradientButton>
              <GradientButton href="#experience" variant="outline">Explore the Room</GradientButton>
            </div>
            <div className="mt-12 flex items-center gap-8 border-t border-purple/15 pt-8">
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 + i * 0.1, duration: 0.5 }}>
                  <p className="font-display text-2xl font-bold text-gradient">{s.value}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="relative flex items-center justify-center">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-[420px] sm:w-[420px]">
              <motion.div className="absolute inset-0 rounded-full" style={{ border: '1.5px solid rgba(167,139,250,0.4)', boxShadow: '0 0 40px rgba(167,139,250,0.25)' }} animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="absolute inset-7 rounded-full" style={{ border: '1px solid rgba(232,90,217,0.30)' }} animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 320">
                <defs><linearGradient id="htg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#A78BFA" /><stop offset="100%" stopColor="#E85AD9" /></linearGradient></defs>
                {Array.from({ length: 32 }).map((_, i) => {
                  const angle = (i / 32) * Math.PI * 2 - Math.PI / 2
                  const inner = 128, outer = inner + 8 + (i % 4) * 10, cx = 160, cy = 160
                  return (
                    <motion.line key={i} x1={cx + Math.cos(angle) * inner} y1={cy + Math.sin(angle) * inner} x2={cx + Math.cos(angle) * outer} y2={cy + Math.sin(angle) * outer}
                      stroke="url(#htg)" strokeWidth="2" strokeLinecap="round" animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: (i / 32) * 1.3 }} />
                  )
                })}
              </svg>
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-32 w-32 items-center justify-center rounded-2xl sm:h-36 sm:w-36" style={{ background: 'linear-gradient(135deg, rgba(167,139,250,0.15), rgba(232,90,217,0.08))', border: '1px solid rgba(167,139,250,0.35)', boxShadow: '0 0 60px rgba(167,139,250,0.35)' }}>
                  <div className="flex items-end gap-[3px]">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div key={i} className="w-[3px] rounded-full bg-gradient-brand" animate={{ height: [8, 22 + Math.sin(i * 0.9) * 14, 8] }}
                        transition={{ duration: 0.95 + i * 0.07, repeat: Infinity, ease: 'easeInOut', delay: i * 0.06 }} />
                    ))}
                  </div>
                </div>
                <p className="mt-5 font-display text-[10px] font-bold tracking-[0.38em] text-muted">FREQUENCY ROOM</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="relative overflow-hidden border-y border-purple/12 bg-surface py-20 sm:py-28">
        <div className="orb orb-purple pointer-events-none absolute -left-32 top-1/2 h-64 w-64 -translate-y-1/2 opacity-40" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
            <h2 className="font-display text-4xl font-bold leading-[1.07] tracking-tight text-primary sm:text-5xl">
              More than a <span className="text-gradient">studio.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Most studios give you a mic and a clock. We give you a room where ideas turn into songs, weak takes turn into strong ones, and you leave knowing what to do next.
            </p>
            <div className="mt-8">
              <a href={WHATSAPP_BOOK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-purple transition-all hover:gap-3 hover:text-pink">
                Start creating <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-purple/20" style={{ background: 'linear-gradient(135deg, rgba(167,139,250,0.08) 0%, rgba(232,90,217,0.04) 100%)' }}>
            <div className="absolute inset-0 flex items-center justify-center px-6">
              <div className="flex w-full items-end justify-center gap-[3px]">
                {Array.from({ length: 40 }).map((_, i) => (
                  <motion.div key={i} className="rounded-full bg-gradient-brand" style={{ width: '3px' }}
                    animate={{ height: [`${10 + Math.abs(Math.sin(i * 0.4)) * 55}px`, `${10 + Math.abs(Math.sin(i * 0.4 + 1.6)) * 55}px`, `${10 + Math.abs(Math.sin(i * 0.4)) * 55}px`], opacity: [0.5, 0.85, 0.5] }}
                    transition={{ duration: 1.7 + (i % 7) * 0.15, repeat: Infinity, ease: 'easeInOut', delay: i * 0.025 }} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative overflow-hidden py-20 sm:py-28">
        <div className="orb orb-purple pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 opacity-25" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="Built for better takes." align="center" className="mx-auto mb-14" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experienceCards.map((c, i) => <ExperienceCard key={c.title} {...c} index={i} />)}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative overflow-hidden border-y border-purple/12 bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading label="What we do" title="Your sound. Your session. Your next release." align="center" className="mx-auto mb-14" />
          <div className="grid gap-5 sm:grid-cols-2">
            {servicePreview.map((s, i) => <ServiceCard key={s.title} {...s} linkTo="/services" index={i} />)}
          </div>
          <div className="mt-10 text-center"><GradientButton to="/services" variant="outline">See full pricing</GradientButton></div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="relative overflow-hidden py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl border-gradient p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-purple/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-pink/18 blur-[90px]" />
            <div className="grain pointer-events-none absolute inset-0 opacity-70" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-purple">The Artist Plan</p>
                <h2 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">Consistency sounds <span className="text-gradient">different.</span></h2>
                <div className="mt-5 flex items-baseline gap-2"><span className="font-display text-5xl font-bold text-gradient">₹2,000</span><span className="text-muted">/ month</span></div>
                <p className="mt-3 text-muted">For artists who are serious about showing up regularly.</p>
              </div>
              <div>
                <ul className="space-y-3.5">
                  {artistPlanFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-muted">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple/20 ring-1 ring-purple/30"><Check size={11} className="text-purple" strokeWidth={2.5} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs leading-relaxed text-muted/55">Monthly access is subject to studio availability and fair-use booking guidelines.</p>
                <div className="mt-8"><GradientButton href={WHATSAPP_ARTIST_PLAN} external>Join the Artist Plan</GradientButton></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative overflow-hidden border-y border-purple/12 bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="From idea to momentum." align="center" className="mx-auto mb-16" />
          <div className="grid gap-0 lg:grid-cols-4 lg:gap-10">
            {timelineSteps.map((s, i) => <TimelineStep key={s.step} step={s.step} title={s.title} description={s.text} index={i} isLast={i === timelineSteps.length - 1} />)}
          </div>
        </div>
      </section>

      {/* THE SPACE */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="Built for focus. Made for expression." description="Clean setup, good lighting, no chaos. Just the right energy to create." align="center" className="mx-auto mb-14" />
          <div className="grid gap-4 sm:grid-cols-3">
            {spaceImages.map((img, i) => (
              <motion.div key={img.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-purple/16">
                {/* Replace with real Frequency Room studio photos */}
                <img src={img.src} alt={img.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-base via-base/20 to-transparent" />
                <p className="absolute bottom-4 left-4 font-display text-sm font-semibold text-primary">{img.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO RULES */}
      <section className="relative overflow-hidden border-y border-purple/12 bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="Respect the room. Respect the craft." align="center" className="mx-auto mb-14" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rulePreview.map((r, i) => <RuleCard key={r.title} {...r} index={i} />)}
          </div>
          <div className="mt-10 text-center"><GradientButton to="/studio-rules" variant="outline">Read full studio rules</GradientButton></div>
        </div>
      </section>

      {/* ARTISTS */}
      <section id="artists" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading label="The room" title="Artists who record here." description="Rappers, singers, producers, and creators who've made Frequency Room their go-to space." align="center" className="mx-auto mb-14" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
            {ARTISTS.map((a, i) => <ArtistCard key={a.name} {...a} index={i} />)}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="relative overflow-hidden border-y border-purple/12 bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="More than a room." description="We're building a community of artists, producers, photographers, and creators who actually care about what they make." align="center" className="mx-auto mb-14" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {communityCards.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass glass-hover group rounded-2xl p-7 text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple/25 bg-purple/12 text-purple"><c.icon size={20} strokeWidth={1.5} /></div>
                <h3 className="font-display text-[15px] font-semibold text-primary">{c.title}</h3>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted/50">Coming soon</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-purple/12 py-28 sm:py-36">
        <motion.div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(167,139,250,0.32) 0%, rgba(232,90,217,0.12) 40%, transparent 68%)' }}
          animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl font-bold leading-[1.07] text-primary sm:text-4xl lg:text-5xl">
              Your next track deserves <span className="text-gradient">a real room.</span>
            </h2>
            <p className="mt-5 text-lg text-muted">Book a session on WhatsApp or drop us a DM on {INSTAGRAM_HANDLE}.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <GradientButton href={WHATSAPP_BOOK} external>Book a Session</GradientButton>
              <GradientButton href={INSTAGRAM_URL} external variant="outline"><Instagram size={16} />Follow on Instagram</GradientButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * REQUIRED CSS (paste into index.css if building from scratch)
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * .text-gradient {
 *   background: linear-gradient(135deg, #A78BFA 0%, #C870F0 50%, #E85AD9 100%);
 *   -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
 * }
 * .border-gradient {
 *   border: 1px solid transparent;
 *   background: linear-gradient(#100F28, #100F28) padding-box, linear-gradient(135deg, #a78bfa, #e85ad9) border-box;
 * }
 * .glass {
 *   background: linear-gradient(135deg, rgba(167,139,250,0.06) 0%, rgba(255,255,255,0.02) 100%);
 *   backdrop-filter: blur(12px); border: 1px solid rgba(167,139,250,0.18);
 *   box-shadow: 0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(167,139,250,0.08);
 * }
 * .glass-hover:hover { border-color: rgba(167,139,250,0.38); box-shadow: 0 8px 48px rgba(0,0,0,0.6), 0 0 30px rgba(167,139,250,0.18); }
 * .grain { background-image: url("data:image/svg+xml,...noise..."); }
 * .dot-grid { background-image: radial-gradient(circle, rgba(167,139,250,0.22) 1px, transparent 1px); background-size: 28px 28px; }
 * .orb { position: absolute; border-radius: 9999px; pointer-events: none; filter: blur(100px); }
 * .orb-purple { background: radial-gradient(circle, rgba(167,139,250,0.5) 0%, transparent 70%); }
 * .orb-pink { background: radial-gradient(circle, rgba(232,90,217,0.4) 0%, transparent 70%); }
 * .bg-gradient-brand { background: linear-gradient(135deg, #A78BFA 0%, #C870F0 50%, #E85AD9 100%); }
 * .bg-gradient-brand-h { background: linear-gradient(90deg, #A78BFA, #E85AD9); }
 */
