import { Stack, TextInput, Skeleton, Alert, Text } from '@mantine/core'
import { IconSearch, IconAlertCircle } from '@tabler/icons-react'
import { useState } from 'react'
import { ArticleCard } from './ArticleCard'
import { useLatestArticles, useTrendingArticles, useSearchArticles } from '../hooks/useArticles'
import { useBookmarks, useAddBookmark, useRemoveBookmark } from '../hooks/useBookmarks'
import type { Article } from '../types'

interface ArticleListProps {
  activeView: string
  selectedArticle: Article | null
  onSelectArticle: (article: Article) => void
  savedArticles?: Article[]
}

export function ArticleList({ activeView, selectedArticle, onSelectArticle, savedArticles }: ArticleListProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const trending = useTrendingArticles()
  const latest = useLatestArticles(activeView !== 'trending' && activeView !== 'saved' ? activeView : undefined)
  const search = useSearchArticles(searchQuery)
  const bookmarks = useBookmarks()
  const addBookmark = useAddBookmark()
  const removeBookmark = useRemoveBookmark()

  const bookmarkedIds = new Set(bookmarks.data?.map((b) => b.article_id) ?? [])

  let articles: Article[] = []
  let isLoading = false
  let error: Error | null = null

  if (searchQuery) {
    articles = search.data ?? []
    isLoading = search.isLoading
    error = search.error as Error | null
  } else if (activeView === 'saved') {
    articles = savedArticles ?? bookmarks.data ?? []
    isLoading = bookmarks.isLoading
    error = bookmarks.error as Error | null
  } else if (activeView === 'trending') {
    articles = trending.data ?? []
    isLoading = trending.isLoading
    error = trending.error as Error | null
  } else {
    articles = latest.data ?? []
    isLoading = latest.isLoading
    error = latest.error as Error | null
  }

  const handleToggleBookmark = (article: Article) => {
    if (bookmarkedIds.has(article.article_id)) {
      removeBookmark.mutate(article.article_id)
    } else {
      addBookmark.mutate(article)
    }
  }

  return (
    <Stack gap="sm" p="sm" style={{ height: '100%', overflow: 'auto' }}>
      <TextInput
        placeholder="Search articles..."
        leftSection={<IconSearch size={16} />}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.currentTarget.value)}
      />

      {error && (
        <Alert icon={<IconAlertCircle size={16} />} color="red" title="Error">
          {error.message}
        </Alert>
      )}

      {isLoading && (
        <>
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} height={80} radius="md" />
          ))}
        </>
      )}

      {!isLoading && articles.length === 0 && (
        <Text c="dimmed" ta="center" mt="xl">
          {searchQuery ? 'No results found' : 'No articles to display'}
        </Text>
      )}

      {articles.map((article) => (
        <ArticleCard
          key={article.article_id}
          article={article}
          isSelected={selectedArticle?.article_id === article.article_id}
          isBookmarked={bookmarkedIds.has(article.article_id)}
          onSelect={() => onSelectArticle(article)}
          onToggleBookmark={() => handleToggleBookmark(article)}
        />
      ))}
    </Stack>
  )
}
