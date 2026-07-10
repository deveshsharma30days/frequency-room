import { motion } from 'framer-motion'
import { Music, Clock, Disc3, Crown } from 'lucide-react'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import GradientButton from '../components/GradientButton'
import {
  WHATSAPP_FIRST_TAKE,
  WHATSAPP_RECORDING,
  WHATSAPP_RELEASE_READY,
  WHATSAPP_ARTIST_PLAN,
  WHATSAPP_BOOK,
} from '../utils/constants'

const pricingPlans = [
  {
    icon: Music,
    title: 'First Take Session',
    price: '₹199',
    duration: '20 minutes',
    description: 'Perfect for testing ideas, hooks, and reels.',
    includes: [
      'Song idea test',
      'Hook or reel recording',
      'Headphone test',
      'Quick vocal check',
    ],
    ctaLabel: 'Book First Take',
    ctaHref: WHATSAPP_FIRST_TAKE,
  },
  {
    icon: Clock,
    title: 'Standard Recording',
    price: '₹499',
    duration: 'hour',
    description: 'Full recording session with file export.',
    includes: [
      'Recording session',
      'Basic take selection',
      'File export',
    ],
    ctaLabel: 'Book Recording',
    ctaHref: WHATSAPP_RECORDING,
  },
  {
    icon: Disc3,
    title: 'Release Ready Session',
    price: '₹999',
    description: 'Everything you need to move toward release.',
    includes: [
      'Recording',
      'Rough mix',
      'Vocal polish',
      'Artist guidance',
    ],
    ctaLabel: 'Book Release Ready',
    ctaHref: WHATSAPP_RELEASE_READY,
    featured: true,
  },
  {
    icon: Crown,
    title: 'Artist Plan',
    price: '₹2,000',
    duration: 'month',
    description: 'For artists committed to consistent progress.',
    includes: [
      'Priority booking',
      'Saved vocal preset',
      'Mix/master support',
      'Artist guidance',
      'Community access',
    ],
    ctaLabel: 'Join Artist Plan',
    ctaHref: WHATSAPP_ARTIST_PLAN,
  },
]

export default function Services() {
  return (
    <>
      <PageHero
        label="Services & Pricing"
        title="Choose your session."
        description="Testing an idea or prepping a release? There's a session here that fits."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {pricingPlans.map((plan, i) => (
              <ServiceCard key={plan.title} {...plan} index={i} />
            ))}
          </div>

          {/* Custom pricing note */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[15px] font-semibold text-primary">
                  Working on something bigger?
                </p>
                <p className="mt-1 text-sm text-muted">
                  EPs, albums, and custom projects — reach out and we'll sort something out.
                </p>
              </div>
              <GradientButton href={WHATSAPP_BOOK} external variant="outline" className="shrink-0">
                Talk to us
              </GradientButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
