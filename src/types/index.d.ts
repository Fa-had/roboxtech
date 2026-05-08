export interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
  category: string
  rating: number
  reviews: number
  features: string[]
}

export interface CartItem extends Product {
  quantity: number
}

export interface User {
  name: string
  email: string
  address?: string
  city?: string
  zipCode?: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered'
  createdAt: string
}
