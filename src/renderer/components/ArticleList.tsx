import { Stack, TextInput, Text, Group, Box } from '@mantine/core'
import { IconSearch, IconAlertTriangle, IconFlame, IconBookmark, IconWorld } from '@tabler/icons-react'
import { useState } from 'react'
import { ArticleCard } from './ArticleCard'
import { useLatestArticles, useTrendingArticles, useHNTopStories, useSearchArticles } from '../hooks/useArticles'
import { useBookmarks, useAddBookmark, useRemoveBookmark } from '../hooks/useBookmarks'
import type { Article } from '../types'

const VIEW_TITLES: Record<string, string> = {
  trending: 'Trending',
  world: 'World News',
  politics: 'Politics',
  technology: 'Technology',
  software: 'Software',
  science: 'Science',
  business: 'Business',
  health: 'Health',
  sports: 'Sports',
  saved: 'Saved Articles'
}

const VIEW_ICONS: Record<string, typeof IconFlame> = {
  trending: IconFlame,
  saved: IconBookmark
}

interface ArticleListProps {
  activeView: string
  selectedArticle: Article | null
  onSelectArticle: (article: Article) => void
  savedArticles?: Article[]
}

export function ArticleList({ activeView, selectedArticle, onSelectArticle, savedArticles }: ArticleListProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const trending = useTrendingArticles()
  const latest = useLatestArticles(activeView !== 'trending' && activeView !== 'saved' && activeView !== 'software' ? activeView : undefined)
  const hnTop = useHNTopStories()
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
  } else if (activeView === 'software') {
    articles = hnTop.data ?? []
    isLoading = hnTop.isLoading
    error = hnTop.error as Error | null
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

  const title = searchQuery ? `Results for "${searchQuery}"` : VIEW_TITLES[activeView] || activeView
  const ViewIcon = VIEW_ICONS[activeView] || IconWorld

  return (
    <Stack gap={0} style={{ height: '100%', overflow: 'hidden' }}>
      <Box p="md" pb="sm" style={{ flexShrink: 0 }}>
        <Group justify="space-between" align="center" mb="sm">
          <Group gap={8} align="center">
            <Text
              fw={700}
              style={{
                fontFamily: '"Newsreader", Georgia, serif',
                fontSize: '1.35rem',
                letterSpacing: '-0.02em',
                color: 'var(--ad-text-primary)'
              }}
            >
              {title}
            </Text>
          </Group>
          {!isLoading && articles.length > 0 && (
            <Text
              size="xs"
              fw={500}
              style={{
                color: 'var(--ad-text-muted)',
                fontVariantNumeric: 'tabular-nums'
              }}
            >
              {articles.length}
            </Text>
          )}
        </Group>
        <TextInput
          className="search-input"
          placeholder="Search articles..."
          leftSection={<IconSearch size={15} style={{ color: 'var(--ad-text-muted)' }} />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
          size="sm"
          radius="md"
          styles={{
            input: {
              backgroundColor: 'var(--ad-bg-surface)',
              borderColor: 'var(--ad-border)',
              fontSize: '0.84rem',
              height: 38
            }
          }}
        />
      </Box>

      <Stack gap={6} px="md" pb="md" style={{ flex: 1, overflow: 'auto' }}>
        {error && (
          <Box
            p="sm"
            style={{
              borderRadius: 8,
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <IconAlertTriangle size={15} style={{ color: '#ef4444', flexShrink: 0 }} />
            <Text size="xs" style={{ color: '#ef4444' }}>{error.message}</Text>
          </Box>
        )}

        {isLoading && (
          <>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="skeleton-shimmer"
                style={{
                  height: 88,
                  opacity: 1 - i * 0.12,
                  animationDelay: `${i * 80}ms`
                }}
              />
            ))}
          </>
        )}

        {!isLoading && articles.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">
              <ViewIcon size={22} stroke={1.5} />
            </div>
            <Text
              size="sm"
              ta="center"
              style={{
                color: 'var(--ad-text-muted)',
                fontStyle: 'italic',
                fontFamily: '"Newsreader", Georgia, serif'
              }}
            >
              {searchQuery ? 'No articles match your search' : 'No articles to display'}
            </Text>
          </div>
        )}

        {articles.map((article, i) => (
          <ArticleCard
            key={article.article_id}
            article={article}
            isSelected={selectedArticle?.article_id === article.article_id}
            isBookmarked={bookmarkedIds.has(article.article_id)}
            onSelect={() => onSelectArticle(article)}
            onToggleBookmark={() => handleToggleBookmark(article)}
            index={i}
          />
        ))}
      </Stack>
    </Stack>
  )
}
