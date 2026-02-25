import { Download, UserPlus } from 'lucide-react'
import { motion } from 'framer-motion'
import RippleButton from './RippleButton'
import heroImage from "../assets/Mohamed_Riyaz.jpeg";

const ease = [0.22, 1, 0.36, 1]

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export default function Hero() {
  const handleSaveContact = () => {
    const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:Alex Monroe\nORG:Full-Stack Engineer\nTEL:+1-555-000-0000\nEMAIL:alex@monroe.dev\nURL:https://monroe.dev\nEND:VCARD`
    const blob = new Blob([vcard], { type: 'text/vcard' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'alex-monroe.vcf'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-36 md:pt-24 pb-16 md:pb-28 text-center"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center z-10"
      >
        <motion.div variants={fadeUp} className="mb-4">
          <span className="px-4 py-1.5 rounded-full glass-panel text-gold border border-gold/30 text-[10px] tracking-widest font-bold uppercase shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            Product Architect & Founder
          </span>
        </motion.div>

        {/* Profile image */}
        <motion.div variants={fadeUp} className="mb-8 relative group">
          <motion.div
            className="w-36 h-36 rounded-full overflow-hidden mx-auto border-2 border-gold/30 p-1.5 transition-luxury group-hover:border-gold/60"
          >
            <div className="w-full h-full rounded-full overflow-hidden">
              <img
                src={heroImage}
                alt="Mohamed Riyaz"
                className="w-full h-full object-cover transition-luxury group-hover:scale-110 translate-y-[1px]"
              />
            </div>
          </motion.div>
          <span className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 rounded-full border-4 border-deep-navy shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
          
          {/* Subtle orb glow behind */}
          <div className="absolute -inset-4 rounded-full bg-gold/5 blur-2xl -z-10 group-hover:bg-gold/10 transition-luxury" />
        </motion.div>

        {/* Name with text glow */}
        <motion.h1 variants={fadeUp} className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight mb-5 leading-none">
          MOHAMED <span className="text-gold text-gold-glow">RIYAZ</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p variants={fadeUp} className="text-lg sm:text-xl text-slate-300 max-w-sm sm:max-w-xl leading-relaxed mb-10 font-medium">
          Automating high-craft digital experiences at the intersection of {' '}
          <span className="text-white border-b border-gold/40 pb-0.5">performance</span>
          {' '}and{' '}
          <span className="text-white border-b border-gold/40 pb-0.5">intelligent supremacy</span>.
        </motion.p>

        {/* CTAs with magnetic hover (via framer) */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-5 w-full max-w-xs sm:max-w-md">
          <RippleButton variant="primary" onClick={handleSaveContact}>
            <Download size={18} strokeWidth={2.5} className="mr-2" />
            <span className="tracking-wide">Acquire Contact</span>
          </RippleButton>
          <RippleButton 
            variant="outline" 
            href="#projects"
          >
            <UserPlus size={18} strokeWidth={2} className="mr-2" />
            <span className="tracking-wide">View Mastery</span>
          </RippleButton>
        </motion.div>

        {/* Hero Bottom - Scroll hint */}
        <motion.div variants={fadeUp} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          {/* <span className="tracking-[0.4em] uppercase text-slate-500 text-[9px] font-bold">Deploying Knowledge</span> */}
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-transparent via-gold/50 to-transparent mx-auto"
            animate={{ 
              scaleY: [0, 1, 0],
              y: [0, 5, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
