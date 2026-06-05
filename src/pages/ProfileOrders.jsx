import React from 'react'
import { useAppContext } from '../context/AppContext'

// Nested route: /profile/orders
function ProfileOrders() {
  const { cart } = useAppContext()

  if (cart.length === 0) {
    return (
      <div className="profile-section">
        <h2>My Orders</h2>
        <p>No items in cart yet.</p>
      </div>
    )
  }

  return (
    <div className="profile-section">
      <h2>Cart / Active Orders</h2>
      <ul className="orders-list">
        {cart.map((item) => (
          <li key={item.id} className="order-item">
            <img src={item.image} alt={item.title} className="order-thumb" />
            <div>
              <p>{item.title.slice(0, 40)}...</p>
              <p>${item.price.toFixed(2)} × {item.qty}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProfileOrders
