import { useEffect, useState } from 'react'
import type { User } from '../api/auth'
import { chatwootConfig } from '../config'
import { loadChatwoot, resetChatwoot } from './chatwoot-sdk'

export type ChatUser = User & { chatwootIdentifier: string; chatwootHash: string }

export function ChatwootWidget({ user }: { user: ChatUser }) {
  const [error, setError] = useState('')
  const { name, email, chatwootIdentifier, chatwootHash } = user

  useEffect(() => {
    let active = true
    const timer = window.setTimeout(() => {
      setError('Chat is taking too long to load. Check Chatwoot and reload this page.')
    }, 20000)

    function fail(message: string) {
      window.clearTimeout(timer)
      setError(message)
      resetChatwoot()
    }
    function identify() {
      if (!active || !window.$chatwoot?.hasLoaded) return
      window.clearTimeout(timer)
      try {
        window.$chatwoot.setUser(chatwootIdentifier, { name, email, identifier_hash: chatwootHash })
        window.$chatwoot.toggleBubbleVisibility('show')
        setError('')
      } catch (cause) {
        fail(cause instanceof Error ? cause.message : 'Chat identity could not be set.')
      }
    }
    function onError() {
      fail('Chat could not verify your account. Check the API inbox key and Chatwoot configuration.')
    }

    window.addEventListener('chatwoot:ready', identify)
    window.addEventListener('chatwoot:error', onError)
    async function start() {
      try {
        const options = chatwootConfig()
        window.chatwootSettings = { hideMessageBubble: true, showUnreadMessagesDialog: false }
        await loadChatwoot(options.baseUrl)
        if (!active) return
        if (!window.chatwootSDK) throw new Error('Chatwoot SDK is unavailable.')
        window.chatwootSDK.run(options)
        identify()
      } catch (cause) {
        if (active) fail(cause instanceof Error ? cause.message : 'Chat is unavailable.')
      }
    }
    void start()
    return () => {
      active = false
      window.clearTimeout(timer)
      window.removeEventListener('chatwoot:ready', identify)
      window.removeEventListener('chatwoot:error', onError)
      resetChatwoot()
    }
  }, [name, email, chatwootIdentifier, chatwootHash])

  return error ? <p role="alert" className="error">{error}</p> : null
}
