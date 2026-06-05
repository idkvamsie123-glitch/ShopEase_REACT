import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'

// ─── UNIT TEST 1: ProductCard renders correctly ───────────────────────────────
describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    title: 'Test Product Title That Is Long Enough',
    price: 29.99,
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/test.jpg',
    rating: { rate: 4.5, count: 120 },
  }

  it('renders product title, price, and category', () => {
    render(
      // MemoryRouter needed because ProductCard uses useNavigate
      <MemoryRouter>
        <ProductCard
          product={mockProduct}
          onAddToCart={vi.fn()}
          onAddToWishlist={vi.fn()}
          isInWishlist={false}
        />
      </MemoryRouter>
    )

    // Check that key product info is on the screen
    expect(screen.getByText(/Test Product Title/i)).toBeInTheDocument()
    expect(screen.getByText('$29.99')).toBeInTheDocument()
    expect(screen.getByText('electronics')).toBeInTheDocument()
  })

  it('calls onAddToCart when "Add to Cart" is clicked', () => {
    const mockAddToCart = vi.fn()  // Mock function to track calls

    render(
      <MemoryRouter>
        <ProductCard
          product={mockProduct}
          onAddToCart={mockAddToCart}
          onAddToWishlist={vi.fn()}
          isInWishlist={false}
        />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByText('Add to Cart'))
    // Verify the mock function was called once with the product
    expect(mockAddToCart).toHaveBeenCalledTimes(1)
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct)
  })

  it('shows heart icon as active when product is in wishlist', () => {
    render(
      <MemoryRouter>
        <ProductCard
          product={mockProduct}
          onAddToCart={vi.fn()}
          onAddToWishlist={vi.fn()}
          isInWishlist={true}   // In wishlist
        />
      </MemoryRouter>
    )
    // When in wishlist, the button shows ❤️
    expect(screen.getByText('❤️')).toBeInTheDocument()
  })
})

// ─── UNIT TEST 2: SearchBar controlled input ─────────────────────────────────
describe('SearchBar Component', () => {
  it('renders with the correct initial value', () => {
    render(<SearchBar searchTerm="laptop" onSearch={vi.fn()} />)
    const input = screen.getByPlaceholderText('Search products...')
    expect(input.value).toBe('laptop')
  })

  it('calls onSearch with new value when user types', () => {
    const mockOnSearch = vi.fn()
    render(<SearchBar searchTerm="" onSearch={mockOnSearch} />)

    const input = screen.getByPlaceholderText('Search products...')
    fireEvent.change(input, { target: { value: 'shirt' } })

    expect(mockOnSearch).toHaveBeenCalledWith('shirt')
  })

  it('shows clear button when searchTerm is not empty', () => {
    render(<SearchBar searchTerm="shoes" onSearch={vi.fn()} />)
    expect(screen.getByText('✕')).toBeInTheDocument()
  })

  it('does not show clear button when searchTerm is empty', () => {
    render(<SearchBar searchTerm="" onSearch={vi.fn()} />)
    expect(screen.queryByText('✕')).not.toBeInTheDocument()
  })
})
