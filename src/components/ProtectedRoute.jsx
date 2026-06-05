import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/*
  PROTECTED ROUTE (Rubric #8):
  ProtectedRoute checks if the user is logged in.
  - If logged in: renders the children (the protected page)
  - If NOT logged in: redirects to /login using <Navigate>

  Usage in App.jsx:
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
*/

function ProtectedRoute({ children }) {
  const { user } = useAppContext()

  if (!user) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
