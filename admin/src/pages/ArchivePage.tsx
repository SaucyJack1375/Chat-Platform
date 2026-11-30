import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { archiveFile, getFiles } from '../api/archive'
import { config } from '../config'

export function ArchivePage() {
  const [conversationId, setConversationId] = useState<number>()
  const [contextError, setContextError] = useState('')
  const [page, setPage] = useState(1)
  const [destination, setDestination] = useState('general')
  const client = useQueryClient()
  useEffect(() => {
    function receive(event: MessageEvent<unknown>) {
      if (event.origin !== config.chatwootUrl || event.source !== window.parent) return
      let payload: unknown = event.data
      if (typeof payload === 'string') {
        try { payload = JSON.parse(payload) }
        catch {
          setContextError('Invalid conversation context received from Chatwoot.')
          setConversationId(undefined)
          return
        }
      }
      if (!payload || typeof payload !== 'object' || !('event' in payload) || payload.event !== 'appContext') return
      if (!('data' in payload) || !payload.data || typeof payload.data !== 'object' ||
          !('conversation' in payload.data) || !payload.data.conversation || typeof payload.data.conversation !== 'object' ||
          !('id' in payload.data.conversation) || typeof payload.data.conversation.id !== 'number' ||
          !Number.isSafeInteger(payload.data.conversation.id) || payload.data.conversation.id <= 0) {
        setContextError('Chatwoot did not provide a valid conversation.')
        setConversationId(undefined)
        return
      }
      setContextError('')
      setConversationId(payload.data.conversation.id)
      setPage(1)
    }
    window.addEventListener('message', receive)
    window.parent.postMessage('chatwoot-dashboard-app:fetch-info', config.chatwootUrl)
    return () => window.removeEventListener('message', receive)
  }, [])
  const files = useQuery({
    queryKey: ['files', conversationId, page],
    queryFn: ({ signal }) => {
      if (!conversationId) throw new Error('Select a conversation first.')
      return getFiles(conversationId, page, signal)
    },
    enabled: !!conversationId,
    retry: false,
  })
  const move = useMutation({
    mutationFn: archiveFile,
    onSuccess: async (_receipt, variables) => {
      await client.invalidateQueries({ queryKey: ['files', variables.conversationId] })
    },
  })
  return (
    <main className="archive-page">
      <p className="eyebrow">FILE ARCHIVER</p>
      <h1>{conversationId ? `Conversation #${conversationId}` : 'Conversation files'}</h1>
      <p className="muted">Save an audited copy. The original attachment stays in Chatwoot.</p>
      {contextError && <p role="alert" className="error">{contextError}</p>}
      {!conversationId && !contextError && <p role="status">Open this panel from a conversation in Chatwoot.</p>}
      {conversationId && <>
        <label htmlFor="archive-destination">Destination</label>{' '}
        <select id="archive-destination" value={destination} disabled={move.isPending} onChange={(event) => setDestination(event.target.value)}>
          {(files.data?.destinations ?? [{ id: 'general', name: 'General' }, { id: 'cases', name: 'Cases' }]).map((item) =>
            <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>{' '}
        <button className="secondary" disabled={files.isFetching || move.isPending} onClick={() => { void files.refetch() }}>Refresh</button>
        {files.isPending && <p role="status">Loading attachments...</p>}
        {files.error && <p role="alert" className="error">{files.error.message}</p>}
        {move.error && move.variables?.conversationId === conversationId && <p role="alert" className="error">{move.error.message} You can retry to finish a partial archive safely.</p>}
        {move.data && move.variables?.conversationId === conversationId && <p role="status" className="archive-success">Saved: {move.data.path} (audit #{move.data.id})</p>}
        {files.data && <div className="table-scroll"><table>
          <thead><tr><th>Client file</th><th>Size</th><th>Archive</th></tr></thead>
          <tbody>{files.data.files.map((file) => {
            const existing = file.archives.find((item) => item.destination === destination)
            return <tr key={file.id}>
              <td className="filename">{file.filename}</td><td>{Math.ceil(file.size / 1024)} KiB</td>
              <td><button disabled={move.isPending || !!existing?.complete} onClick={() => move.mutate({
                conversationId, attachmentId: file.id, destination,
              })}>{existing?.complete ? 'Archived' : existing?.copied ? 'Finish audit note' : 'Archive copy'}</button>
                {existing?.path && <small className="archive-path">{existing.path}</small>}</td>
            </tr>
          })}</tbody>
        </table>{files.data.files.length === 0 && <p>No client files on this page.</p>}
          <div className="pagination">
            <button className="secondary" disabled={page === 1 || move.isPending} onClick={() => setPage((value) => value - 1)}>Previous</button>
            <span>Page {page}</span>
            <button className="secondary" disabled={!files.data.hasMore || move.isPending} onClick={() => setPage((value) => value + 1)}>Next</button>
          </div>
        </div>}
      </>}
    </main>
  )
}
