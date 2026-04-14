import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  getLatest: (category?: string, limit?: number) =>
    ipcRenderer.invoke('articles:latest', category, limit),
  getTrending: (limit?: number) =>
    ipcRenderer.invoke('articles:trending', limit),
  getHNTop: (limit?: number) =>
    ipcRenderer.invoke('articles:hn-top', limit),
  getHNBest: (limit?: number) =>
    ipcRenderer.invoke('articles:hn-best', limit),
  searchArticles: (query: string) =>
    ipcRenderer.invoke('articles:search', query),
  addBookmark: (article: unknown) =>
    ipcRenderer.invoke('bookmarks:add', article),
  removeBookmark: (articleId: string) =>
    ipcRenderer.invoke('bookmarks:remove', articleId),
  getBookmarks: () =>
    ipcRenderer.invoke('bookmarks:get-all'),
  openExternal: (url: string) =>
    ipcRenderer.invoke('shell:open-external', url)
})
