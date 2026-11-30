import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

vi.stubEnv('VITE_API_URL', 'http://localhost:3003')
vi.stubEnv('VITE_CHATWOOT_URL', 'http://localhost:3000')
vi.stubEnv('VITE_CHATWOOT_WEBSITE_TOKEN', 'test-website-token')

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  delete window.$chatwoot
  delete window.chatwootSDK
})
