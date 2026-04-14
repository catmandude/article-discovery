const BASE_URL = 'https://api.newsmesh.co/v1'
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

function getApiKey(): string {
  const key = process.env.NEWSMESH_API_KEY
  if (!key) {
    throw new Error('NEWSMESH_API_KEY environment variable is not set')
  }
  return key
}

interface NewsMeshArticle {
  article_id: string
  title: string
  description: string | null
  link: string
  media_url: string | null
  published_date: string | null
  source: string | null
  category: string | null
  topics: string[] | null
  author: string | null
}

const cache = new Map<string, { data: NewsMeshArticle[]; ts: number }>()

function getCached(key: string): NewsMeshArticle[] | null {
  const entry = cache.get(key)
  if (entry && Date.now() - entry.ts < CACHE_TTL) {
    return entry.data
  }
  cache.delete(key)
  return null
}

function setCache(key: string, data: NewsMeshArticle[]): void {
  cache.set(key, { data, ts: Date.now() })
}

async function apiFetch(endpoint: string, params: Record<string, string> = {}): Promise<NewsMeshArticle[]> {
  const cacheKey = `${endpoint}:${JSON.stringify(params)}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  const url = new URL(`${BASE_URL}/${endpoint}`)
  url.searchParams.set('apiKey', getApiKey())
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value)
  }

  let lastError: Error | null = null
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) {
      await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)))
    }

    const response = await fetch(url.toString())

    if (response.status === 429) {
      lastError = new Error('Rate limited — retrying...')
      continue
    }

    if (!response.ok) {
      throw new Error(`NewsMesh API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    const articles: NewsMeshArticle[] = Array.isArray(data) ? data : data.articles ?? data.data ?? []
    setCache(cacheKey, articles)
    return articles
  }

  throw lastError ?? new Error('NewsMesh API request failed after retries')
}

export async function fetchLatest(category?: string, limit?: number): Promise<NewsMeshArticle[]> {
  const params: Record<string, string> = {}
  if (category) params.category = category
  if (limit) params.limit = String(limit)
  return apiFetch('latest', params)
}

export async function fetchTrending(limit?: number): Promise<NewsMeshArticle[]> {
  const params: Record<string, string> = {}
  if (limit) params.limit = String(limit)
  return apiFetch('trending', params)
}

export async function searchArticles(query: string, opts?: { limit?: number }): Promise<NewsMeshArticle[]> {
  const params: Record<string, string> = { q: query }
  if (opts?.limit) params.limit = String(opts.limit)
  return apiFetch('search', params)
}
