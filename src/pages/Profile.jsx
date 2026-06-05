import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/*
  NESTED ROUTES (Rubric #8):
  Profile is the PARENT route (/profile).
  It uses <Outlet> to render nested child routes:
  - /profile/info  → ProfileInfo component
  - /profile/orders → ProfileOrders component

  <Outlet> is like a placeholder where child routes are injected.
*/

function Profile() {
  const { user } = useAppContext()

  return (
    <div className="page-container">
      <h1 className="page-title">Welcome, {user?.name}!</h1>
      <p className="profile-email">{user?.email}</p>

      {/* Nested route navigation */}
      <div className="profile-tabs">
        <NavLink
          to="/profile/info"
          className={({ isActive }) => isActive ? 'tab active' : 'tab'}
        >
          My Info
        </NavLink>
        <NavLink
          to="/profile/orders"
          className={({ isActive }) => isActive ? 'tab active' : 'tab'}
        >
          My Orders
        </NavLink>
      </div>

      {/* Outlet renders the active child route component here */}
      <div className="profile-content">
        <Outlet />
      </div>
    </div>
  )
}

export default Profile
