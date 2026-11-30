import { config } from '../config'
import { apiRequest } from './client'

export interface Client {
  id: number
  name: string
  email: string
  chatEnabled: boolean
}

function isClient(value: unknown): value is Client {
  return !!value && typeof value === 'object' &&
    'id' in value && typeof value.id === 'number' &&
    'name' in value && typeof value.name === 'string' &&
    'email' in value && typeof value.email === 'string' &&
    'chatEnabled' in value && typeof value.chatEnabled === 'boolean'
}

export async function getUsers(signal?: AbortSignal): Promise<Client[]> {
  const result = await apiRequest('/admin/users', { signal })
  if (!Array.isArray(result) || !result.every(isClient)) {
    throw new Error('The API returned an invalid client list.')
  }
  return result
}

export async function setChatEnabled(id: number, chatEnabled: boolean): Promise<void> {
  await apiRequest(`/admin/users/${id}/chat-enabled`, {
    method: 'PATCH', body: JSON.stringify({ chatEnabled }),
  })
}

export async function getChatSso(signal?: AbortSignal): Promise<string> {
  const result = await apiRequest('/admin/chat-sso', { signal, cache: 'no-store' })
  if (!result || typeof result !== 'object' || !('url' in result) || typeof result.url !== 'string') {
    throw new Error('The API returned an invalid chat response.')
  }
  const url = new URL(result.url)
  if (url.origin !== config.chatwootUrl || url.pathname !== '/app/login' ||
      !url.searchParams.get('sso_auth_token') || url.username || url.password) {
    throw new Error('The API returned an unexpected chat address.')
  }
  return url.toString()
}
