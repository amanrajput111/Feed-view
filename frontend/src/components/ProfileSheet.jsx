import React, { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import '../styles/profile-sheet.css'

const ProfileSheet = ({ onClose }) => {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  // Read stored auth info
  const authUser = (() => {
    try { return JSON.parse(localStorage.getItem('authUser') || 'null') }
    catch { return null }
  })()

  const name  = authUser?.name  || 'Guest'
  const type  = authUser?.type  || 'user'
  const initials = name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?'

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleLogout = useCallback(async () => {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      const endpoint = type === 'partner'
        ? 'http://localhost:3000/api/auth/partner/logout'
        : 'http://localhost:3000/api/auth/user/logout'
      await axios.get(endpoint, { withCredentials: true })
    } catch {
      // even if request fails, clear local state and redirect
    } finally {
      localStorage.removeItem('authUser')
      navigate(type === 'partner' ? '/food-partner/login' : '/user/login')
    }
  }, [type, navigate, loggingOut])

  return (
    <>
      {/* Backdrop */}
      <div
        className="ps-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className="ps-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Account options"
      >
        {/* Drag pill */}
        <div className="ps-pill" aria-hidden="true" />

        {/* Account identity */}
        <div className="ps-identity">
          <div className="ps-avatar" aria-label={`Avatar for ${name}`}>
            {initials}
          </div>
          <div className="ps-identity-info">
            <p className="ps-name">{name}</p>
            <p className="ps-role">{type === 'partner' ? 'Food Partner' : 'User account'}</p>
          </div>
        </div>

        <div className="ps-divider" aria-hidden="true" />

        {/* Actions */}
        <ul className="ps-actions" role="list">
          <li role="listitem">
            <button
              className="ps-action ps-action--logout"
              onClick={handleLogout}
              disabled={loggingOut}
              aria-busy={loggingOut}
            >
              {/* Log-out icon */}
              <svg
                className="ps-action-icon"
                width="20" height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              <span>{loggingOut ? 'Logging out…' : 'Log out'}</span>
            </button>
          </li>
        </ul>

        {/* Cancel */}
        <button className="ps-cancel" onClick={onClose}>
          Cancel
        </button>
      </div>
    </>
  )
}

export default ProfileSheet
