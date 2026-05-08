'use client'

import { Product } from '@/types'
import { Button } from '@/components/ui/Button'
import { removeFromCart, updateQuantity } from '@/lib/cartActions'
import { X } from 'lucide-react'
import { useState } from 'react'

interface CartItemProps {
  item: Product & { quantity: number }
}

export function CartItem({ item }: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity)
  const [isUpdating, setIsUpdating] = useState(false)

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return
    setQuantity(newQuantity)
    setIsUpdating(true)
    
    await updateQuantity(item.id, newQuantity)
    setIsUpdating(false)
  }

  const handleRemove = async () => {
    setIsUpdating(true)
    await removeFromCart(item.id)
    setIsUpdating(false)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center p-4 bg-white rounded-lg shadow-sm">
      <div className="w-20 h-20 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-md"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = 'https://placehold.co/100x100/0ea5e9/ffffff?text=' + item.name.replace(/ /g, '+')
          }}
        />
      </div>

      <div className="flex-1 text-center sm:text-left">
        <h3 className="font-semibold text-gray-900">{item.name}</h3>
        <p className="text-primary font-bold text-lg">${item.price.toFixed(2)}</p>
        <p className="text-sm text-gray-500">{item.category}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center border rounded">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
            disabled={quantity <= 1}
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            className="w-12 text-center py-1 border-x"
            disabled={isUpdating}
            min="1"
          />
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            className="px-3 py-1 hover:bg-gray-100"
            disabled={isUpdating}
          >
            +
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-bold text-gray-900">
          ${(item.price * quantity).toFixed(2)}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleRemove}
          disabled={isUpdating}
          className="text-red-500 hover:text-red-700 hover:bg-red-50"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
