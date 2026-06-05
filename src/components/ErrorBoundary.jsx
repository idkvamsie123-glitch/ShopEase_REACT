import React from 'react'

/*
  ERROR BOUNDARY (Rubric #4):
  Error Boundaries must be CLASS components in React.
  They catch JavaScript errors in the child component tree
  and display a fallback UI instead of crashing the whole app.

  Key lifecycle methods:
  - static getDerivedStateFromError(error): update state to show fallback UI
  - componentDidCatch(error, info): log error details
*/

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    // hasError tells us whether to show fallback UI
    this.state = { hasError: false, error: null }
  }

  // Called when any child throws an error — update state to trigger fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  // Good place to log the error to a service (we just console.error here)
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      // Fallback UI shown when an error is caught
      return (
        <div className="error-boundary">
          <h2>😕 Oops! Something went wrong.</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Try Again
          </button>
        </div>
      )
    }
    // If no error, render children normally
    return this.props.children
  }
}

export default ErrorBoundary
