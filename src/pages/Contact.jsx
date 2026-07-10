import { useState } from 'react'
import toast from 'react-hot-toast'
import { Instagram, MapPin, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import GradientButton from '../components/GradientButton'
import {
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  WHATSAPP_BOOK,
  PHONE_DISPLAY,
} from '../utils/constants'

const recordingOptions = ['Song', 'Reel', 'Hook', 'EP', 'Album', 'Other']

const contactInfo = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: PHONE_DISPLAY,
    href: WHATSAPP_BOOK,
    external: true,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
    external: true,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Delhi, India',
    note: 'Exact address shared after booking.',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    instagram: '',
    phone: '',
    recording: 'Song',
    date: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    toast.success("Your message has been received. We'll get back to you soon.")
    setForm({ name: '', instagram: '', phone: '', recording: 'Song', date: '', message: '' })
  }

  const inputBase =
    'w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-primary placeholder:text-muted/40 transition-all duration-200 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 hover:border-white/20'

  const labelClass = 'mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-muted'

  return (
    <>
      <PageHero
        label="Contact"
        title="Let's make something."
        description="Tell us what you want to record and we'll help you pick the right session."
      />

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-5 lg:col-span-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="instagram" className={labelClass}>Instagram Handle</label>
                  <input
                    id="instagram"
                    name="instagram"
                    type="text"
                    value={form.instagram}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="@yourhandle"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className={inputBase}
                    placeholder="+91"
                  />
                </div>
                <div>
                  <label htmlFor="recording" className={labelClass}>What are you recording?</label>
                  <select
                    id="recording"
                    name="recording"
                    value={form.recording}
                    onChange={handleChange}
                    className={inputBase}
                  >
                    {recordingOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-card">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="date" className={labelClass}>Preferred Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputBase} resize-none`}
                  placeholder="Tell us about your project..."
                />
              </div>

              <GradientButton type="submit">Send Message</GradientButton>
            </motion.form>

            {/* Sidebar */}
            <motion.div
              className="space-y-5 lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* WhatsApp CTA card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 glass bg-card p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-white/40 opacity-70" />
                <p className="font-display text-[15px] font-semibold text-primary">Quick Contact</p>
                <p className="mt-2 text-sm text-muted">
                  Fastest way to reach us. Message on WhatsApp and we'll sort out your slot.
                </p>
                <div className="mt-5">
                  <GradientButton href={WHATSAPP_BOOK} external className="w-full">
                    Message on WhatsApp
                  </GradientButton>
                </div>
              </div>

              {/* Contact info */}
              <div className="glass rounded-2xl p-6 border border-white/10">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  Contact Info
                </p>
                <ul className="space-y-5">
                  {contactInfo.map((info) => (
                    <li key={info.label} className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-primary">
                        <info.icon size={16} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-muted/70">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            target={info.external ? '_blank' : undefined}
                            rel={info.external ? 'noopener noreferrer' : undefined}
                            className="mt-0.5 block text-sm text-primary transition-colors hover:text-muted"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm text-primary">{info.value}</p>
                        )}
                        {info.note && (
                          <p className="mt-0.5 text-xs text-muted/60">{info.note}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
