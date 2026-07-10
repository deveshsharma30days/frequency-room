import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import GradientButton from '../components/GradientButton'
import Scene3D from '../components/Scene3D'
import { WHATSAPP_BOOK, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../utils/constants'

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-x-hidden bg-base">
        {/* Ambient backdrop */}
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div
          className="pointer-events-none absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/4 opacity-60 lg:opacity-80"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 65%)' }}
        />

        {/* 3D Frequency Visualizer */}
        <Scene3D />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-32 sm:px-6 pointer-events-none lg:grid-cols-2 lg:items-center lg:gap-8 lg:pb-0 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 pointer-events-none"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-7 bg-purple/40 flex-shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Delhi's Creative Space
              </span>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.03] tracking-tight text-primary sm:text-6xl lg:text-[4.5rem]">
              Find Your <br />
              <span className="text-gradient-brand">Frequency.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              A recording space for artists who want to sound better, perform better, and actually release their music.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 pointer-events-auto">
              <GradientButton href={WHATSAPP_BOOK} external>Book a Session</GradientButton>
              <GradientButton to="/experience" variant="outline">Explore the Room</GradientButton>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-purple/20 pt-8">
              {[
                { value: '50+', label: 'Artists' },
                { value: '300+', label: 'Sessions' },
                { value: 'Delhi', label: 'Based in' }
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                >
                  <p className="font-display text-2xl font-bold text-gradient-brand">{s.value}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-muted">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="hidden min-h-[500px] pointer-events-none lg:block" aria-hidden="true" />
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="relative overflow-hidden border-t border-purple/10 bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold">More than a studio.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { title: 'The Experience', desc: 'See how we build sessions around your sound.', link: '/experience' },
              { title: 'The Artists', desc: 'Meet the creators who record here.', link: '/artists' },
              { title: 'Artist Plan', desc: 'Consistent access for dedicated artists.', link: '/membership' }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="glass glass-hover flex flex-col items-start rounded-2xl p-8"
              >
                <h3 className="mb-3 font-display text-xl font-semibold">{card.title}</h3>
                <p className="mb-8 text-sm text-muted">{card.desc}</p>
                <div className="mt-auto">
                  <GradientButton to={card.link} variant="outline" className="!px-4 !py-2 !text-xs">Explore</GradientButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini pre-footer CTA */}
      <section className="relative overflow-hidden border-t border-purple/10 bg-base py-28 sm:py-36">
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-4xl font-bold leading-[1.07] tracking-tight text-primary sm:text-5xl">
              Your next track deserves{' '}
              <span className="text-gradient-brand">a real room.</span>
            </h2>
            <p className="mt-6 text-lg text-muted">
              Book a session on WhatsApp or drop us a DM on {INSTAGRAM_HANDLE}.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <GradientButton href={WHATSAPP_BOOK} external>Book a Session</GradientButton>
              <GradientButton href={INSTAGRAM_URL} external variant="outline">
                <Instagram size={16} /> Instagram
              </GradientButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
