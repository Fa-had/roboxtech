import { Product } from '@/types'
import { useCartStore } from '@/stores/cartStore'

export const addToCart = (product: Product & { quantity: number }) => {
  const { addToCart } = useCartStore.getState()
  addToCart({
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.image,
    category: product.category,
    rating: product.rating,
    reviews: product.reviews,
    features: product.features,
    quantity: product.quantity || 1,
  })
}

export const removeFromCart = (productId: string) => {
  const { removeFromCart } = useCartStore.getState()
  removeFromCart(productId)
}

export const updateQuantity = (productId: string, quantity: number) => {
  const { updateQuantity } = useCartStore.getState()
  updateQuantity(productId, quantity)
}

export const clearCart = () => {
  const { clearCart } = useCartStore.getState()
  clearCart()
}
