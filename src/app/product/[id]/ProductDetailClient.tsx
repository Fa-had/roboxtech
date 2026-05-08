'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Product } from '@/types'
import { addToCart } from '@/lib/cartActions'
import { Button } from '@/components/ui/Button'
import { ShoppingBag, Check, Star, Minus, Plus, ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ProductCard } from '@/components/e-commerce/ProductCard'

export default function ProductDetailClient() {
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProduct = async () => {
      const id = window.location.pathname.split('/').pop()
      try {
        const localData = await import('@/lib/productData.json')
        const found = localData.products.find((p: Product) => p.id === id)
        setProduct(found || null)
        if (found) {
          const related = localData.products.filter(
            (p: Product) => p.category === found.category && p.id !== found.id
          ).slice(0, 4)
          setRelatedProducts(related)
        }
      } catch (error) {
        const localData = await import('@/lib/productData.json')
        const found = localData.products.find((p: Product) => p.id === id)
        setProduct(found || null)
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [])

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0b0e] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0b0e] text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 font-mono text-lg mb-6">PRODUCT_NOT_FOUND</p>
          <Link href="/products" className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 rounded transition-all">
            <ArrowLeft className="w-3.5 h-3.5" />
            BACK_TO_PRODUCTS
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-white">
      <Navbar />
      <main className="relative pt-24">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-8">
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <ol className="flex items-center gap-2 text-[10px] font-mono text-gray-600 tracking-wider">
              <li><Link href="/" className="hover:text-cyan-400 transition-colors">HOME</Link></li>
              <li>/</li>
              <li><Link href="/products" className="hover:text-cyan-400 transition-colors">PRODUCTS</Link></li>
              <li>/</li>
              <li className="text-gray-500">{product.category.toUpperCase()}</li>
              <li>/</li>
              <li className="text-cyan-400">{product.id}</li>
            </ol>
          </motion.nav>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden border border-gray-800/60 bg-[#0d0e12]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'https://placehold.co/600x600/0ea5e9/ffffff?text=' + product.name.replace(/ /g, '+')
                  }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1.5 text-[10px] font-mono border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 tracking-wider rounded">
                  {product.category.toUpperCase()}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                <span className="text-gray-500">&lt;</span>
                <span className="text-white"> {product.name} </span>
                <span className="text-gray-500">/&gt;</span>
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-700'}`} />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-gray-600 tracking-wider">
                  {product.rating} / 5.0 ({product.reviews} REVIEWS)
                </span>
              </div>

              <p className="text-3xl md:text-4xl font-bold font-mono text-cyan-400 mb-6">
                ${product.price.toFixed(2)}
              </p>

              <p className="text-gray-500 font-mono text-xs leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="mb-8">
                <h3 className="text-[10px] font-mono text-gray-600 tracking-widest mb-4">FEATURES</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-800 rounded-lg bg-[#0d0e12]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2.5 hover:bg-cyan-500/5 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-12 text-center py-2 bg-transparent border-x border-gray-800 text-sm font-mono text-white focus:outline-none"
                    min="1"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2.5 hover:bg-cyan-500/5 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <Button
                  size="lg"
                  className="flex-1 font-mono text-xs tracking-wider"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  ADD_TO_CART
                </Button>
              </div>
            </motion.div>
          </div>

          {relatedProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-24"
            >
              <div className="flex items-center gap-2 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <h2 className="text-[10px] font-mono text-gray-600 tracking-widest">RELATED_PRODUCTS</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((rp, i) => (
                  <motion.div
                    key={rp.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                  >
                    <ProductCard product={rp} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
