interface Chatwoot {
  hasLoaded: boolean
  hideMessageBubble: boolean
  setUser: (identifier: string, user: { name: string; email: string; identifier_hash: string }) => void
  reset: () => void
  toggle: (state: 'open' | 'close') => void
  toggleBubbleVisibility: (visibility: 'show' | 'hide') => void
}

declare global {
  interface Window {
    $chatwoot?: Chatwoot
    chatwootSDK?: { run: (options: { websiteToken: string; baseUrl: string }) => void }
    chatwootSettings?: { hideMessageBubble: boolean; showUnreadMessagesDialog: boolean }
  }
}

let sdkPromise: Promise<void> | undefined

export function loadChatwoot(baseUrl: string): Promise<void> {
  if (window.chatwootSDK) return Promise.resolve()
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = `${baseUrl}/packs/js/sdk.js`
      script.async = true
      script.onload = () => {
        if (window.chatwootSDK) resolve()
        else reject(new Error('Chatwoot loaded without its SDK.'))
      }
      script.onerror = () => {
        script.remove()
        sdkPromise = undefined
        reject(new Error('Could not load chat. Check that Chatwoot is running.'))
      }
      document.head.appendChild(script)
    })
  }
  return sdkPromise
}

export function resetChatwoot() {
  const chat = window.$chatwoot
  if (!chat) return
  chat.hideMessageBubble = true
  if (chat.hasLoaded) {
    chat.toggle('close')
    chat.toggleBubbleVisibility('hide')
  }
  chat.reset()
}
