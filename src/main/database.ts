import initSqlJs, { Database as SqlJsDatabase } from 'sql.js'
import { app } from 'electron'
import path from 'path'
import fs from 'fs'

let db: SqlJsDatabase
let dbPath: string

function saveDatabase(): void {
  const data = db.export()
  fs.writeFileSync(dbPath, Buffer.from(data))
}

export async function initDatabase(): Promise<void> {
  dbPath = path.join(app.getPath('userData'), 'article-discovery.db')

  const SQL = await initSqlJs()

  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath)
    db = new SQL.Database(buffer)
  } else {
    db = new SQL.Database()
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS articles (
      article_id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      link TEXT NOT NULL,
      media_url TEXT,
      published_date TEXT,
      source TEXT,
      category TEXT,
      author TEXT,
      fetched_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      article_id TEXT NOT NULL REFERENCES articles(article_id),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(article_id)
    );
  `)
  saveDatabase()
}

export interface ArticleRow {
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

export function cacheArticles(articles: ArticleRow[]): void {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO articles (article_id, title, description, link, media_url, published_date, source, category, author)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  for (const a of articles) {
    stmt.run([a.article_id, a.title, a.description, a.link, a.media_url, a.published_date, a.source, a.category, a.author])
  }
  stmt.free()
  saveDatabase()
}

export function addBookmark(articleId: string): void {
  db.run('INSERT OR IGNORE INTO bookmarks (article_id) VALUES (?)', [articleId])
  saveDatabase()
}

export function removeBookmark(articleId: string): void {
  db.run('DELETE FROM bookmarks WHERE article_id = ?', [articleId])
  saveDatabase()
}

export interface BookmarkedArticleRow extends ArticleRow {
  bookmark_id: number
  bookmarked_at: string
}

export function getBookmarks(): BookmarkedArticleRow[] {
  const results = db.exec(`
    SELECT a.article_id, a.title, a.description, a.link, a.media_url, a.published_date, a.source, a.category, a.author,
           b.id as bookmark_id, b.created_at as bookmarked_at
    FROM bookmarks b
    JOIN articles a ON a.article_id = b.article_id
    ORDER BY b.created_at DESC
  `)

  if (results.length === 0) return []

  const columns = results[0].columns
  return results[0].values.map((row) => {
    const obj: Record<string, unknown> = {}
    columns.forEach((col, i) => {
      obj[col] = row[i]
    })
    return obj as unknown as BookmarkedArticleRow
  })
}
