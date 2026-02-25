import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.556 4.123 1.527 5.855L.057 23.886a.5.5 0 0 0 .613.612l6.098-1.597A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.694-.5-5.25-1.373l-.376-.214-3.896 1.02 1.035-3.785-.232-.378A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  )
}

/*
  Pulse glow keyframes:
  Every ~6s: briefly intensifies the gold glow on the primary CTA,
  then returns to resting state. Calm, subtle, not distracting.
*/
const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 16px rgba(212,175,55,0.28)',
      '0 0 32px rgba(212,175,55,0.58)',
      '0 0 16px rgba(212,175,55,0.28)',
    ],
  },
  transition: {
    duration: 1.4,
    repeat: Infinity,
    repeatDelay: 5,
    ease: 'easeInOut',
  },
}

export default function StickyCTA() {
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
    <div
      className="md:hidden fixed bottom-6 left-6 right-6 z-50 pointer-events-none"
    >
      <div className="flex items-center gap-3 p-3 bg-deep-navy/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl pointer-events-auto">
        {/* WhatsApp */}
        <motion.a
          href="https://wa.me/919789961631"
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.94 }}
          className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-[#25D366] hover:bg-white/10 transition-colors"
          aria-label="WhatsApp"
        >
          <WhatsAppIcon />
        </motion.a>

        {/* LinkedIn */}
        <motion.a
          href="https://www.linkedin.com/in/iammohamedriyaz/"
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.94 }}
          className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-[#0A66C2] hover:bg-white/10 transition-colors"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </motion.a>

        {/* Instagram */}
        <motion.a
          href="https://www.instagram.com/sirah_digital?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.94 }}
          className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-[#E4405F] hover:bg-white/10 transition-colors"
          aria-label="Instagram"
        >
          <InstagramIcon />
        </motion.a>

        {/* Save Contact – primary with periodic pulse glow */}
        <motion.button
          onClick={handleSaveContact}
          {...pulseGlow}
          whileTap={{ scale: 0.96 }}
          className="flex-1 flex items-center justify-center gap-2 bg-gold text-deep-navy font-bold py-3.5 rounded-2xl text-sm shadow-lg shadow-gold/20"
        >
          <Download size={15} strokeWidth={2.5} />
          Save Contact
        </motion.button>
      </div>
    </div>
  )
}
