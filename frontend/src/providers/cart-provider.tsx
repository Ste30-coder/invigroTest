'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface CartItem {
  id: string | number
  name: string
  price: number
  image: string
  quantity: number
  selectedWeight?: string
  selectedFlavour?: string
  [key: string]: any
}

interface CartContextType {
  cartItems: CartItem[]
  isCartOpen: boolean
  addToCart: (product: any, quantity: number, options: any) => void
  removeFromCart: (id: string | number, selectedWeight?: string, selectedFlavour?: string) => void
  updateQuantity: (id: string | number, selectedWeight: string | undefined, selectedFlavour: string | undefined, amount: number) => void
  openCart: () => void
  closeCart: () => void
  clearCart: () => void
  cartCount: number
  subtotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('invigro_cart')
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart))
      } catch (e) {
        console.error('Failed to parse cart', e)
      }
    }
    setIsInitialized(true)
  }, [])

  // Sync cart to localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('invigro_cart', JSON.stringify(cartItems))
    }
  }, [cartItems, isInitialized])

  const addToCart = (product: any, quantity: number, options: any) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedWeight === options.selectedWeight &&
          item.selectedFlavour === options.selectedFlavour
      )

      if (existingItemIndex > -1) {
        const newItems = [...prevItems]
        newItems[existingItemIndex].quantity += quantity
        return newItems
      } else {
        return [
          ...prevItems,
          {
            id: product.id,
            name: product.name,
            price: Number(product.price.toString().replace(/,/g, '')), // Handle string prices with commas
            image: product.image,
            quantity: quantity,
            ...options,
          },
        ]
      }
    })
    setIsCartOpen(true) // Open cart when adding item
  }

  const removeFromCart = (id: string | number, selectedWeight?: string, selectedFlavour?: string) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(item.id === id &&
            item.selectedWeight === selectedWeight &&
            item.selectedFlavour === selectedFlavour)
      )
    )
  }

  const updateQuantity = (id: string | number, selectedWeight: string | undefined, selectedFlavour: string | undefined, amount: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (
          item.id === id &&
          item.selectedWeight === selectedWeight &&
          item.selectedFlavour === selectedFlavour
        ) {
          const newQty = Math.max(1, item.quantity + amount)
          return { ...item, quantity: newQty }
        }
        return item
      })
    )
  }

  const openCart = () => setIsCartOpen(true)
  const closeCart = () => setIsCartOpen(false)
  const clearCart = () => setCartItems([])

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        openCart,
        closeCart,
        clearCart,
        cartCount,
        subtotal
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
