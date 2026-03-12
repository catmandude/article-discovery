import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Article, BookmarkedArticle } from '../types'

export function useBookmarks() {
  return useQuery<BookmarkedArticle[]>({
    queryKey: ['bookmarks'],
    queryFn: () => window.electronAPI.getBookmarks()
  })
}

export function useAddBookmark() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (article: Article) => window.electronAPI.addBookmark(article),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
    }
  })
}

export function useRemoveBookmark() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (articleId: string) => window.electronAPI.removeBookmark(articleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
    }
  })
}
