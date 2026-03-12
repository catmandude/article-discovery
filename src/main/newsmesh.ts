const BASE_URL = 'https://api.newsmesh.co/v1'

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

async function apiFetch(endpoint: string, params: Record<string, string> = {}): Promise<NewsMeshArticle[]> {
  const url = new URL(`${BASE_URL}/${endpoint}`)
  url.searchParams.set('apiKey', getApiKey())
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value)
  }

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`NewsMesh API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return Array.isArray(data) ? data : data.articles ?? data.data ?? []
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
