import { Navigate, Outlet } from 'react-router-dom'
import { ApiError, loginPath } from '../api/client'
import { useAuth } from './auth-context'

export function ProtectedRoute() {
  const { user, isPending, error, retry } = useAuth()
  if (isPending) return <p role="status">Loading your session...</p>
  if (error instanceof ApiError && error.status === 401) return <Navigate to={loginPath()} replace />
  if (error) return <main className="card"><p role="alert">{error.message}</p><button onClick={retry}>Retry</button></main>
  if (!user || user.role !== 'admin') return <Navigate to={loginPath()} replace />
  return <Outlet />
}
