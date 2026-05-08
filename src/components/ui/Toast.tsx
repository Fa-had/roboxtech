'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  onClose: () => void
}

export function useToast() {
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    
    const root = document.createElement('div')
    container.appendChild(root)
    
    const styles = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      info: 'bg-blue-500',
    }
    
    root.innerHTML = `
      <div class="${styles[type]} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-fade-in-up fixed bottom-4 right-4 z-50" style="position: fixed; bottom: 1rem; right: 1rem; z-index: 50;">
        <span>${message}</span>
        <button onclick="this.closest('div').remove()" class="hover:bg-white/20 rounded-full p-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
      <style>
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out; }
      </style>
    `
    
    setTimeout(() => {
      container.remove()
    }, 3000)
  }

  return { showToast }
}
