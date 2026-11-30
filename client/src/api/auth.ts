import { apiRequest } from './client'

export interface User {
  id: number
  email: string
  name: string
  role: 'client' | 'admin'
  chatEnabled: boolean
  createdAt: string
  chatwootIdentifier?: string
  chatwootHash?: string
}

export function hasChatIdentity(user: User): user is User & {
  chatwootIdentifier: string
  chatwootHash: string
} {
  return user.chatEnabled && typeof user.chatwootIdentifier === 'string' &&
    typeof user.chatwootHash === 'string' && /^[a-f0-9]{64}$/.test(user.chatwootHash)
}

function isUser(value: unknown): value is User {
  if (!value || typeof value !== 'object') return false
  return 'id' in value && typeof value.id === 'number' &&
    'email' in value && typeof value.email === 'string' &&
    'name' in value && typeof value.name === 'string' &&
    'role' in value && (value.role === 'client' || value.role === 'admin') &&
    'chatEnabled' in value && typeof value.chatEnabled === 'boolean' &&
    'createdAt' in value && typeof value.createdAt === 'string' &&
    (!('chatwootIdentifier' in value) || typeof value.chatwootIdentifier === 'string') &&
    (!('chatwootHash' in value) || typeof value.chatwootHash === 'string')
}

export async function getMe(signal?: AbortSignal): Promise<User> {
  const user = await apiRequest('/me', { signal })
  if (!isUser(user)) throw new Error('The API returned an invalid profile.')
  if (user.chatEnabled && !hasChatIdentity(user)) {
    throw new Error('Chat is enabled, but the API did not return a valid chat identity.')
  }
  return user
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
