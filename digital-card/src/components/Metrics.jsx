import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const ease = [0.22, 1, 0.36, 1]

const STATS = [
  { end: 20,  suffix: '+',  label: 'Projects'   },
  { end: 30,  suffix: '+',  label: 'Clients'    },
  { end: 18,  suffix: '',   label: 'Automations'  },
  { end: 13,   suffix: 'yr', label: 'Experience' },
]

export default function Metrics() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="metrics" className="py-20 md:py-32 px-6 overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(({ end, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              className="flex flex-col items-center group"
            >
              <div className="relative mb-6">
                {/* Decorative gold ring */}
                <motion.div 
                  initial={{ rotate: 0 }}
                  animate={inView ? { rotate: 360 } : {}}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-4 border border-gold/10 rounded-full group-hover:border-gold/30 transition-luxury"
                />
                
                <div className="text-4xl md:text-6xl font-black text-white group-hover:text-gold transition-luxury relative z-10">
                  {inView ? (
                    <CountUp end={end} duration={2.5} separator="," decimals={0} />
                  ) : '0'}
                  <span className="text-gold text-gold-glow">{suffix}</span>
                </div>
              </div>
              
              <div className="h-px w-12 bg-gold/20 mb-4 group-hover:w-20 transition-luxury" />
              
              <p className="text-slate-400 text-xs md:text-sm tracking-[0.4em] uppercase font-bold text-center group-hover:text-slate-200 transition-luxury">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
