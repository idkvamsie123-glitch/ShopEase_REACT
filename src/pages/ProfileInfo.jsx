import React from 'react'
import { useAppContext } from '../context/AppContext'

// Nested route: /profile/info
function ProfileInfo() {
  const { user, cart, wishlist } = useAppContext()

  return (
    <div className="profile-section">
      <h2>Account Information</h2>
      <table className="info-table">
        <tbody>
          <tr><td>Name</td><td>{user?.name}</td></tr>
          <tr><td>Email</td><td>{user?.email}</td></tr>
          <tr><td>Cart Items</td><td>{cart.length}</td></tr>
          <tr><td>Wishlist Items</td><td>{wishlist.length}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export default ProfileInfo
