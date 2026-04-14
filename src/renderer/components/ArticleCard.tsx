import { Text, ActionIcon } from '@mantine/core'
import { IconBookmark, IconBookmarkFilled } from '@tabler/icons-react'
import type { Article } from '../types'

interface ArticleCardProps {
  article: Article
  isSelected: boolean
  isBookmarked: boolean
  onSelect: () => void
  onToggleBookmark: () => void
  index?: number
}

function formatRelativeDate(dateStr: string | null): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 7) return `${diffDays}d`
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function getDomain(url: string | null): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname.replace('www.', '')
  } catch {
    return null
  }
}

export function ArticleCard({ article, isSelected, isBookmarked, onSelect, onToggleBookmark, index = 0 }: ArticleCardProps) {
  const domain = getDomain(article.link)
  const relDate = formatRelativeDate(article.published_date)

  const metaParts: string[] = []
  if (article.source) metaParts.push(article.source)
  if (relDate) metaParts.push(relDate)
  if (domain && domain !== article.source?.toLowerCase()) metaParts.push(domain)

  return (
    <div
      className={`article-card article-card-enter ${isSelected ? 'selected' : ''}`}
      style={{
        padding: '12px 14px',
        animationDelay: `${index * 35}ms`
      }}
      onClick={onSelect}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        {article.media_url && (
          <div
            className="article-thumb"
            style={{
              width: 88,
              height: 72,
              borderRadius: 7,
              overflow: 'hidden',
              flexShrink: 0,
              background: 'var(--ad-bg-hover)'
            }}
          >
            <img
              src={article.media_url}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6, marginBottom: 4 }}>
            <Text
              fw={600}
              lineClamp={2}
              style={{
                flex: 1,
                fontFamily: '"Newsreader", Georgia, serif',
                fontSize: '0.92rem',
                lineHeight: 1.38,
                color: 'var(--ad-text-primary)',
                letterSpacing: '-0.01em'
              }}
            >
              {article.title}
            </Text>
            <ActionIcon
              className="bookmark-btn"
              variant="subtle"
              color={isBookmarked ? 'gold' : 'gray'}
              onClick={(e) => {
                e.stopPropagation()
                onToggleBookmark()
              }}
              size="xs"
              radius="sm"
              style={{ flexShrink: 0, marginTop: 1, opacity: isBookmarked ? 1 : 0.4 }}
            >
              {isBookmarked ? <IconBookmarkFilled size={13} /> : <IconBookmark size={13} />}
            </ActionIcon>
          </div>

          {article.description && (
            <Text
              lineClamp={2}
              mb={6}
              style={{
                color: 'var(--ad-text-secondary)',
                fontSize: '0.78rem',
                lineHeight: 1.55
              }}
            >
              {article.description}
            </Text>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap' }}>
            {metaParts.map((part, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>
                {i > 0 && <span className="meta-dot" style={{ margin: '0 6px' }} />}
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: i === 0 ? 600 : 400,
                    color: i === 0 ? 'var(--ad-accent)' : 'var(--ad-text-muted)',
                    fontFamily: '"Outfit", system-ui, sans-serif',
                    letterSpacing: '0.01em'
                  }}
                >
                  {part}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
