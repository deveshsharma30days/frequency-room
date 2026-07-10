import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import GradientButton from '../components/GradientButton'
import { WHATSAPP_ARTIST_PLAN } from '../utils/constants'

const artistPlanFeatures = [
  'Priority booking',
  'Recording access',
  'Mix and master support',
  'Saved vocal preset for consistent sound',
  'Artist guidance',
  'Community access',
  'Fair-use booking system',
]

export default function Membership() {
  return (
    <>
      <PageHero
        label="The Artist Plan"
        title={
          <>
            Consistency sounds <span className="text-gradient">different.</span>
          </>
        }
        description="For artists who are serious about showing up regularly. Stop worrying about hourly rates and start focusing on your sound."
      />
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-white/10 glass p-8 sm:p-12 lg:p-16"
          >
            <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="h-px w-6 bg-white/40 flex-shrink-0" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Membership</p>
                </div>
                <h2 className="font-display text-4xl font-bold leading-[1.07] text-primary sm:text-5xl">
                  The Artist Plan
                </h2>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold text-gradient">₹2,000</span>
                  <span className="text-muted">/ month</span>
                </div>
                <p className="mt-4 text-muted">A consistent creative home for dedicated artists.</p>
              </div>

              <div>
                <ul className="space-y-4">
                  {artistPlanFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-muted">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/10">
                        <Check size={11} className="text-primary" strokeWidth={2.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-xs leading-relaxed text-muted/60">Monthly access is subject to studio availability and fair-use booking guidelines.</p>
                <div className="mt-8">
                  <GradientButton href={WHATSAPP_ARTIST_PLAN} external>Apply for Membership</GradientButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
