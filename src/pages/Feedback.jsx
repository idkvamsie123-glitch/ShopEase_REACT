import React, { useRef, useState } from 'react'

/*
  UNCONTROLLED COMPONENT with useRef (Rubric #2):
  The feedback form uses useRef instead of useState to access input values.
  With useRef, we do NOT update state on every keystroke —
  we only read the value when the form is submitted.

  Key difference from controlled components:
  - Controlled: value stored in state, re-renders on every change
  - Uncontrolled (useRef): DOM holds the value, we read it on submit
*/

function Feedback() {
  // useRef: creates a reference to the DOM input element
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)
  const ratingRef = useRef(null)

  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()

    // Read values from DOM via ref.current.value
    const name = nameRef.current.value.trim()
    const email = emailRef.current.value.trim()
    const message = messageRef.current.value.trim()
    const rating = ratingRef.current.value

    // Simple validation
    const newErrors = {}
    if (!name) newErrors.name = 'Name is required'
    if (!email) newErrors.email = 'Email is required'
    if (!message) newErrors.message = 'Message is required'
    if (!rating) newErrors.rating = 'Please select a rating'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Log submitted data (in real app, send to backend)
    console.log('Feedback submitted:', { name, email, message, rating })
    setSubmitted(true)
    setErrors({})
  }

  if (submitted) {
    return (
      <div className="page-container">
        <div className="form-card">
          <h2>✅ Thank you for your feedback!</h2>
          <button onClick={() => setSubmitted(false)}>Submit another</button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="form-card">
        <h1 className="page-title">Feedback</h1>
        <p className="form-hint">
          This form uses <strong>useRef</strong> (uncontrolled inputs).
        </p>

        {/* Note: inputs do NOT have value/onChange — they are uncontrolled */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              ref={nameRef}   // Attach ref to DOM element
              placeholder="John Doe"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              ref={emailRef}
              placeholder="john@example.com"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Rating</label>
            <select ref={ratingRef} className={errors.rating ? 'input-error' : ''}>
              <option value="">Select rating</option>
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Good</option>
              <option value="3">⭐⭐⭐ Average</option>
              <option value="2">⭐⭐ Poor</option>
              <option value="1">⭐ Terrible</option>
            </select>
            {errors.rating && <span className="error-text">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              ref={messageRef}
              placeholder="Tell us what you think..."
              rows={4}
              className={errors.message ? 'input-error' : ''}
            />
            {errors.message && <span className="error-text">{errors.message}</span>}
          </div>

          <button type="submit" className="btn-submit">Submit Feedback</button>
        </form>
      </div>
    </div>
  )
}

export default Feedback
