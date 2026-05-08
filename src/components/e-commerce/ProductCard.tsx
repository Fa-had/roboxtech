'use client'

import { Product } from '@/types'
import { Button } from '@/components/ui/Button'
import { Star } from 'lucide-react'
import Link from 'next/link'
import { addToCart } from '@/lib/cartActions'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({ ...product, quantity: 1 })
  }

  return (
    <div className="group bg-[#0d0e12] border border-gray-800/60 rounded-lg overflow-hidden transition-all duration-500 hover:border-cyan-500/30">
      <Link href={`/product/${product.id}`} className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = 'https://placehold.co/400x400/0ea5e9/ffffff?text=' + product.name.replace(/ /g, '+')
          }}
        />
        <div className="absolute top-3 right-3 bg-[#0a0b0e]/80 border border-cyan-500/20 px-2 py-1 rounded text-[10px] font-mono text-cyan-400 tracking-wider">
          {product.category}
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-sm font-mono text-white mb-2 hover:text-cyan-400 transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center text-yellow-400">
            <Star className="w-4 h-4 fill-current" />
            <span className="ml-1 text-xs font-mono text-gray-500">{product.rating}</span>
          </div>
        </div>
        <p className="text-gray-500 text-xs font-mono mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold font-mono text-cyan-400">${product.price.toFixed(2)}</span>
          <Button size="sm" onClick={handleAddToCart}>ADD_TO_CART</Button>
        </div>
      </div>
    </div>
  )
}
