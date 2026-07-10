import { motion } from 'framer-motion'
import { Mic, AudioWaveform, Sparkles, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import TimelineStep from '../components/TimelineStep'
import GradientButton from '../components/GradientButton'
import { WHATSAPP_BOOK } from '../utils/constants'

const experienceCards = [
  { icon: Mic,          title: 'Record Better',  text: 'Sessions built around your sound, not rushed hourly blocks. We take the time your track actually needs.' },
  { icon: AudioWaveform,title: 'Perform Better', text: 'Vocal direction, take-by-take feedback, and a room that helps you give your best performance.' },
  { icon: Sparkles,     title: 'Release Better', text: 'From rough vocal to something you can actually put out. Recording, polish, and honest release guidance.' },
]

const timelineSteps = [
  { step: '01', title: 'Tell Us Your Vibe',       text: "Whether it's a song, reel, hook, or full EP, just tell us what you're working on." },
  { step: '02', title: 'Book Your Slot',          text: 'Pick your session type and lock in your time.' },
  { step: '03', title: 'Record With Direction',   text: 'We help you find stronger takes, not just hit record and hope for the best.' },
  { step: '04', title: 'Leave With Progress',     text: 'You walk out with your files, clear next steps, and a better sense of where the track is going.' },
]

const spaceImages = [
  { src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80', label: 'Clean Setup', alt: 'Recording studio setup' },
  { src: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80', label: 'Artist First', alt: 'Music production setup' },
  { src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=80', label: 'Safe Creative Space', alt: 'Artist recording vocals' },
]

function ExperienceCard({ icon: Icon, title, text, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass glass-hover group relative rounded-2xl p-7 sm:p-8"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-primary transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20">
        <Icon size={22} strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <>
      <PageHero
        label="The Experience"
        title={
          <>
            Built for <span className="text-gradient">better takes.</span>
          </>
        }
        description="Most studios give you a mic and a clock. We give you a room where ideas turn into songs, weak takes turn into strong ones, and you leave knowing what to do next."
      />

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experienceCards.map((c, i) => (
              <ExperienceCard key={c.title} {...c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/5 bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading title="From idea to momentum." align="center" className="mx-auto mb-16" />
          <div className="grid gap-0 lg:grid-cols-4 lg:gap-10">
            {timelineSteps.map((s, i) => (
              <TimelineStep key={s.step} step={s.step} title={s.title} description={s.text} index={i} isLast={i === timelineSteps.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading
            title="Built for focus. Made for expression."
            description="Clean setup, good lighting, no chaos. Just the right energy to create."
            align="center"
            className="mx-auto mb-14"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {spaceImages.map((img, i) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10"
              >
                <img src={img.src} alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-700 will-change-transform group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base via-base/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-sm font-semibold text-primary">{img.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl font-bold">Ready to record?</h2>
          <div className="mt-8">
            <GradientButton href={WHATSAPP_BOOK} external>
              Book a Session
            </GradientButton>
          </div>
        </div>
      </section>
    </>
  )
}
