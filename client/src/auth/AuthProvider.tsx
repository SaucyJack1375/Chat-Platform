import { useState, type ReactNode } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getMe, login, logout } from '../api/auth'
import { resetChatwoot } from '../components/chatwoot-sdk'

import { AuthContext } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useQueryClient()
  const [signingOut, setSigningOut] = useState(false)
  const profile = useQuery({
    queryKey: ['me'],
    queryFn: ({ signal }) => getMe(signal),
    retry: false,
    staleTime: 0,
    enabled: !signingOut,
  })

  async function signIn(email: string, password: string) {
    await login(email, password)
    await client.fetchQuery({ queryKey: ['me'], queryFn: ({ signal }) => getMe(signal), staleTime: 0 })
  }

  async function signOut() {
    setSigningOut(true)
    await client.cancelQueries({ queryKey: ['me'] })
    try { await logout() }
    catch (error) {
      setSigningOut(false)
      throw error
    }
    resetChatwoot()
    client.clear()
    // A full navigation also discards the SDK's in-memory identity.
    window.location.replace('/login')
  }

  return (
    <AuthContext.Provider value={{
      user: profile.data,
      isPending: profile.isPending,
      error: profile.error,
      signIn,
      signOut,
      retry: () => { void profile.refetch() },
    }}>
      {children}
    </AuthContext.Provider>
  )
}

