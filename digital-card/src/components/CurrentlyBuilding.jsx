import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import TiltCard from './TiltCard'

const ease = [0.22, 1, 0.36, 1]

const ITEMS = [
  {
    title: 'Landing Page Building Agent',
    desc: 'A smart Landing Page Builder that generates landing page based on the provided content.',
    live: true,
  },
  {
    title: 'OM Shuba Agencies',
    desc: 'A complete system that integrates the owner with the owner and the telecaller and improve the customer retention with Automation.',
    live: true,
  },
  {
    title: 'Royal Pharmacy',
    desc: 'A comprehensive pharmacy management system that streamlines operations and enhances customer experience through an ecosystem of integrated tools and application.',
    live: false,
  },
]

export default function CurrentlyBuilding() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="building" className="py-20 md:py-32 px-6 relative">
      <div ref={ref} className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-12 md:mb-16">
          <div className="flex-1 h-px bg-gold/20" />
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-[10px] uppercase text-gold font-bold mb-2 tracking-[0.5em]"
            >
              The Laboratory
            </motion.p>
            <motion.h2
              className="text-3xl sm:text-5xl font-black text-white italic"
            >
              R&amp;D <span className="text-gold text-gold-glow">Pipeline</span>
            </motion.h2>
          </div>
          <div className="flex-1 h-px bg-gold/20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ITEMS.map(({ title, desc, live }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, ease, delay: i * 0.15 + 0.3 }}
              className="group"
            >
              <TiltCard className="p-8 h-full bg-deep-navy/40 border border-gold/10 hover:border-gold/40 transition-luxury">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-8">
                    {live ? (
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
                        </span>
                        <span className="text-[9px] text-gold tracking-[0.3em] font-black uppercase">Active</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-slate-700" />
                        <span className="text-[9px] text-slate-500 tracking-[0.3em] font-black uppercase">Deep Focus</span>
                      </div>
                    )}
                    <span className="text-slate-800 font-mono text-[10px] group-hover:text-gold/20 transition-luxury">0{i+1}</span>
                  </div>
                  
                  <h3 className="text-white font-bold text-lg mb-4 tracking-tight group-hover:text-gold transition-luxury">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium mb-8 flex-1">{desc}</p>
                  
                  <div className="h-0.5 w-0 bg-gold group-hover:w-full transition-luxury duration-700" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
