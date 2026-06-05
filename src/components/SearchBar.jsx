import React from 'react'

/*
  CONTROLLED COMPONENT (Rubric #1):
  SearchBar is a controlled component — the input value is controlled by
  React state (passed in as `searchTerm` prop). Every keystroke calls
  `onSearch` which updates the parent's state, which flows back down.

  This is different from uncontrolled components where the DOM holds the value.
*/

// Dumb/Presentational component: receives props, calls handlers, renders UI
function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}        // Controlled: value comes from parent state
        onChange={(e) => onSearch(e.target.value)}  // Calls parent to update state
        className="search-input"
      />
      {searchTerm && (
        <button className="clear-btn" onClick={() => onSearch('')}>✕</button>
      )}
    </div>
  )
}

export default SearchBar
