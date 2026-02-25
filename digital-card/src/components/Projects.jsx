import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowUpRight } from 'lucide-react'
import TiltCard from './TiltCard'

const PROJECTS = [
  { name: 'Sheizen Wellness',  stack: 'React · Node.js · PostgreSQL · Gemini · tailwindcss · Vite',  outcome: 'Helped in managing wellness operations efficiently', link: 'https://sheizenwellness.com/' },
  { name: 'A1 Sivakasi Crackers',    stack: 'Vite · Node.js · React · n8n · Supabase',      outcome: 'Helped in Automating repetitive tasks and Simplified workflows',   link: 'https://a1sivakasicrackers.com/' },
  { name: 'Al-Shifa Ayush',   stack: 'Vite · React · Redis · Node.js · Prisma · Supabase',   outcome: 'Reduced Dependency on the Admin and improved management',        link: 'https://alshifaayush.com/' },
  { name: 'Combo Dress',    stack: 'React · Node.js · PostgreSQL · Vite',   outcome: 'Reduced labour and improved efficiency', link: 'https://combodress.com/' },
  { name: 'Fortune Innovate',  stack: 'Vite · React · Redis · Node.js · Prisma · Supabase Vite',       outcome: 'Built a Complete system from base to top with seamless integration',        link: 'https://www.fortuneinnovatives.com/' },
]

const ease = [0.22, 1, 0.36, 1]

function ProjectRow({ name, stack, outcome, link, index, inView }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })

  const arrowRotate = useTransform(springX, [-100, 100], [-30, 30])
  const arrowScale = useTransform(springY, [-100, 100], [0.9, 1.1])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    // Calculate distance from center to move the arrow subtly
    const x = (e.clientX - centerX) * 0.15
    const y = (e.clientY - centerY) * 0.15
    
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease, delay: index * 0.1 + 0.3 }}
    >
      <a 
        href={link} 
        target="_blank"
        rel="noopener noreferrer"
        className="block group no-underline text-white"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <TiltCard className="p-8 md:p-12 cursor-pointer relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 h-full relative z-10">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-gold transition-luxury">
                  {name}
                </h3>
                <div className="h-px flex-1 bg-gold/10 hidden md:block" />
              </div>
              <p className="text-gold/60 text-xs font-mono mb-6 tracking-wider uppercase">{stack}</p>
              <p className="text-slate-300 text-lg leading-relaxed max-w-2xl font-medium">
                {outcome}
              </p>
            </div>
            
            <div className="flex-shrink-0">
              <motion.div
                style={{ x: springX, y: springY, rotate: arrowRotate, scale: arrowScale }}
                className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-deep-navy transition-luxury shadow-[0_0_20px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] relative"
              >
                <ArrowUpRight size={28} strokeWidth={1.5} className="group-hover:rotate-45 transition-transform duration-500" />
                {/* Subtle spinning decorative ring */}
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold/20 group-hover:border-t-deep-navy/40 animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
          </div>
        </TiltCard>
      </a>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="py-20 md:py-32 px-6">
      <div ref={ref} className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease }}
              className="text-[10px] uppercase text-gold font-bold mb-4 tracking-[0.4em]"
            >
              The Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="text-3xl sm:text-5xl font-extrabold text-white leading-tight"
            >
              Recent <span className="text-gold">Ventures</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-slate-500 text-xs font-mono uppercase tracking-widest hidden md:block"
          >
            [ Archive 2024-2026 ]
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectRow key={project.name} {...project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
