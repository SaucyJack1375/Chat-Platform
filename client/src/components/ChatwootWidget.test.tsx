import { StrictMode } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ChatwootWidget, type ChatUser } from './ChatwootWidget'

const user: ChatUser = {
  id: 42, name: 'Example Client', email: 'client@test.local', role: 'client',
  chatEnabled: true, createdAt: '2026-01-01T00:00:00Z',
  chatwootIdentifier: '42', chatwootHash: 'b'.repeat(64),
}

describe('ChatwootWidget', () => {
  it('waits for readiness and cleans up identity and listeners on unmount', async () => {
    const chat = {
      hasLoaded: false, hideMessageBubble: true, setUser: vi.fn(),
      reset: vi.fn(), toggle: vi.fn(), toggleBubbleVisibility: vi.fn(),
    }
    window.$chatwoot = chat
    const run = vi.fn()
    window.chatwootSDK = { run }
    const { unmount } = render(<StrictMode><ChatwootWidget user={user} /></StrictMode>)
    await waitFor(() => expect(run).toHaveBeenCalledTimes(1))
    expect(chat.setUser).not.toHaveBeenCalled()
    chat.hasLoaded = true
    window.dispatchEvent(new Event('chatwoot:ready'))
    expect(chat.setUser).toHaveBeenCalledWith('42', {
      name: user.name, email: user.email, identifier_hash: user.chatwootHash,
    })
    const calls = chat.setUser.mock.calls.length
    unmount()
    expect(chat.reset).toHaveBeenCalled()
    expect(chat.toggleBubbleVisibility).toHaveBeenLastCalledWith('hide')
    window.dispatchEvent(new Event('chatwoot:ready'))
    expect(chat.setUser).toHaveBeenCalledTimes(calls)
  })

  it('reports identity errors and hides chat', async () => {
    const chat = {
      hasLoaded: true, hideMessageBubble: true, setUser: vi.fn(),
      reset: vi.fn(), toggle: vi.fn(), toggleBubbleVisibility: vi.fn(),
    }
    window.$chatwoot = chat
    window.chatwootSDK = { run: vi.fn() }
    render(<ChatwootWidget user={user} />)
    await waitFor(() => expect(chat.setUser).toHaveBeenCalled())
    window.dispatchEvent(new Event('chatwoot:error'))
    expect(await screen.findByRole('alert')).toHaveTextContent('could not verify')
    expect(chat.reset).toHaveBeenCalled()
    expect(chat.toggleBubbleVisibility).toHaveBeenLastCalledWith('hide')
  })

  it('reports a failed SDK download instead of silently hiding chat', async () => {
    render(<ChatwootWidget user={user} />)
    const script = document.querySelector<HTMLScriptElement>('script[src*="/packs/js/sdk.js"]')
    expect(script).not.toBeNull()
    script?.dispatchEvent(new Event('error'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load chat')
  })
})
