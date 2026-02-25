import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function RippleButton({
  variant = 'primary',
  onClick,
  href,
  children,
  className = '',
  style = {},
  target,
  rel,
  ...rest
}) {
  const rippleRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const { left, top, width, height } = rippleRef.current.getBoundingClientRect()
    const x = clientX - (left + width / 2)
    const y = clientY - (top + height / 2)
    setPosition({ x: x * 0.2, y: y * 0.2 })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const triggerRipple = (e) => {
    const btn = rippleRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const ripple = document.createElement('span')
    ripple.style.cssText = `
      position: absolute;
      left: ${x}px; top: ${y}px;
      width: 6px; height: 6px;
      border-radius: 50%;
      pointer-events: none;
      transform: translate(-50%, -50%) scale(0);
      background: ${variant === 'primary' ? 'rgba(7,19,37,0.4)' : 'rgba(212,175,55,0.3)'};
      animation: rippleExpand 800ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    `
    btn.appendChild(ripple)
    setTimeout(() => ripple.remove(), 800)
    if (onClick) onClick(e)
  }

  const baseClasses = 'relative overflow-hidden inline-flex items-center justify-center gap-2 font-bold rounded-xl text-xs tracking-[0.15em] uppercase select-none transition-luxury'

  const variantClasses = variant === 'primary'
    ? 'bg-gold text-deep-navy py-4 px-8 gold-glow-strong hover:bg-gold-light'
    : 'border border-gold/30 text-gold py-4 px-8 hover:border-gold hover:bg-gold/5'

  const Tag = href ? 'a' : 'button'

  return (
    <motion.div
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="w-full"
    >
      <Tag
        ref={rippleRef}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={triggerRipple}
        className={`${baseClasses} ${variantClasses} ${className} w-full`}
        {...rest}
      >
        <span className="relative z-10 flex items-center justify-center">
          {children}
        </span>
        
        {/* Subtle inner shine for primary */}
        {variant === 'primary' && (
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-luxury pointer-events-none" />
        )}
      </Tag>
    </motion.div>
  )
}
