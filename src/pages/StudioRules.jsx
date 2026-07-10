import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import GradientButton from '../components/GradientButton'
import { WHATSAPP_BOOK } from '../utils/constants'

const ruleSections = [
  {
    number: '01',
    title: 'Time & Booking',
    items: [
      'Your slot covers setup and export time.',
      'Session starts and ends on the booked time.',
      'Running late? We can\'t extend your slot.',
      '15+ minutes late and your session may get cut short or cancelled.',
    ],
  },
  {
    number: '02',
    title: 'Payment Policy',
    items: [
      'Full payment before we export your files.',
      'No credit or pay-later.',
      'Cancel within 6 hours of your slot? No refund.',
    ],
  },
  {
    number: '03',
    title: 'Space Etiquette',
    items: [
      'No shoes inside.',
      'Water allowed, but no open drinks near equipment.',
      'No smoking inside recording area.',
    ],
  },
  {
    number: '04',
    title: 'People Limit',
    items: [
      'Maximum 3 people inside recording space.',
      'Extra people create distractions.',
    ],
  },
  {
    number: '05',
    title: 'File Responsibility',
    items: [
      'Raw files are shared after session.',
      'Studio is not responsible after 48 hours.',
      'Artists should back up files on drive or cloud.',
    ],
  },
  {
    number: '06',
    title: 'Respect the Creative Space',
    items: [
      'No shouting, arguments, harassment, or disrespect.',
      'Keep energy positive and collaborative.',
    ],
  },
  {
    number: '07',
    title: 'Damage Policy',
    items: [
      'Any physical damage to equipment or décor is client responsibility.',
    ],
  },
]

export default function StudioRules() {
  return (
    <>
      <PageHero
        label="Studio Rules"
        title="Studio rules that keep the vibe right."
        description="Everything you need to know before you walk in."
      />

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="space-y-4">
            {ruleSections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="glass glass-hover group rounded-2xl p-7 sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="shrink-0 font-display text-4xl font-bold leading-none text-white/[0.05] transition-colors duration-300 group-hover:text-white/[0.08]">
                    {section.number}
                  </span>
                  <div className="flex-1 pt-0.5">
                    <h2 className="font-display text-lg font-semibold text-primary">
                      {section.title}
                    </h2>
                    <ul className="mt-4 space-y-2.5">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-muted">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white/40" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 glass p-8 text-center sm:p-12"
          >
            <div className="relative">
              <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
                Ready to create?
              </h2>
              <p className="mt-3 text-sm text-muted">
                You know the rules. Now let's make something.
              </p>
              <div className="mt-7">
                <GradientButton href={WHATSAPP_BOOK} external>
                  Book Your Session
                </GradientButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
