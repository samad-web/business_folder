import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Instagram, Youtube } from 'lucide-react'
import RippleButton from './RippleButton'

const ease = [0.22, 1, 0.36, 1]

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.556 4.123 1.527 5.855L.057 23.886a.5.5 0 0 0 .613.612l6.098-1.597A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.694-.5-5.25-1.373l-.376-.214-3.896 1.02 1.035-3.785-.232-.378A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  )
}

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="contact" className="py-24 md:py-40 px-6 relative overflow-hidden">
      {/* Background glow for contact */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -z-10" />

      <div ref={ref} className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease }}
          className="mb-8 md:mb-12"
        >
          <motion.p
            initial={{ opacity: 0, tracking: '0.1em' }}
            animate={inView ? { opacity: 1, tracking: '0.5em' } : {}}
            transition={{ duration: 1.2, ease }}
            className="text-[10px] uppercase text-gold font-bold mb-4 md:mb-6"
          >
            Available for Global Ventures
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="text-4xl sm:text-7xl font-extrabold text-white mb-6 md:mb-8 tracking-tight"
          >
            Let's Build the <span className="text-gold text-gold-glow italic">Future</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="text-slate-400 text-lg sm:text-xl leading-relaxed mb-10 md:mb-16 max-w-2xl mx-auto font-medium"
          >
            Currently accepting high-impact projects and strategic partnerships for 2026.
          </motion.p>
        </motion.div>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.4 }}
          className="flex flex-col items-center gap-12"
        >
          <div className="w-full max-w-md">
            <RippleButton variant="primary" href="mailto:alex@monroe.dev" className="py-6 text-base tracking-[0.2em]">
              <Mail size={24} strokeWidth={1.5} className="mr-3" />
              Secure Connection
            </RippleButton>
          </div>

          {/* Social connections */}
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { href: 'https://www.linkedin.com/in/iammohamedriyaz/', icon: <LinkedInIcon />, label: 'LinkedIn' },
              { href: 'https://www.instagram.com/sirah_digital?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', icon: <Instagram size={18} />, label: 'Instagram' },
              { href: 'https://wa.me/919789961631', icon: <WhatsAppIcon />, label: 'WhatsApp' },
              { href: 'https://youtube.com/@sirahdigital', icon: <Youtube size={18} />, label: 'YouTube' },
            ].map(({ href, icon, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(212,175,55,0.5)', background: 'rgba(212,175,55,0.05)' }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 border border-gold/20 text-slate-300 py-4 px-8 rounded-2xl text-sm font-bold tracking-widest uppercase transition-luxury"
              >
                <span className="text-gold">{icon}</span>
                {label}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-32 pt-12 border-t border-gold/10"
        >
          <p className="text-slate-500 text-[10px] tracking-[0.3em] uppercase font-bold">
            © 2026 Sirah Digital <span className="mx-4 text-gold/30">|</span> All Rights Reserved
          </p>
        </motion.div>
      </div>
    </section>
  )
}
