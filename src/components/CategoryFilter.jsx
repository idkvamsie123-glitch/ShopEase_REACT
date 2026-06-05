import React from 'react'

/*
  CONTROLLED COMPONENT (Rubric #1):
  CategoryFilter is another controlled component.
  The selected value is controlled by React state passed from the parent.
*/

function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="category-filter">
      <select
        value={selectedCategory}          // Controlled: value from parent state
        onChange={(e) => onSelectCategory(e.target.value)}
        className="category-select"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {/* Capitalize first letter of each category */}
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>
    </div>
  )
}

export default CategoryFilter
