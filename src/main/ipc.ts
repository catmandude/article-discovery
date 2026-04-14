import { ipcMain, shell } from 'electron'
import { fetchLatest, fetchTrending, searchArticles } from './newsmesh'
import { fetchTopStories, fetchNewStories, fetchBestStories } from './hackernews'
import { cacheArticles, addBookmark, removeBookmark, getBookmarks, ArticleRow } from './database'

export function registerIpcHandlers(): void {
  ipcMain.handle('articles:latest', async (_event, category?: string, limit?: number) => {
    if (category === 'software') {
      const articles = await fetchNewStories(limit)
      cacheArticles(articles as ArticleRow[])
      return articles
    }
    const articles = await fetchLatest(category, limit)
    cacheArticles(articles as ArticleRow[])
    return articles
  })

  ipcMain.handle('articles:trending', async (_event, limit?: number) => {
    const articles = await fetchTrending(limit)
    cacheArticles(articles as ArticleRow[])
    return articles
  })

  ipcMain.handle('articles:hn-top', async (_event, limit?: number) => {
    const articles = await fetchTopStories(limit)
    cacheArticles(articles as ArticleRow[])
    return articles
  })

  ipcMain.handle('articles:hn-best', async (_event, limit?: number) => {
    const articles = await fetchBestStories(limit)
    cacheArticles(articles as ArticleRow[])
    return articles
  })

  ipcMain.handle('articles:search', async (_event, query: string) => {
    const articles = await searchArticles(query)
    cacheArticles(articles as ArticleRow[])
    return articles
  })

  ipcMain.handle('bookmarks:add', async (_event, article: ArticleRow) => {
    cacheArticles([article])
    addBookmark(article.article_id)
  })

  ipcMain.handle('bookmarks:remove', async (_event, articleId: string) => {
    removeBookmark(articleId)
  })

  ipcMain.handle('bookmarks:get-all', async () => {
    return getBookmarks()
  })

  ipcMain.handle('shell:open-external', async (_event, url: string) => {
    await shell.openExternal(url)
  })
}
