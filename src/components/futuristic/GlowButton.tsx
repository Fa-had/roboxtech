'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

interface GlowButtonProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  className?: string
}

export function GlowButton({ children, size = 'md', onClick, className = '' }: GlowButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    })
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <motion.button
      ref={buttonRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-full font-medium
        transition-all duration-300
        ${sizeClasses[size]}
        ${className}
      `}
      style={{
        background: 'linear-gradient(135deg, #06b6d4, #d946ef)',
        boxShadow: isHovered
          ? `0 0 30px rgba(6, 182, 212, 0.4), 0 0 60px rgba(217, 70, 239, 0.2)`
          : `0 0 15px rgba(6, 182, 212, 0.2)`,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Ambient glow layer */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Edge glow */}
      <motion.div
        className="absolute -inset-[1px] rounded-full"
        style={{
          background: 'linear-gradient(135deg, #06b6d4, #d946ef)',
          zIndex: -1,
          opacity: isHovered ? 0.8 : 0.3,
          filter: 'blur(4px)',
        }}
        animate={{
          opacity: isHovered ? [0.5, 0.8, 0.5] : 0.3,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Particle bursts on hover */}
      {isHovered && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                background: i % 2 === 0 ? '#06b6d4' : '#d946ef',
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{
                scale: [0, 2, 0],
                opacity: [1, 0.5, 0],
                x: [0, (Math.random() - 0.5) * 100],
                y: [0, (Math.random() - 0.5) * 100],
              }}
              transition={{
                duration: 0.8 + Math.random() * 0.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </>
      )}

      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
