function baseUrl(value: string, name: string) {
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error(`${name} must be an HTTP(S) URL without credentials.`)
  }
  return url.origin
}

export const config = {
  apiUrl: baseUrl(import.meta.env.VITE_API_URL || 'http://localhost:3003', 'VITE_API_URL'),
  chatwootUrl: baseUrl(import.meta.env.VITE_CHATWOOT_URL || 'http://localhost:3000', 'VITE_CHATWOOT_URL'),
}
