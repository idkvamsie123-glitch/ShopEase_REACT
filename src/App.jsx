import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import Profile from './pages/Profile'
import ProfileInfo from './pages/ProfileInfo'
import ProfileOrders from './pages/ProfileOrders'
import Feedback from './pages/Feedback'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'

/*
  SPA ROUTING (Rubric #8):
  - Basic routes: /, /cart, /wishlist, /login, /feedback
  - Dynamic route: /product/:id
  - Nested route: /profile/info and /profile/orders (under /profile)
  - Protected route: /profile wrapped in <ProtectedRoute>
*/
function App() {
  return (
    <>
      <Navbar />
      {/* ErrorBoundary wraps all routes to catch any render errors */}
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<Login />} />
          <Route path="/feedback" element={<Feedback />} />

          {/* Protected Route: only accessible when logged in */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          >
            {/* Nested Routes under /profile */}
            <Route path="info" element={<ProfileInfo />} />
            <Route path="orders" element={<ProfileOrders />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </>
  )
}

export default App
