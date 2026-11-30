import { Navigate, Outlet } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useAuth } from './auth-context'

export function ProtectedRoute() {
  const { user, isPending, error, retry } = useAuth()
  if (isPending) return <p role="status" className="loading">Loading your account...</p>
  if (error instanceof ApiError && error.status === 401) return <Navigate to="/login" replace />
  if (error) return (
    <main className="card centered">
      <h1>Account unavailable</h1>
      <p role="alert">{error.message}</p>
      <button onClick={retry}>Try again</button>
    </main>
  )
  return user ? <Outlet /> : <Navigate to="/login" replace />
}
