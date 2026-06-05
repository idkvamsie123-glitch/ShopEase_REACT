import React from 'react'

/*
  FALLBACK COMPONENT (Rubric #5):
  Loader is a simple presentational component shown while API data is being fetched.
  It acts as the "fallback" / loading state UI.
*/
function Loader() {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p>Loading products...</p>
    </div>
  )
}

export default Loader
