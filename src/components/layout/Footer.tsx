'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import Link from 'next/link'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
} satisfies Variants

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
} satisfies Variants

export function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const currentYear = new Date().getFullYear()

  return (
    <footer ref={sectionRef} className="relative bg-[#0d0e12] border-t border-gray-800/50 pt-16 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded border border-cyan-500/30 bg-cyan-500/10 flex items-center justify-center">
                <span className="w-3 h-3 bg-cyan-500 rounded-sm" />
              </div>
              <div>
                <span className="text-sm font-mono font-bold text-white">ROBO<span className="text-cyan-400">X</span>TECH</span>
                <span className="text-[8px] font-mono text-gray-600 block tracking-[0.3em]">CYBER DIVISION</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 font-mono leading-relaxed mb-6 max-w-xs">
              /* Your premier destination for premium tech products and accessories.
              Quality guaranteed with exceptional service. */
            </p>
            <div className="flex gap-3">
              {['GH', 'TW', 'LI'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-8 h-8 rounded border border-gray-700 hover:border-cyan-500/50 text-gray-600 hover:text-cyan-400 flex items-center justify-center text-[10px] font-mono transition-colors duration-300"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs font-mono text-cyan-400 mb-5 tracking-widest">// NAVIGATION</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Products', href: '/products' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <motion.li key={link.label} whileHover={{ x: 5 }}>
                  <Link href={link.href} className="text-xs font-mono text-gray-500 hover:text-cyan-400 transition-colors">
                    $ cd ~/{link.label.toLowerCase().replace(' ', '_')}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Care */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs font-mono text-amber-400 mb-5 tracking-widest">// SUPPORT</h4>
            <ul className="space-y-3">
              {[
                { label: 'My Account', href: '/account' },
                { label: 'Order History', href: '/orders' },
                { label: 'Shipping Info', href: '/shipping' },
                { label: 'Returns', href: '/returns' },
              ].map((link) => (
                <motion.li key={link.label} whileHover={{ x: 5 }}>
                  <Link href={link.href} className="text-xs font-mono text-gray-500 hover:text-amber-400 transition-colors">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs font-mono text-green-400 mb-5 tracking-widest">// NEWSLETTER</h4>
            <p className="text-xs font-mono text-gray-600 mb-4 leading-relaxed">
              Subscribe for exclusive offers and product updates.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-gray-700">$</span>
                <motion.input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full pl-7 pr-4 py-2.5 text-xs font-mono bg-[#0a0b0e] border border-gray-800 rounded focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-gray-300 placeholder-gray-700 transition-colors"
                  whileFocus={{ borderColor: 'rgba(0,240,255,0.5)' }}
                />
              </div>
              <motion.button
                type="submit"
                className="w-full py-2.5 text-xs font-mono bg-gradient-to-r from-cyan-500/20 to-transparent border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/30 rounded transition-colors tracking-wider"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                SUBSCRIBE &gt;
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="flex items-center gap-4 text-[10px] font-mono text-gray-700">
            <span>&copy; {currentYear} ROBOXTECH // ALL RIGHTS RESERVED</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">BUILD v2.4.1</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-mono text-green-500/50">ALL SYSTEMS OPERATIONAL</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
