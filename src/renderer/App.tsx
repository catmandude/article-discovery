import { useState } from 'react'
import { AppShell } from '@mantine/core'
import { Sidebar } from './components/Sidebar'
import { ArticleList } from './components/ArticleList'
import { ArticleDetail } from './components/ArticleDetail'
import { useBookmarks, useAddBookmark, useRemoveBookmark } from './hooks/useBookmarks'
import type { Article } from './types'

export function App() {
  const [activeView, setActiveView] = useState('trending')
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)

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

  return (
    <AppShell
      navbar={{ width: 200, breakpoint: 0 }}
      aside={{ width: 320, breakpoint: 0 }}
      padding={0}
    >
      <AppShell.Navbar p="xs">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
      </AppShell.Navbar>

      <AppShell.Main>
        <ArticleList
          activeView={activeView}
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />
      </AppShell.Main>

      <AppShell.Aside>
        <ArticleDetail
          article={selectedArticle}
          isBookmarked={isSelectedBookmarked}
          onToggleBookmark={handleToggleSelectedBookmark}
        />
      </AppShell.Aside>
    </AppShell>
  )
}
