import { apiRequest } from './client'

export interface User {
  id: number
  name: string
  email: string
  role: 'client' | 'admin'
}

export async function getMe(signal?: AbortSignal): Promise<User> {
  const user = await apiRequest('/me', { signal })
  if (!user || typeof user !== 'object' ||
      !('id' in user) || typeof user.id !== 'number' ||
      !('name' in user) || typeof user.name !== 'string' ||
      !('email' in user) || typeof user.email !== 'string' ||
      !('role' in user) || (user.role !== 'client' && user.role !== 'admin')) {
    throw new Error('The API returned an invalid profile.')
  }
  return { id: user.id, name: user.name, email: user.email, role: user.role }
}

export async function login(email: string, password: string): Promise<void> {
  await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, trustPC: false }),
  })
}

export async function logout(): Promise<void> {
  await apiRequest('/auth/logout', { method: 'POST' })
}
