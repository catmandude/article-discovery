const BASE_URL = 'https://hacker-news.firebaseio.com/v0'

interface HNItem {
  id: number
  title?: string
  url?: string
  text?: string
  by?: string
  time?: number
  score?: number
  type?: string
  descendants?: number
}

interface Article {
  article_id: string
  title: string
  description: string | null
  link: string
  media_url: string | null
  published_date: string | null
  source: string
  category: string
  author: string | null
}

async function fetchItem(id: number): Promise<HNItem> {
  const response = await fetch(`${BASE_URL}/item/${id}.json`)
  return response.json()
}

async function fetchStoryIds(endpoint: string, limit: number): Promise<number[]> {
  const response = await fetch(`${BASE_URL}/${endpoint}.json`)
  const ids: number[] = await response.json()
  return ids.slice(0, limit)
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x2F;/g, '/')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function itemToArticle(item: HNItem): Article | null {
  if (!item.title) return null
  const description = item.text ? stripHtml(item.text) : null
  return {
    article_id: `hn_${item.id}`,
    title: item.title,
    description: description && description.length > 0 ? description : null,
    link: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
    media_url: null,
    published_date: item.time ? new Date(item.time * 1000).toISOString() : null,
    source: 'Hacker News',
    category: 'software',
    author: item.by || null
  }
}

async function fetchAndConvert(endpoint: string, limit: number): Promise<Article[]> {
  const ids = await fetchStoryIds(endpoint, limit)
  const items = await Promise.all(ids.map(fetchItem))
  return items.map(itemToArticle).filter((a): a is Article => a !== null)
}

export async function fetchTopStories(limit = 30): Promise<Article[]> {
  return fetchAndConvert('topstories', limit)
}

export async function fetchNewStories(limit = 30): Promise<Article[]> {
  return fetchAndConvert('newstories', limit)
}

export async function fetchBestStories(limit = 30): Promise<Article[]> {
  return fetchAndConvert('beststories', limit)
}
