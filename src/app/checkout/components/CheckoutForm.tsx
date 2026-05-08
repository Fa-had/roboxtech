'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select'
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react'
import { useCartStore } from '@/stores/cartStore'

export function CheckoutForm({ items, total }: { items: any[]; total: number }) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateStep = () => {
    if (step === 1) {
      return (
        formData.email &&
        formData.firstName &&
        formData.lastName &&
        formData.address &&
        formData.city &&
        formData.zipCode &&
        formData.country
      )
    }
    if (step === 2) {
      return (
        formData.cardNumber &&
        formData.cardExpiry &&
        formData.cardCvc
      )
    }
    return true
  }

  const handleNext = async () => {
    if (validateStep()) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setShowSuccess(true)

    // Clear cart after successful order
    setTimeout(() => {
      useCartStore.getState().clearCart()
      router.push('/')
    }, 3000)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md px-4">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Order Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for your order. Your order #12345 has been received and will be processed shortly.
          </p>
          <p className="text-sm text-gray-500">Redirecting to home page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="your@email.com"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <Input
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <Input
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                placeholder="Doe"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <Input
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="123 Main St"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <Input
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder="New York"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
              <Input
                value={formData.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                placeholder="10001"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <Select
              value={formData.country}
              onValueChange={(value) => handleChange('country', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="United States">United States</SelectItem>
                <SelectItem value="Canada">Canada</SelectItem>
                <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                <SelectItem value="Australia">Australia</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-4">Shipping Method</h2>
          <div className="space-y-3">
            <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:border-primary">
              <input type="radio" name="shipping" className="mt-1" defaultChecked />
              <div className="ml-3">
                <p className="font-medium">Standard Shipping</p>
                <p className="text-sm text-gray-600">5-7 business days</p>
                <p className="text-green-600 font-bold">Free</p>
              </div>
            </label>
            <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:border-primary">
              <input type="radio" name="shipping" className="mt-1" />
              <div className="ml-3">
                <p className="font-medium">Express Shipping</p>
                <p className="text-sm text-gray-600">2-3 business days</p>
                <p className="text-gray-900 font-bold">$15.00</p>
              </div>
            </label>
            <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:border-primary">
              <input type="radio" name="shipping" className="mt-1" />
              <div className="ml-3">
                <p className="font-medium">Overnight Shipping</p>
                <p className="text-sm text-gray-600">1 business day</p>
                <p className="text-gray-900 font-bold">$25.00</p>
              </div>
            </label>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-4">Payment Information</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
            <Input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={formData.cardNumber}
              onChange={(e) => handleChange('cardNumber', e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
              <Input
                type="text"
                placeholder="MM/YY"
                value={formData.cardExpiry}
                onChange={(e) => handleChange('cardExpiry', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
              <Input
                type="text"
                placeholder="123"
                value={formData.cardCvc}
                onChange={(e) => handleChange('cardCvc', e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between mt-6">
        {step > 1 && (
          <Button variant="outline" onClick={handleBack}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        )}
        <div className="flex-1" />
        {step < 3 ? (
          <Button onClick={handleNext}>
            Next <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : 'Complete Order'}
          </Button>
        )}
      </div>
    </div>
  )
}
