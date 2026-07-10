import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import FrequencyDial from '../components/FrequencyDial'
import SectionHeading from '../components/SectionHeading'
import GradientButton from '../components/GradientButton'
import { WHATSAPP_BOOK } from '../utils/constants'

const standards = [
  { title: 'Clean Setup',             description: 'A focused environment with professional gear and zero clutter.' },
  { title: 'Respectful Environment',  description: 'A safe space where every artist feels heard and supported.' },
  { title: 'Active Producer Guidance',description: 'Real direction during takes, not just someone sitting behind the desk.' },
  { title: 'Artist Relationships',    description: 'We invest in your growth, not just one-time bookings.' },
]

const visionTimeline = [
  { phase: 'Now',     title: 'Studio Sessions',         description: 'Professional recording for independent artists.' },
  { phase: 'Growing', title: 'Artist Community',        description: 'A network of creators building together.' },
  { phase: 'Next',    title: 'Open Mic / Showcase Nights', description: 'Live platforms for artists to be heard.' },
  { phase: 'Future',  title: 'Content Collaborations',  description: 'Music, video, and visual art in one space.' },
  { phase: 'Vision',  title: 'Music Releases',          description: 'Helping artists move from session to release.' },
]

export default function About() {
  return (
    <>
      <PageHero
        label="About"
        title="Built for artists who are still becoming."
        description="For the artist finding their sound, the rapper writing their first verse, the singer laying down their first hook, and anyone building something real."
        visual={<FrequencyDial />}
      />

      <section className="border-b border-white/5 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <SectionHeading
              title="Progress over perfection."
              description="Every session should leave you better than when you walked in. Better takes, more confidence, clearer direction."
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 glass"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/5 bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="The Frequency Room Standard" align="center" className="mx-auto mb-12" />
          <div className="grid gap-4 sm:grid-cols-2">
            {standards.map((item, i) => (
              <motion.div key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
                className="glass glass-hover group relative rounded-2xl p-7"
              >
                <div className="mb-4 h-[2px] w-8 overflow-hidden rounded-full bg-white/15">
                  <motion.div className="h-full rounded-full bg-white/50"
                    initial={{ scaleX: 0, transformOrigin: 'left' }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 + 0.3, ease: 'easeOut' }}
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/5 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading
            title="A room full of possibility."
            description="Artists, producers, photographers, videographers, and listeners. We're growing into something bigger than just a studio."
            align="center"
            className="mx-auto"
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <SectionHeading label="Future Vision" title="Where We're Headed" align="center" className="mx-auto mb-16" />
          <div className="relative space-y-0">
            {visionTimeline.map((item, i) => (
              <motion.div key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
                className="relative flex gap-6 pb-10"
              >
                {i < visionTimeline.length - 1 && (
                  <div className="absolute left-[15px] top-9 h-[calc(100%-8px)] w-px bg-gradient-to-b from-white/20 to-transparent" />
                )}
                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-card">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{item.phase}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-primary">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">Ready to be part of it?</h2>
            <p className="mt-3 text-muted">Book a session and start building something real.</p>
            <div className="mt-7"><GradientButton href={WHATSAPP_BOOK} external>Book a Session</GradientButton></div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
