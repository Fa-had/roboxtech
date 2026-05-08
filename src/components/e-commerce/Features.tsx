'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { CircuitBoard, Cpu, Radio, Gauge } from 'lucide-react'

const features = [
  {
    icon: <CircuitBoard className="w-6 h-6" />,
    title: 'FREE_SHIP',
    desc: 'On all orders > $50 within the continental US',
    code: '0x4C2F',
    color: 'text-cyan-400',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: 'SECURE_PAY',
    desc: 'Encrypted at 256-bit AES standard',
    code: '0xA7D3',
    color: 'text-amber-400',
  },
  {
    icon: <Radio className="w-6 h-6" />,
    title: '24/7_SUPPORT',
    desc: 'Dedicated support channels always open',
    code: '0xE91B',
    color: 'text-green-400',
  },
  {
    icon: <Gauge className="w-6 h-6" />,
    title: 'QUALITY_GRNT',
    desc: '1-year warranty on all premium products',
    code: '0x5F8C',
    color: 'text-cyan-400',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
} satisfies Variants

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
} satisfies Variants

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-[#0d0e12]">
      {/* Background layer */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded border border-cyan-500/20 bg-cyan-500/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em]">SYS.FEATURES // v2.1</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-mono">
            <span className="text-gray-500">&lt;</span>
            <span className="text-white"> CORE </span>
            <span className="bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">SPECIFICATIONS</span>
            <span className="text-gray-500"> /&gt;</span>
          </h2>
          <p className="text-gray-600 font-mono text-sm mt-4 max-w-xl mx-auto">
            /* Engineered for reliability. Built for performance. */
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group relative bg-[#0a0b0e] border border-gray-800/60 hover:border-cyan-500/40 rounded-lg p-6 transition-all duration-500 cursor-default overflow-hidden"
            >
              {/* Background hover glow */}
              <div className="absolute -inset-2 bg-gradient-to-br from-cyan-500/5 to-amber-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

              {/* Top bar with code */}
              <div className="relative z-10 flex justify-between items-start mb-6">
                <div className={`p-2.5 rounded border border-gray-800 group-hover:border-current ${feature.color}`}>
                  {feature.icon}
                </div>
                <span className="text-[10px] font-mono text-gray-700 group-hover:text-gray-500 transition-colors">
                  {feature.code}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-sm font-mono text-white mb-2 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 font-mono leading-relaxed">
                  {feature.desc}
                </p>
              </div>

              {/* Bottom indicator bar */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundSize: '200% 100%' }}
                animate={{ backgroundPosition: ['0% 0%', '200% 0%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
