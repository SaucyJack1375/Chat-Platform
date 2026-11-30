import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from './App'
import { AuthProvider } from './auth/AuthProvider'

const profile = {
  id: 1, name: 'Client 1', email: 'client1@test.local',
  role: 'client', chatEnabled: true, createdAt: '2026-01-01T00:00:00Z',
  chatwootIdentifier: '1', chatwootHash: 'a'.repeat(64),
}

function renderApp() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider><App /></AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>,
  )
}

function mockSdk() {
  const chat = {
    hasLoaded: true, hideMessageBubble: true,
    setUser: vi.fn(), reset: vi.fn(), toggle: vi.fn(), toggleBubbleVisibility: vi.fn(),
  }
  window.$chatwoot = chat
  window.chatwootSDK = { run: vi.fn() }
  return chat
}

describe('Client authentication and chat', () => {
  it('logs in with cookies, fetches /me, and identifies the enabled client', async () => {
    window.history.replaceState(null, '', '/login')
    const sdk = mockSdk()
    let loggedIn = false
    const fetchMock = vi.fn(async (input: RequestInfo | URL, options?: RequestInit) => {
      expect(options?.credentials).toBe('include')
      if (String(input).endsWith('/auth/login')) {
        expect(JSON.parse(String(options?.body))).toEqual({
          email: profile.email, password: 'test1234', trustPC: false,
        })
        loggedIn = true
        return Response.json({ message: 'Logged in' })
      }
      return loggedIn ? Response.json(profile) : Response.json({ message: 'Unauthorized' }, { status: 401 })
    })
    vi.stubGlobal('fetch', fetchMock)
    renderApp()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Email address'), profile.email)
    await user.type(screen.getByLabelText('Password'), 'test1234')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('heading', { name: 'Hello, Client 1' })).toBeVisible()
    await waitFor(() => expect(sdk.setUser).toHaveBeenCalledWith('1', {
      name: profile.name, email: profile.email, identifier_hash: profile.chatwootHash,
    }))
    expect(window.location.pathname).toBe('/me')
    expect(localStorage.length).toBe(0)
  })

  it('never loads the SDK for a disabled client', async () => {
    window.history.replaceState(null, '', '/me')
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({
      id: 2, name: 'Client 2', email: 'client2@test.local', role: 'client',
      chatEnabled: false, createdAt: profile.createdAt,
    })))
    renderApp()
    expect(await screen.findByText('Chat disabled')).toBeVisible()
    expect(document.querySelector('script[src*="/packs/js/sdk.js"]')).toBeNull()
    expect(window.$chatwoot).toBeUndefined()
  })

  it('shows invalid credentials without navigating away from login', async () => {
    window.history.replaceState(null, '', '/login')
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ message: 'Invalid email or password' }, { status: 401 })))
    renderApp()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Email address'), profile.email)
    await user.type(screen.getByLabelText('Password'), 'wrong')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password')
    expect(window.location.pathname).toBe('/login')
  })
})
