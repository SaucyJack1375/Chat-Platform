import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth/auth-context'

export function AdminLayout() {
  const { user, signOut } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function leave() {
    setBusy(true)
    setError('')
    try { await signOut() }
    catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Logout failed.')
      setBusy(false)
    }
  }
  return (
    <>
      <header className="topbar">
        <strong>Support desk</strong>
        <nav aria-label="Main navigation"><NavLink to="/chat">Inbox</NavLink><NavLink to="/users">Clients</NavLink></nav>
        <span className="muted">{user?.name}</span>
        <button className="secondary" disabled={busy} onClick={() => { void leave() }}>{busy ? 'Signing out...' : 'Sign out'}</button>
      </header>
      {error && <p role="alert" className="error">{error}</p>}
      {!busy && <Outlet />}
    </>
  )
}
