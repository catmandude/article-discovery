export interface Article {
  article_id: string
  title: string
  description: string | null
  link: string
  media_url: string | null
  published_date: string | null
  source: string | null
  category: string | null
  author: string | null
}

export interface Bookmark {
  id: number
  article_id: string
  created_at: string
}

export interface BookmarkedArticle extends Article {
  bookmark_id: number
  bookmarked_at: string
}

export interface ElectronAPI {
  getLatest: (category?: string, limit?: number) => Promise<Article[]>
  getTrending: (limit?: number) => Promise<Article[]>
  getHNTop: (limit?: number) => Promise<Article[]>
  getHNBest: (limit?: number) => Promise<Article[]>
  searchArticles: (query: string) => Promise<Article[]>
  addBookmark: (article: Article) => Promise<void>
  removeBookmark: (articleId: string) => Promise<void>
  getBookmarks: () => Promise<BookmarkedArticle[]>
  openExternal: (url: string) => Promise<void>
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
