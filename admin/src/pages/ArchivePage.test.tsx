import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { ArchivePage } from './ArchivePage'
import { archiveFile, getFiles } from '../api/archive'

vi.mock('../api/archive', () => ({ getFiles: vi.fn(), archiveFile: vi.fn() }))
afterEach(() => { cleanup(); vi.resetAllMocks() })
beforeEach(() => {
  vi.mocked(getFiles).mockResolvedValue({
    page: 1, hasMore: false, destinations: [{ id: 'general', name: 'General' }, { id: 'cases', name: 'Cases' }],
    files: [{ id: 7, filename: 'test.pdf', size: 1024, archives: [] }],
  })
  vi.mocked(archiveFile).mockResolvedValue({ id: 1, path: 'cases/conversation-1/7-test.pdf' })
})
function renderPanel() {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><ArchivePage /></QueryClientProvider>)
}
function context(origin: string, id: number, source: MessageEventSource | null = window.parent) {
  fireEvent(window, new MessageEvent('message', {
    origin, source, data: JSON.stringify({ event: 'appContext', data: { conversation: { id } } }),
  }))
}
it('ignores context from other origins and non-parent frames', async () => {
  renderPanel()
  context('http://evil.example', 1)
  context('http://localhost:3000', 1, null)
  await act(async () => { await Promise.resolve() })
  expect(getFiles).not.toHaveBeenCalled()
  expect(screen.getByRole('status')).toHaveTextContent('Open this panel')
})
it('uses only validated parent conversation context and sends an archive ID/destination, not a URL', async () => {
  renderPanel()
  context('http://localhost:3000', 1)
  await screen.findByText('test.pdf')
  fireEvent.change(screen.getByLabelText('Destination'), { target: { value: 'cases' } })
  fireEvent.click(screen.getByText('Archive copy'))
  await waitFor(() => expect(archiveFile).toHaveBeenCalled())
  expect(vi.mocked(archiveFile).mock.calls[0][0]).toEqual({ conversationId: 1, attachmentId: 7, destination: 'cases' })
  expect(await screen.findByText(/Saved:/)).toHaveTextContent('audit #1')
})
it('rejects invalid conversation IDs and reloads files when the conversation changes', async () => {
  renderPanel()
  context('http://localhost:3000', -1)
  expect(screen.getByRole('alert')).toHaveTextContent('valid conversation')
  expect(getFiles).not.toHaveBeenCalled()
  context('http://localhost:3000', 1)
  await screen.findByText('test.pdf')
  context('http://localhost:3000', 2)
  await waitFor(() => expect(getFiles).toHaveBeenCalledWith(2, 1, expect.any(AbortSignal)))
})
it('clears the previous conversation when parent context is malformed', async () => {
  renderPanel()
  context('http://localhost:3000', 1)
  await screen.findByText('test.pdf')
  fireEvent(window, new MessageEvent('message', {
    origin: 'http://localhost:3000', source: window.parent, data: '{invalid',
  }))
  expect(screen.getByRole('alert')).toHaveTextContent('Invalid conversation context')
  expect(screen.queryByText('test.pdf')).not.toBeInTheDocument()
})
