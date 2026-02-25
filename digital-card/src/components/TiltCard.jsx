import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/*
  TiltCard
  - Very minimal parallax tilt on mouse move (max ±6deg)
  - Subtle gold border shimmer on hover
  - Elevation shadow on hover
  - Static on mobile (no tilt)
  
  Props: children, className, style
*/

export default function TiltCard({ children, className = '', style = {} }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    
    setTilt({ 
      rotateX: ((y - cy) / cy) * -6, 
      rotateY: ((x - cx) / cx) * 6 
    })
    setSpotlight({ x, y })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
    setHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        scale: hovered ? 1.02 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
      className={`glass-panel rounded-3xl overflow-hidden transition-luxury ${hovered ? 'gold-glow' : ''} ${className}`}
    >
      {/* Spotlight Effect */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${spotlight.x}px ${spotlight.y}px, rgba(212,175,55,0.08), transparent 80%)`
        }}
      />
      
      {/* Shimmer Border */}
      <div 
        className="absolute inset-0 border border-gold/10 rounded-3xl pointer-events-none group-hover:border-gold/30 transition-luxury" 
      />
      
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  )
}
