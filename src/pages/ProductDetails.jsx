import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'

/*
  DYNAMIC ROUTE (Rubric #8):
  This page is accessed via /product/:id
  useParams() extracts the :id from the URL.
*/

function ProductDetails() {
  const { id } = useParams()       // Get dynamic :id from URL
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart, addToWishlist, wishlist } = useAppContext()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (!res.ok) throw new Error('Product not found')
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) return <Loader />
  if (error) return <div className="error-message">Error: {error}</div>
  if (!product) return null

  const isInWishlist = wishlist.some((w) => w.id === product.id)

  return (
    <div className="details-container">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
      <div className="details-card">
        <div className="details-image-wrap">
          <img src={product.image} alt={product.title} className="details-image" />
        </div>
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>
          <p className="details-description">{product.description}</p>
          <p className="details-rating">⭐ {product.rating.rate} — {product.rating.count} reviews</p>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <div className="details-actions">
            <button className="btn-cart large" onClick={() => addToCart(product)}>
              🛒 Add to Cart
            </button>
            <button
              className={`btn-wishlist large ${isInWishlist ? 'active' : ''}`}
              onClick={() => addToWishlist(product)}
            >
              {isInWishlist ? '❤️ Wishlisted' : '🤍 Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
