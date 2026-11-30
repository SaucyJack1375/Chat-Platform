import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/auth-context'

export function LoginPage() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (user) return <Navigate to="/me" replace />

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(email, password)
      navigate('/me', { replace: true })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Login failed. Please try again.')
    } finally { setBusy(false) }
  }

  return (
    <main className="card centered">
      <p className="eyebrow">CLIENT PORTAL</p>
      <h1>Welcome back</h1>
      <p className="muted">Sign in to your account and connect with our support team.</p>
      <form onSubmit={(event) => { void submit(event) }}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" autoComplete="username" required value={email}
          onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password" required value={password}
          onChange={(event) => setPassword(event.target.value)} />
        {error && <p role="alert" className="error">{error}</p>}
        <button type="submit" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </main>
  )
}
