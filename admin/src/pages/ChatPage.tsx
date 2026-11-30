import { useEffect, useRef, useState } from 'react'
import { getChatSso } from '../api/admin'

export function ChatPage() {
  const [url, setUrl] = useState<string>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)
  const [opening, setOpening] = useState(false)
  const fallbackRequest = useRef<AbortController | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    void getChatSso(controller.signal).then((link) => {
      if (!controller.signal.aborted) setUrl(link)
    }).catch((cause: unknown) => {
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'SSO failed.')
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false)
    })
    return () => { controller.abort(); fallbackRequest.current?.abort() }
  }, [attempt])

  function retry() {
    setUrl(undefined)
    setError('')
    setLoading(true)
    setAttempt((value) => value + 1)
  }
  async function openTab() {
    // Reserve a tab during the click to avoid popup blocking after the network request.
    const tab = window.open('about:blank', '_blank')
    if (!tab) { setError('Allow popups to open the inbox in a new tab.'); return }
    tab.opener = null
    const controller = new AbortController()
    fallbackRequest.current = controller
    setOpening(true)
    setError('')
    try {
      const fresh = await getChatSso(controller.signal)
      if (!controller.signal.aborted) tab.location.replace(fresh)
    } catch (cause) {
      tab.close()
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'SSO failed.')
    } finally {
      if (controller.signal.aborted) tab.close()
      else setOpening(false)
    }
  }
  return (
    <main className="chat-page">
      <section className="chat-tools">
        <div><h1>Team inbox</h1><p className="muted">If embedding is blocked by your browser, open a fresh session in a new tab.</p></div>
        <button className="secondary" disabled={opening} onClick={() => { void openTab() }}>{opening ? 'Opening...' : 'Open in new tab'}</button>
      </section>
      {loading && <p role="status">Connecting to your inbox...</p>}
      {error && <div role="alert" className="error"><strong>Chat unavailable - are you on the office network?</strong><p>{error}</p><button onClick={retry}>Retry embedded inbox</button></div>}
      {url && <iframe title="Chatwoot agent inbox" src={url} allow="camera;microphone" referrerPolicy="no-referrer" />}
    </main>
  )
}
