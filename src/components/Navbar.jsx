import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

function Navbar() {
  const { cart, wishlist, user, logout } = useAppContext()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🛍️ ShopEasy</Link>
      </div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/wishlist">
          Wishlist {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
        </Link>
        <Link to="/cart">
          Cart {cart.length > 0 && <span className="badge">{cart.length}</span>}
        </Link>
        <Link to="/feedback">Feedback</Link>
        {user ? (
          <>
            <Link to="/profile/info">Profile</Link>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar
