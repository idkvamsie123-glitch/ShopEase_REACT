import React, { createContext, useContext, useState, useEffect } from 'react'

/*
  STATE MANAGEMENT (Rubric #7):
  Context API is used here for global state so any component can access:
  - cart, wishlist, user (logged-in info)
  - addToCart, removeFromCart, addToWishlist, removeFromWishlist, login, logout
*/

// 1. Create the context
const AppContext = createContext()

// 2. Create the Provider component
export function AppProvider({ children }) {

  /*
    BROWSER STORAGE (Rubric #6):
    - Cart and wishlist are loaded from localStorage on first render
    - useEffect syncs them back to localStorage whenever they change
  */

  // Load cart from localStorage (or use empty array if nothing saved)
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  // Load wishlist from localStorage
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist')
    return saved ? JSON.parse(saved) : []
  })

  // Load user from localStorage (so login persists on page refresh)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  // Sync cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // Sync wishlist to localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  // --- Cart functions ---

  const addToCart = (product) => {
    // Check if product already exists in cart
    const exists = cart.find((item) => item.id === product.id)
    if (exists) {
      // Increase quantity
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId))
  }

  const updateQty = (productId, qty) => {
    if (qty < 1) return removeFromCart(productId)
    setCart(cart.map((item) => item.id === productId ? { ...item, qty } : item))
  }

  // --- Wishlist functions ---

  const addToWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id)
    if (!exists) setWishlist([...wishlist, product])
  }

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter((item) => item.id !== productId))
  }

  // --- Auth functions ---

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  // 3. Provide the state and functions to all children
  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty,
      wishlist, addToWishlist, removeFromWishlist,
      user, login, logout
    }}>
      {children}
    </AppContext.Provider>
  )
}

// 4. Custom hook for easy access to context
export function useAppContext() {
  return useContext(AppContext)
}
