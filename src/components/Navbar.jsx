import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import GradientButton from './GradientButton'
import { NAV_LINKS, WHATSAPP_BOOK } from '../utils/constants'

function Logo() {
  return (
    <motion.div
      className="flex items-center gap-3"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <div className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-card overflow-hidden">
        <div className="flex items-end gap-[2px] pb-[2px]">
          {[4, 8, 5, 11, 6].map((h, i) => (
            <motion.div
              key={i}
              className="w-[2px] rounded-full bg-gradient-brand"
              style={{ height: `${h}px` }}
              animate={{ height: [`${h}px`, `${h + 4}px`, `${h}px`] }}
              transition={{
                duration: 1.1 + i * 0.15,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      </div>
      <div className="leading-none">
        <span className="font-display text-[13px] font-bold tracking-tight text-primary">
          FREQUENCY
        </span>
        <span className="block text-[9px] font-semibold tracking-[0.28em] text-muted">
          ROOM
        </span>
      </div>
    </motion.div>
  )
}

function NavLink({ link, isActive, onClick }) {
  const baseClass = 'relative px-2 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200'

  return (
    <Link to={link.href} onClick={onClick} className={`group ${baseClass}`}>
      <span className={isActive ? 'text-primary' : 'text-muted hover:text-primary transition-colors'}>
        {link.label}
      </span>
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-1 left-2 right-2 h-px bg-purple"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  )
}

const menuVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
}

const itemVariants = {
  closed: { opacity: 0, x: -10 },
  open: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(latest > 30)
    if (latest > 120 && latest > prev && !open) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  useEffect(() => {
    setOpen(false)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open, location.pathname])

  const isLinkActive = (link) => location.pathname === link.href

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${
            scrolled || open
              ? 'border-white/10 bg-surface/80 shadow-lg backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <Link to="/" className="relative z-50" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink link={link} isActive={isLinkActive(link)} />
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <GradientButton href={WHATSAPP_BOOK} external className="!px-5 !py-2 !text-[12px] !rounded-full">
              Book a Session
            </GradientButton>
          </div>

          <motion.button
            type="button"
            onClick={() => setOpen(!open)}
            className="relative z-50 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-card/60 text-primary lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            whileTap={{ scale: 0.92 }}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={17} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={17} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-base/80 backdrop-blur-md lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="absolute left-4 right-4 top-[80px] overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.ul variants={menuVariants} initial="closed" animate="open" exit="closed" className="flex flex-col p-4">
                {NAV_LINKS.map((link) => (
                  <motion.li key={link.label} variants={itemVariants}>
                    <Link
                      to={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-2xl px-4 py-3.5 text-[15px] font-medium text-muted transition-colors hover:bg-white/5 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li variants={itemVariants} className="mt-4 pt-4 border-t border-white/10">
                  <GradientButton href={WHATSAPP_BOOK} external className="w-full !py-3 !rounded-2xl">
                    Book a Session
                  </GradientButton>
                </motion.li>
              </motion.ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
