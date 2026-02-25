import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ease = [0.22, 1, 0.36, 1]

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="about" className="py-20 md:py-32 px-6 relative">
      <div ref={ref} className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease }}
          >
            <motion.p
              initial={{ opacity: 0, tracking: '0.1em' }}
              animate={inView ? { opacity: 1, tracking: '0.4em' } : {}}
              transition={{ duration: 1, ease }}
              className="text-[10px] uppercase text-gold font-bold mb-4 md:mb-6"
            >
              The Philosophy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold text-white mb-6 md:mb-8 leading-tight tracking-tight"
            >
              Excellence <br />
              Through <span className="text-gold">Precision.</span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              animate={inView ? { width: '60px' } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="h-1.5 bg-gold rounded-full mb-6 md:mb-8"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-xl text-slate-200 leading-relaxed font-medium">
              I am the founder of <span className="text-gold">Sirah Digital</span> and a Technical Architect with 13+ years of experience designing analytics, automation, and growth systems.
            </p>  
            <p className="text-lg text-slate-400 leading-relaxed">
              Having worked with global brands like <span className="text-gold">Procter & Gamble & Reckitt Bencksier</span> I have spent most of my career inside the systems that businesses depend on every day.
            </p>
            <p className="text-base text-slate-500 italic font-mono uppercase tracking-[0.1em]">
              "Mastery is not an accident. It is a commitment to excellence."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
