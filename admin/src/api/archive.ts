import { apiRequest } from './client'

export interface ArchiveFile {
  id: number
  filename: string
  size: number
  archives: { destination: string; path: string | null; copied: boolean; complete: boolean }[]
}
export interface FileListing {
  page: number
  hasMore: boolean
  destinations: { id: string; name: string }[]
  files: ArchiveFile[]
}

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}
function isFile(value: unknown): value is ArchiveFile {
  return isObject(value) && typeof value.id === 'number' && typeof value.filename === 'string' &&
    typeof value.size === 'number' && Array.isArray(value.archives) && value.archives.every((item: unknown) =>
      isObject(item) && typeof item.destination === 'string' &&
      (item.path === null || typeof item.path === 'string') &&
      typeof item.copied === 'boolean' && typeof item.complete === 'boolean')
}
export async function getFiles(conversationId: number, page: number, signal?: AbortSignal): Promise<FileListing> {
  const result = await apiRequest(`/chat/files?conversationId=${conversationId}&page=${page}`, { signal })
  if (!isObject(result) || typeof result.page !== 'number' || typeof result.hasMore !== 'boolean' ||
      !Array.isArray(result.files) || !result.files.every(isFile) ||
      !Array.isArray(result.destinations) || !result.destinations.every((value: unknown) =>
        isObject(value) && typeof value.id === 'string' && typeof value.name === 'string')) {
    throw new Error('The API returned an invalid file list.')
  }
  return {
    page: result.page, hasMore: result.hasMore, files: result.files,
    destinations: result.destinations.map((item: { id: string; name: string }) => ({ id: item.id, name: item.name })),
  }
}
export async function archiveFile(payload: { conversationId: number; attachmentId: number; destination: string }) {
  const result = await apiRequest('/chat/archive-file', { method: 'POST', body: JSON.stringify(payload) })
  if (!isObject(result) || typeof result.id !== 'number' || typeof result.path !== 'string' ||
      !['archived', 'already-archived'].includes(String(result.status))) {
    throw new Error('The API returned an invalid archive receipt.')
  }
  return { id: result.id, path: result.path }
}
