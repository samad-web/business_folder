import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#projects' },
  { label: 'Building', href: '#building' },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    /* Track scroll position for frosted glass effect */
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    /* Observe each section and update active link */
    const sections = LINKS.map(l => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const scrollTo = (e, href) => {
    // Rely on global App.jsx scroll handler for hash links
    // but handle UI state changes here
    setActive(href)
    setIsOpen(false)
  }

  return (
    <div className="hidden md:flex fixed top-6 left-0 right-0 z-50 px-6 justify-center">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        className={`glass-panel px-4 sm:px-6 py-3 rounded-[2rem] transition-all duration-500 w-full max-w-4xl flex items-center justify-between ${
          scrolled ? 'gold-glow bg-[#071325] md:bg-deep-navy/80' : 'bg-[#071325] md:bg-transparent'
        }`}
      >
        {/* Logo / Name */}
        <a
          href="#hero"
          onClick={e => scrollTo(e, '#hero')}
          className="flex items-center gap-2 group no-underline"
        >
          <img 
            src="/favicon.png" 
            alt="Sirah Digital" 
            className="w-8 h-8 object-contain transition-luxury group-hover:scale-110"
          />
          <div className="flex flex-col">
            <span className="text-white font-black tracking-tighter text-lg leading-none transition-luxury group-hover:text-gold">SIRAH</span>
            <span className="text-gold font-bold tracking-[0.3em] text-[7px] leading-none transition-luxury group-hover:text-white">DIGITAL</span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-4">
          {LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={e => scrollTo(e, href)}
              className={`relative text-[10px] tracking-[0.2em] uppercase font-semibold transition-luxury px-3 py-2 rounded-full ${
                active === href ? 'text-gold' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {label}
              {active === href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 bg-gold/5 border border-gold/20 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gold p-2 hover:bg-gold/10 rounded-xl transition-colors bg-white/5 border border-white/10"
          aria-label="Toggle menu"
          style={{ minHeight: '44px', minWidth: '44px' }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-full left-0 right-0 mt-4 mx-2 glass-panel rounded-3xl overflow-hidden md:hidden p-3 flex flex-col gap-2 border-gold/20 bg-[#071325] shadow-2xl"
            >
              {LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={e => scrollTo(e, href)}
                  className={`px-6 py-4 rounded-2xl text-[12px] tracking-[0.25em] font-bold uppercase transition-all flex items-center min-h-[56px] ${
                    active === href 
                      ? 'bg-gold text-deep-navy shadow-[0_0_20px_rgba(212,175,55,0.3)]' 
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  )
}
