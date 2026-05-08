'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { Product } from '@/types'
import { Star, Code } from 'lucide-react'
import Link from 'next/link'

interface FeaturedProductsProps {
  products: Product[]
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
} satisfies Variants

const productVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
} satisfies Variants

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-[#0a0b0e]">
      {/* Background layer */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/2 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-amber-500/20 bg-amber-500/5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="text-[10px] font-mono text-amber-400 tracking-[0.2em]">PRODUCT_ARRAY</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-mono">
              <span className="text-gray-500">[</span>
              <span className="text-white"> FEATURED </span>
              <span className="bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">INVENTORY</span>
              <span className="text-gray-500"> ]</span>
            </h2>
            <p className="text-xs text-gray-600 font-mono mt-3 tracking-wider">
              // Top-rated products selected by our neural recommendation engine
            </p>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href="/products">
              <motion.button
                className="group relative px-6 py-3 bg-[#0a0b0e] border border-gray-700 hover:border-amber-500/50 rounded-lg font-mono text-xs text-gray-400 hover:text-amber-400 transition-all duration-300 flex items-center gap-2"
                whileHover={{ boxShadow: '0 0 20px rgba(255,106,0,0.15)' }}
              >
                <Code className="w-3.5 h-3.5" />
                VIEW_ALL()
                <span className="text-[10px] text-gray-700 group-hover:text-amber-500/50 transition-colors">// 6 items</span>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Product grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={productVariants}
              className="group relative bg-[#0d0e12] border border-gray-800/60 hover:border-cyan-500/30 rounded-lg overflow-hidden transition-all duration-500"
            >
              {/* Image area */}
              <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-[#0a0b0e]">
                {/* Grid overlay on image */}
                <div
                  className="absolute inset-0 z-[2] pointer-events-none opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px',
                  }}
                />

                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover relative z-[1]"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'https://placehold.co/400x400/0d0e12/00f0ff?text=' + product.name.replace(/ /g, '+')
                  }}
                />

                {/* Category badge */}
                <div className="absolute top-3 left-3 z-[3]">
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-[#0a0b0e]/80 border border-cyan-500/20 text-cyan-400 backdrop-blur-sm">
                    #{product.category.toUpperCase()}
                  </span>
                </div>

                {/* Hover scan effect */}
                <motion.div
                  className="absolute inset-0 z-[3] pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent" />
                  <motion.div
                    className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                </motion.div>
              </Link>

              {/* Product info */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Link href={`/product/${product.id}`}>
                      <h3 className="text-sm font-mono text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex text-amber-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="ml-1 text-[10px] font-mono text-gray-500">{product.rating}</span>
                      </div>
                      <span className="text-[10px] text-gray-700 font-mono">|</span>
                      <span className="text-[10px] font-mono text-gray-600">{product.reviews} reviews</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-600 font-mono mb-4 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-gray-800/50">
                  <div className="font-mono">
                    <span className="text-xs text-gray-600">$</span>
                    <span className="text-lg font-bold text-white">{product.price.toFixed(2)}</span>
                  </div>

                  <Link href={`/product/${product.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 py-2 text-[10px] font-mono bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:text-white rounded transition-all duration-300 tracking-wider"
                    >
                      INSPECT()
                    </motion.button>
                  </Link>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-[2px] h-4 bg-gradient-to-b from-cyan-500/60 to-transparent" />
                <div className="absolute top-0 right-0 h-[2px] w-4 bg-gradient-to-l from-cyan-500/60 to-transparent" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
