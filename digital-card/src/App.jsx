import { useEffect } from 'react'
import './index.css'
import GeometricBackground from './components/GeometricBackground'
import SparklesCore from './components/SparklesCore'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import CurrentlyBuilding from './components/CurrentlyBuilding'
import Metrics from './components/Metrics'
import Contact from './components/Contact'
import StickyCTA from './components/StickyCTA'

export default function App() {
  useEffect(() => {
    const handleHashClick = (e) => {
      const link = e.target.closest('a')
      if (!link) return
      
      const href = link.getAttribute('href')
      if (href && href.startsWith('#') && href.length > 1) {
        const targetEl = document.querySelector(href)
        if (targetEl) {
          e.preventDefault()
          const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 80
          window.scrollTo({
            top,
            behavior: 'smooth'
          })
          // Update URL without jump
          window.history.pushState(null, null, href)
        }
      }
    }

    window.addEventListener('click', handleHashClick)
    return () => window.removeEventListener('click', handleHashClick)
  }, [])

  return (
    <div className="min-h-screen relative bg-deep-navy text-slate-100 overflow-x-hidden selection:bg-gold/30 selection:text-gold-light">
      {/* z-0: background layer */}
      <GeometricBackground />
      {/* Global sparkles — fixed so they cover the full page on scroll */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1.4}
          particleDensity={50}
          className="w-full h-full"
          particleColor="#D4AF37"
          speed={1.2}
        />
      </div>
      {/* Navbar — hidden on mobile, visible md+ */}
      <Navbar />
      {/* z-10: all page content sits above background */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Projects />
        <CurrentlyBuilding />
        <Metrics />
        <Contact />
      </div>{/* end z-10 content wrapper */}
      {/* Sticky CTA — mobile only */}
      <StickyCTA />
      {/* Bottom padding so content isn't hidden behind sticky bar on mobile */}
      <div className="md:hidden h-24" />
    </div>
  )
}
