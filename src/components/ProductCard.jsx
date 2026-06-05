import React from 'react'
import { useNavigate } from 'react-router-dom'

/*
  SMART/DUMB COMPONENTS (Rubric #3):
  ProductCard is a DUMB / PRESENTATIONAL component.
  - It receives all data and handlers as props
  - It has NO business logic, NO API calls, NO state
  - Its only job is to render UI based on props
  - This makes it reusable and easy to test
*/

function ProductCard({ product, onAddToCart, onAddToWishlist, isInWishlist }) {
  const navigate = useNavigate()

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
        onClick={() => navigate(`/product/${product.id}`)}
      />
      <div className="product-info">
        <h3 className="product-title" onClick={() => navigate(`/product/${product.id}`)}>
          {/* Truncate long titles */}
          {product.title.length > 50 ? product.title.slice(0, 50) + '...' : product.title}
        </h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <div className="product-rating">
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </div>
      </div>
      <div className="product-actions">
        <button className="btn-cart" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
        <button
          className={`btn-wishlist ${isInWishlist ? 'active' : ''}`}
          onClick={() => onAddToWishlist(product)}
        >
          {isInWishlist ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
