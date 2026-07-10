import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StudioPageBackground from './components/StudioPageBackground'
import Home from './pages/Home'
import Experience from './pages/Experience'
import Services from './pages/Services'
import Artists from './pages/Artists'
import Membership from './pages/Membership'
import StudioRules from './pages/StudioRules'
import About from './pages/About'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

const PageWrapper = ({ children }) => {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[calc(100vh-72px)] w-full flex-1"
    >
      {!isHome && <StudioPageBackground />}
      <div className="relative z-10 w-full flex-1">{children}</div>
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col bg-base overflow-x-hidden relative">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-[72px] flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/experience" element={<PageWrapper><Experience /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
            <Route path="/artists" element={<PageWrapper><Artists /></PageWrapper>} />
            <Route path="/membership" element={<PageWrapper><Membership /></PageWrapper>} />
            <Route path="/studio-rules" element={<PageWrapper><StudioRules /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
