import { Link } from 'react-router-dom'
import { Instagram, MessageCircle } from 'lucide-react'
import { FOOTER_LINKS, INSTAGRAM_URL, INSTAGRAM_HANDLE, WHATSAPP_BOOK, PHONE_DISPLAY } from '../utils/constants'

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-card overflow-hidden">
        <div className="flex items-end gap-[2px] pb-[2px]">
          {[4, 8, 5, 11, 6].map((h, i) => (
            <div key={i} className="w-[2px] rounded-full bg-white/80" style={{ height: `${h}px` }} />
          ))}
        </div>
      </div>
      <div className="leading-none">
        <span className="font-display text-[13px] font-bold tracking-tight text-primary">FREQUENCY</span>
        <span className="block text-[9px] font-bold tracking-[0.2em] text-muted">ROOM</span>
      </div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-base">
      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/20 opacity-35" />
      {/* Ambient orb */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)' }} />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2">
            <Logo />
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-muted">
              Record better. Perform better. Release better.
            </p>
            <p className="mt-1.5 text-xs text-muted/50">For artists still finding their frequency.</p>
            <div className="mt-6 flex items-center gap-2.5">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted transition-all hover:border-white/25 hover:bg-white/10 hover:text-primary">
                <Instagram size={15} />
              </a>
              <a href={WHATSAPP_BOOK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted transition-all hover:border-white/25 hover:bg-white/10 hover:text-primary">
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted/60">Navigate</p>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-muted transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted/60">Connect</p>
            <ul className="space-y-3">
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary">
                  <Instagram size={14} />{INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_BOOK} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary">
                  <MessageCircle size={14} />{PHONE_DISPLAY}
                </a>
              </li>
            </ul>
            <div className="mt-7">
              <a href={WHATSAPP_BOOK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-base shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-all hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-[1.02]">
                Book a Session
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-muted/40 sm:flex-row">
          <span>© 2026 Frequency Room. All rights reserved.</span>
          <span className="text-muted/30">Delhi, India</span>
        </div>
      </div>
    </footer>
  )
}
