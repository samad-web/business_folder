import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Code2, Layers, Zap, ShieldCheck, LineChart, Bot
} from 'lucide-react'
import TiltCard from './TiltCard'

const SERVICES = [
  { icon: Code2,       title: 'AI Business Automation',   desc: 'Let AI handle your repetitive tasks so you can focus on growing your business. We automate everything from data entry to complex workflows.' },
  { icon: Layers,      title: 'CRM & Workflow Automation',      desc: 'Turn your CRM into a powerful sales machine. Automatically follow up with leads, track deals, and close more sales.' },
  { icon: Bot,         title: 'AI Chatbot Development',            desc: 'Never miss a customer inquiry again. Our AI chatbots answer questions, qualify leads, and book appointments 24/7.' },
  { icon: Zap,         title: 'WhatsApp, Email & SMS Automation',  desc: 'Reach customers on their favorite channels. Automated messages that feel personal and drive action.' },
  { icon: ShieldCheck, title: 'Appointment & Lead Management',     desc: 'Fill your calendar automatically. Smart booking systems that schedule appointments and manage leads without manual work.' },
  { icon: LineChart,   title: 'Custom AI Integrations', desc: 'Custom dashboards and monitoring for data-driven decisions.' },
]

const ease = [0.22, 1, 0.36, 1]

// Smooth spring-like ease-out for the card sweep
const cardEase = [0.16, 1, 0.3, 1]

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 64,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: cardEase,
    },
  },
}

export default function Services() {
  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const { ref: gridRef,   inView: gridInView   } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="services" className="py-20 md:py-32 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">

        {/* ── Section header ─────────────────────────────────────── */}
        <div ref={headerRef} className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, ease }}
            className="text-[10px] uppercase text-gold font-bold mb-4"
          >
            Engineering Mastery
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white mb-6"
          >
            Services <span className="text-gold">&amp;</span> Solutions
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={headerInView ? { width: '80px' } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gold mx-auto rounded-full"
          />
        </div>

        {/* ── Cards grid — staggered bottom-to-top sweep ──────────── */}
        <motion.div
          ref={gridRef}
          variants={gridVariants}
          initial="hidden"
          animate={gridInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              style={{ willChange: 'transform, opacity' }}
            >
              <TiltCard className="p-8 h-full group">
                <div className="flex flex-col gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold/5 border border-gold/10 flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold/30 transition-luxury shadow-[0_0_20px_rgba(212,175,55,0.05)]">
                    <Icon size={28} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-3 tracking-tight group-hover:text-gold transition-luxury">{title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed font-medium">{desc}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
