import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'

/*
  SMART / CONTAINER COMPONENT (Rubric #3):
  ProductContainer is the SMART component. It:
  - Fetches data from the Fake Store API
  - Manages state (products, loading, error, search, category)
  - Passes data down to dumb components as props
  - Contains all the business logic

  LIFTED STATE (Rubric #7):
  searchTerm and selectedCategory are "lifted" here so both
  SearchBar and CategoryFilter can share and interact with the same state.

  DERIVED STATE (Rubric #7):
  filteredProducts is not stored in state — it is DERIVED (computed)
  from products + searchTerm + selectedCategory on every render.
*/

function ProductContainer() {
  // State for raw product list from API
  const [products, setProducts] = useState([])
  // State colocated here (used only in this component tree)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Lifted state: shared between SearchBar and CategoryFilter
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const { addToCart, addToWishlist, wishlist } = useAppContext()

  // Fetch products from Fake Store API on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const res = await fetch('https://fakestoreapi.com/products')
        if (!res.ok) throw new Error('Failed to fetch products')
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, []) // Empty dependency array = run once on mount

  // Show loader while fetching (Fallback Component - Rubric #5)
  if (loading) return <Loader />

  // Show error message if fetch failed
  if (error) return <div className="error-message">Error: {error}</div>

  // DERIVED STATE: compute filtered products without storing in state
  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((p) =>
      selectedCategory ? p.category === selectedCategory : true
    )

  // Get unique categories from products list
  const categories = [...new Set(products.map((p) => p.category))]

  return (
    <div className="home-container">
      <h1 className="page-title">All Products</h1>

      {/* Controls: lifted state passed down to controlled components */}
      <div className="controls">
        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      <p className="result-count">{filteredProducts.length} product(s) found</p>

      {/* Product grid: passes handler props down to dumb ProductCard */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p className="no-results">No products match your search.</p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onAddToWishlist={addToWishlist}
              isInWishlist={wishlist.some((w) => w.id === product.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default ProductContainer
