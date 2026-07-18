import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/bottom-nav.css'
import ProfileSheet from './ProfileSheet'

const BottomNav = () => {
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <>
      <nav className="bottom-nav" role="navigation" aria-label="Bottom">
        <div className="bottom-nav__inner bottom-nav__inner--3col">

          {/* Home */}
          <NavLink to="/" end className={({ isActive }) => `bottom-nav__item ${isActive ? 'is-active' : ''}`}>
            <span className="bottom-nav__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10.5 12 3l9 7.5"/>
                <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/>
              </svg>
            </span>
            <span className="bottom-nav__label">Home</span>
          </NavLink>

          {/* Saved */}
          <NavLink to="/saved" className={({ isActive }) => `bottom-nav__item ${isActive ? 'is-active' : ''}`}>
            <span className="bottom-nav__icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
              </svg>
            </span>
            <span className="bottom-nav__label">Saved</span>
          </NavLink>

          {/* Profile / Account */}
          <button
            className="bottom-nav__item bottom-nav__profile-btn"
            onClick={() => setSheetOpen(true)}
            aria-label="Open account menu"
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
          >
            <span className="bottom-nav__icon" aria-hidden="true">
              <ProfileAvatar />
            </span>
            <span className="bottom-nav__label">Profile</span>
          </button>

        </div>
      </nav>

      {/* Instagram-style slide-up sheet */}
      {sheetOpen && <ProfileSheet onClose={() => setSheetOpen(false)} />}
    </>
  )
}

/** Small avatar in the nav that shows initials */
function ProfileAvatar() {
  const authUser = (() => {
    try { return JSON.parse(localStorage.getItem('authUser') || 'null') }
    catch { return null }
  })()
  const name = authUser?.name || ''
  const initials = name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()

  if (!initials) {
    // Fallback: generic person icon
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
      </svg>
    )
  }

  return (
    <span className="bottom-nav__avatar" aria-hidden="true">
      {initials}
    </span>
  )
}

export default BottomNav