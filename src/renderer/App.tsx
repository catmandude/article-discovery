import { useState } from 'react'
import { AppShell } from '@mantine/core'
import { Sidebar } from './components/Sidebar'
import { ArticleList } from './components/ArticleList'
import { ArticleDetail } from './components/ArticleDetail'
import { ArticleReader } from './components/ArticleReader'
import { useBookmarks, useAddBookmark, useRemoveBookmark } from './hooks/useBookmarks'
import type { Article } from './types'

export function App() {
  const [activeView, setActiveView] = useState('trending')
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [readingArticle, setReadingArticle] = useState<Article | null>(null)

  const bookmarks = useBookmarks()
  const addBookmark = useAddBookmark()
  const removeBookmark = useRemoveBookmark()

  const bookmarkedIds = new Set(bookmarks.data?.map((b) => b.article_id) ?? [])
  const isSelectedBookmarked = selectedArticle ? bookmarkedIds.has(selectedArticle.article_id) : false

  const handleToggleSelectedBookmark = () => {
    if (!selectedArticle) return
    if (isSelectedBookmarked) {
      removeBookmark.mutate(selectedArticle.article_id)
    } else {
      addBookmark.mutate(selectedArticle)
    }
  }

  const isReading = readingArticle !== null

  return (
    <AppShell
      navbar={{ width: 232, breakpoint: 0 }}
      aside={isReading ? undefined : { width: 370, breakpoint: 0 }}
      padding={0}
      styles={{
        navbar: {
          backgroundColor: 'var(--ad-sidebar-bg)',
          borderRight: '1px solid var(--ad-border)',
          zIndex: 10
        },
        aside: {
          backgroundColor: 'var(--ad-aside-bg)',
          borderLeft: '1px solid var(--ad-border)'
        },
        main: {
          backgroundColor: 'var(--ad-main-bg)'
        }
      }}
    >
      <AppShell.Navbar>
        <Sidebar activeView={activeView} onViewChange={(view) => {
          setActiveView(view)
          setReadingArticle(null)
        }} />
      </AppShell.Navbar>

      <AppShell.Main style={{ height: '100vh' }}>
        {isReading ? (
          <ArticleReader
            article={readingArticle}
            onBack={() => setReadingArticle(null)}
          />
        ) : (
          <ArticleList
            activeView={activeView}
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
          />
        )}
      </AppShell.Main>

      {!isReading && (
        <AppShell.Aside>
          <ArticleDetail
            article={selectedArticle}
            isBookmarked={isSelectedBookmarked}
            onToggleBookmark={handleToggleSelectedBookmark}
            onRead={() => selectedArticle && setReadingArticle(selectedArticle)}
          />
        </AppShell.Aside>
      )}
    </AppShell>
  )
}
