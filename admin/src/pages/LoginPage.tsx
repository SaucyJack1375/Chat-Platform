import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/auth-context'

export function LoginPage() {
  const { user, signIn, signOut } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const destination = params.get('next') === 'archive' ? '/dashboard-app.html' : '/chat'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (user?.role === 'admin') return <Navigate to={destination} replace />

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(email, password)
      navigate(destination, { replace: true })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Login failed.')
    } finally { setBusy(false) }
  }
  return (
    <main className="card centered">
      <p className="eyebrow">ADMIN PORTAL</p>
      <h1>Welcome back</h1>
      <p className="muted">Sign in with your platform admin account, not your Chatwoot owner account.</p>
      {user?.role === 'client' && <p role="alert" className="error">This account is not an administrator. Sign in with an admin account.</p>}
      <form onSubmit={(event) => { void submit(event) }}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p role="alert" className="error">{error}</p>}
        <button disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
      </form>
      {user?.role === 'client' && <button className="secondary" onClick={() => { void signOut().catch((e: unknown) => setError(e instanceof Error ? e.message : 'Logout failed.')) }}>Sign out</button>}
    </main>
  )
}
