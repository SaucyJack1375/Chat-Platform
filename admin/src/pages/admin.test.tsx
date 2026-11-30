import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ChatPage } from './ChatPage'
import { UsersPage } from './UsersPage'
import { getChatSso, getUsers, setChatEnabled } from '../api/admin'
import { AuthContext, type AuthContextValue } from '../auth/auth-context'
import App from '../App'

vi.mock('../api/admin', () => ({
  getChatSso: vi.fn(), getUsers: vi.fn(), setChatEnabled: vi.fn(),
}))
afterEach(() => { cleanup(); vi.resetAllMocks() })

describe('admin pages', () => {
  it('fetches a fresh SSO link on each mount without caching it in React Query', async () => {
    vi.mocked(getChatSso).mockResolvedValue('http://localhost:3000/app/login?sso_auth_token=test')
    const cache = new QueryClient()
    const view = render(<QueryClientProvider client={cache}><ChatPage /></QueryClientProvider>)
    await screen.findByTitle('Chatwoot agent inbox')
    expect(cache.getQueryCache().getAll()).toHaveLength(0)
    view.unmount()
    render(<ChatPage />)
    await screen.findByTitle('Chatwoot agent inbox')
    expect(getChatSso).toHaveBeenCalledTimes(2)
  })

  it('shows an actionable SSO error and supports retry', async () => {
    vi.mocked(getChatSso).mockRejectedValueOnce(new Error('Provision your agent first.'))
      .mockResolvedValueOnce('http://localhost:3000/app/login?sso_auth_token=retry')
    render(<ChatPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Provision your agent first.')
    fireEvent.click(screen.getByText('Retry embedded inbox'))
    await screen.findByTitle('Chatwoot agent inbox')
  })

  it('explains how to enable the new-tab fallback when popups are blocked', async () => {
    vi.mocked(getChatSso).mockResolvedValue('http://localhost:3000/app/login?sso_auth_token=fresh')
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    render(<ChatPage />)
    await screen.findByTitle('Chatwoot agent inbox')
    fireEvent.click(screen.getByText('Open in new tab'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Allow popups')
    expect(getChatSso).toHaveBeenCalledTimes(1)
    open.mockRestore()
  })

  it('requests a separate fresh credential for the new-tab fallback', async () => {
    vi.mocked(getChatSso)
      .mockResolvedValueOnce('http://localhost:3000/app/login?sso_auth_token=embedded')
      .mockResolvedValueOnce('http://localhost:3000/app/login?sso_auth_token=new-tab')
    const replace = vi.fn()
    const source: Window = window
    const popup = { ...source, location: { ...source.location, replace }, close: vi.fn(), opener: null }
    const open = vi.spyOn(window, 'open').mockReturnValue(popup)
    render(<ChatPage />)
    await screen.findByTitle('Chatwoot agent inbox')
    fireEvent.click(screen.getByText('Open in new tab'))
    await waitFor(() => expect(replace).toHaveBeenCalledWith('http://localhost:3000/app/login?sso_auth_token=new-tab'))
    expect(getChatSso).toHaveBeenCalledTimes(2)
    open.mockRestore()
  })

  it('confirms OFF and does not change anything on cancel', async () => {
    vi.mocked(getUsers).mockResolvedValue([{ id: 1, name: 'Client One', email: 'client@test.local', chatEnabled: true }])
    vi.mocked(setChatEnabled).mockResolvedValue()
    const cache = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    render(<QueryClientProvider client={cache}><UsersPage /></QueryClientProvider>)
    const toggle = await screen.findByRole('switch')
    fireEvent.click(toggle)
    expect(setChatEnabled).not.toHaveBeenCalled()
    fireEvent.click(screen.getByText('Cancel'))
    expect(setChatEnabled).not.toHaveBeenCalled()
    fireEvent.click(toggle)
    fireEvent.click(screen.getByText('Confirm turn off'))
    await waitFor(() => expect(setChatEnabled).toHaveBeenCalledWith(1, false))
    await act(async () => { await Promise.resolve() })
  })

  it('redirects a client away from protected admin pages', () => {
    const auth: AuthContextValue = {
      user: { id: 1, name: 'Client', email: 'client@test.local', role: 'client' },
      isPending: false, error: null, signIn: vi.fn(), signOut: vi.fn(), retry: vi.fn(),
    }
    render(<MemoryRouter initialEntries={['/users']}><AuthContext.Provider value={auth}><App /></AuthContext.Provider></MemoryRouter>)
    expect(screen.getByRole('alert')).toHaveTextContent('not an administrator')
    expect(getUsers).not.toHaveBeenCalled()
  })
});
