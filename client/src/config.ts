function requiredUrl(value: string | undefined, name: string): string {
  if (!value) throw new Error(`Missing ${name}. Configure the client environment and restart Vite.`)
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`${name} must be an HTTP(S) URL.`)
  return value.replace(/\/$/, '')
}

export const config = {
  apiUrl: requiredUrl(import.meta.env.VITE_API_URL, 'VITE_API_URL'),
  chatwootUrl: import.meta.env.VITE_CHATWOOT_URL,
  websiteToken: import.meta.env.VITE_CHATWOOT_WEBSITE_TOKEN,
}

export function chatwootConfig() {
  const baseUrl = requiredUrl(config.chatwootUrl, 'VITE_CHATWOOT_URL')
  if (!config.websiteToken || config.websiteToken === 'replace_with_public_website_token') {
    throw new Error('Configure VITE_CHATWOOT_WEBSITE_TOKEN with your public Website inbox token.')
  }
  return { baseUrl, websiteToken: config.websiteToken }
}
