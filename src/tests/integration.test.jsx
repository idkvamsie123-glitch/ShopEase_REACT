import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import Login from '../pages/Login'

/*
  INTEGRATION TEST (Rubric #9):
  This tests the Login component TOGETHER with:
  - AppContext (for login/user state)
  - Form validation logic
  - React Router (useNavigate)

  Integration tests verify that multiple parts work together correctly,
  unlike unit tests which test a single component in isolation.
*/

// Helper to render Login with all required providers
const renderLogin = () => {
  return render(
    <MemoryRouter>
      <AppProvider>
        <Login />
      </AppProvider>
    </MemoryRouter>
  )
}

describe('Login Page - Integration Test', () => {

  it('shows validation errors when form is submitted empty', async () => {
    renderLogin()

    // Click submit without filling anything
    fireEvent.click(screen.getByText('Login'))

    // Both error messages should appear
    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(await screen.findByText('Password is required')).toBeInTheDocument()
  })

  it('shows error for invalid email format', async () => {
    renderLogin()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'not-an-email' }
    })
    fireEvent.change(screen.getByPlaceholderText('Min. 6 characters'), {
      target: { value: 'password123' }
    })
    fireEvent.click(screen.getByText('Login'))

    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
  })

  it('shows error when password is less than 6 characters', async () => {
    renderLogin()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' }
    })
    fireEvent.change(screen.getByPlaceholderText('Min. 6 characters'), {
      target: { value: '123' }    // Too short
    })
    fireEvent.click(screen.getByText('Login'))

    expect(await screen.findByText('Password must be at least 6 characters')).toBeInTheDocument()
  })

  it('shows success message on valid login', async () => {
    renderLogin()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'student@college.edu' }
    })
    fireEvent.change(screen.getByPlaceholderText('Min. 6 characters'), {
      target: { value: 'password123' }
    })
    fireEvent.click(screen.getByText('Login'))

    expect(await screen.findByText(/Login successful/i)).toBeInTheDocument()
  })
})
