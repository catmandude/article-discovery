import { useQuery } from '@tanstack/react-query'
import type { Article } from '../types'

export function useLatestArticles(category?: string) {
  return useQuery<Article[]>({
    queryKey: ['articles', 'latest', category],
    queryFn: () => window.electronAPI.getLatest(category),
    enabled: !!category
  })
}

export function useTrendingArticles() {
  return useQuery<Article[]>({
    queryKey: ['articles', 'trending'],
    queryFn: () => window.electronAPI.getTrending()
  })
}

export function useSearchArticles(query: string) {
  return useQuery<Article[]>({
    queryKey: ['articles', 'search', query],
    queryFn: () => window.electronAPI.searchArticles(query),
    enabled: query.length > 0
  })
}
