import React from 'react'
import { useAppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useAppContext()
  const navigate = useNavigate()

  if (wishlist.length === 0) {
    return (
      <div className="empty-page">
        <p>🤍 Your wishlist is empty.</p>
        <button onClick={() => navigate('/')}>Browse Products</button>
      </div>
    )
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Your Wishlist</h1>
      <div className="product-grid">
        {wishlist.map((item) => (
          <div key={item.id} className="product-card">
            <img
              src={item.image}
              alt={item.title}
              className="product-image"
              onClick={() => navigate(`/product/${item.id}`)}
            />
            <div className="product-info">
              <h3 className="product-title">
                {item.title.length > 50 ? item.title.slice(0, 50) + '...' : item.title}
              </h3>
              <p className="product-price">${item.price.toFixed(2)}</p>
            </div>
            <div className="product-actions">
              <button className="btn-cart" onClick={() => addToCart(item)}>Add to Cart</button>
              <button className="btn-remove" onClick={() => removeFromWishlist(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
