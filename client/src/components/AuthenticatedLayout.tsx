import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { hasChatIdentity } from '../api/auth'
import { useAuth } from '../auth/auth-context'
import { ChatwootWidget } from './ChatwootWidget'

export function AuthenticatedLayout() {
  const { user, signOut } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (!user) return null

  async function handleLogout() {
    setBusy(true)
    setError('')
    try { await signOut() }
    catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Logout failed. Please try again.')
      setBusy(false)
    }
  }

  return (
    <>
      <header className="header">
        <Link className="brand" to="/me">Client portal</Link>
        <button className="secondary" disabled={busy} onClick={() => { void handleLogout() }}>
          {busy ? 'Signing out...' : 'Sign out'}
        </button>
      </header>
      <main className="content">
        {error && <p role="alert" className="error">{error}</p>}
        <Outlet />
        {hasChatIdentity(user) && <ChatwootWidget user={user} />}
      </main>
    </>
  )
}
