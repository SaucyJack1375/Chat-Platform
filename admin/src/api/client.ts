import { config } from '../config'

export function loginPath() {
  return window.location.pathname === '/dashboard-app.html' ? '/login?next=archive' : '/login'
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiRequest(path: string, options: RequestInit = {}): Promise<unknown> {
  const response = await fetch(`${config.apiUrl}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })
  if (response.status === 204) return undefined
  const body: unknown = await response.json()
  options.signal?.throwIfAborted()
  if (!response.ok) {
    let message = `Request failed (${response.status}).`
    if (body && typeof body === 'object' && 'message' in body) {
      if (typeof body.message === 'string') message = body.message
      else if (Array.isArray(body.message) && body.message.every((item) => typeof item === 'string')) {
        message = body.message.join(' ')
      }
    }
    if (response.status === 401 && window.location.pathname !== '/login') {
      window.location.replace(loginPath())
    }
    throw new ApiError(message, response.status)
  }
  return body
}
