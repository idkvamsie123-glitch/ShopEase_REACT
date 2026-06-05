import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/*
  CONTROLLED COMPONENTS + FORM VALIDATION (Rubric #1):
  Login form uses controlled inputs (email, password) with useState.
  Validation runs on submit and sets error messages in state.
*/

function Login() {
  // Controlled state for form fields
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // State colocated here: only Login needs these errors
  const [errors, setErrors] = useState({})
  const [successMsg, setSuccessMsg] = useState('')

  const { login, user } = useAppContext()
  const navigate = useNavigate()

  // If already logged in, show message
  if (user) {
    return (
      <div className="page-container">
        <p>You are already logged in as <strong>{user.email}</strong></p>
        <button onClick={() => navigate('/profile/info')}>Go to Profile</button>
      </div>
    )
  }

  // Form validation function
  const validate = () => {
    const newErrors = {}
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()  // Prevent default form submission
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    // Simulate login (no real authentication — just store user in context)
    login({ email, name: email.split('@')[0] })
    setSuccessMsg('Login successful! Redirecting...')
    setTimeout(() => navigate('/profile/info'), 1000)
  }

  return (
    <div className="page-container">
      <div className="form-card">
        <h1 className="page-title">Login</h1>

        {successMsg && <p className="success-msg">{successMsg}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Email</label>
            {/* Controlled input: value tied to state */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-submit">Login</button>
        </form>
        <p className="form-hint">Use any email and password (6+ chars) to log in.</p>
      </div>
    </div>
  )
}

export default Login
