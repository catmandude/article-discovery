import { Stack, Text, Group, Button, Box } from '@mantine/core'
import { IconExternalLink, IconBookmark, IconBookmarkFilled, IconBook, IconClock, IconUser, IconCategory } from '@tabler/icons-react'
import type { Article } from '../types'

interface ArticleDetailProps {
  article: Article | null
  isBookmarked: boolean
  onToggleBookmark: () => void
  onRead?: () => void
}

export function ArticleDetail({ article, isBookmarked, onToggleBookmark, onRead }: ArticleDetailProps) {
  if (!article) {
    return (
      <Stack align="center" justify="center" h="100%" p="xl" gap="sm">
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: 'var(--ad-accent-soft)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <IconBook size={18} style={{ color: 'var(--ad-accent)' }} />
        </div>
        <Text
          ta="center"
          size="sm"
          style={{
            color: 'var(--ad-text-muted)',
            fontFamily: '"Newsreader", Georgia, serif',
            fontStyle: 'italic',
            maxWidth: 200,
            lineHeight: 1.5
          }}
        >
          Select an article to read
        </Text>
      </Stack>
    )
  }

  return (
    <Stack gap={0} style={{ height: '100%', overflow: 'auto' }} className="fade-in">
      {article.media_url && (
        <div className="detail-hero-wrapper">
          <img
            className="detail-hero-img"
            src={article.media_url}
            alt=""
            onError={(e) => {
              (e.target as HTMLImageElement).parentElement!.style.display = 'none'
            }}
          />
        </div>
      )}

      <Stack p="lg" gap="md" style={{ flex: 1 }}>
        <Text
          fw={600}
          style={{
            fontFamily: '"Newsreader", Georgia, serif',
            fontSize: '1.2rem',
            lineHeight: 1.35,
            letterSpacing: '-0.015em',
            color: 'var(--ad-text-primary)'
          }}
        >
          {article.title}
        </Text>

        <Group gap={6}>
          {article.source && (
            <span className="source-badge">{article.source}</span>
          )}
          {article.category && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '3px 8px',
                borderRadius: 4,
                border: '1px solid var(--ad-border)',
                color: 'var(--ad-text-muted)',
                fontSize: '0.7rem',
                fontWeight: 500,
                fontFamily: '"Outfit", system-ui, sans-serif',
                textTransform: 'capitalize'
              }}
            >
              {article.category}
            </span>
          )}
        </Group>

        <Group gap="lg">
          {article.published_date && (
            <Group gap={5}>
              <IconClock size={12} style={{ color: 'var(--ad-text-muted)' }} />
              <Text
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--ad-text-secondary)',
                  fontFamily: '"Outfit", system-ui, sans-serif'
                }}
              >
                {new Date(article.published_date).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </Text>
            </Group>
          )}
          {article.author && (
            <Group gap={5}>
              <IconUser size={12} style={{ color: 'var(--ad-text-muted)' }} />
              <Text
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--ad-text-secondary)',
                  fontFamily: '"Outfit", system-ui, sans-serif'
                }}
              >
                {article.author}
              </Text>
            </Group>
          )}
        </Group>

        <div style={{
          height: 1,
          background: 'var(--ad-border)',
          margin: '4px 0'
        }} />

        {article.description && (
          <Text
            style={{
              fontSize: '0.88rem',
              lineHeight: 1.75,
              color: 'var(--ad-text-secondary)',
              fontFamily: '"Newsreader", Georgia, serif'
            }}
          >
            {article.description}
          </Text>
        )}

        <Box mt="auto" pt="md">
          <Stack gap={8}>
            <Button
              fullWidth
              variant="filled"
              color="gold"
              leftSection={<IconBook size={15} />}
              onClick={onRead}
              radius="md"
              size="sm"
              styles={{
                root: {
                  color: '#1c1917',
                  fontWeight: 700,
                  height: 40,
                  fontSize: '0.84rem'
                }
              }}
            >
              Read Article
            </Button>
            <Group grow gap={8}>
              <Button
                variant="default"
                leftSection={<IconExternalLink size={14} />}
                onClick={() => window.electronAPI.openExternal(article.link)}
                radius="md"
                size="xs"
                styles={{
                  root: {
                    borderColor: 'var(--ad-border)',
                    backgroundColor: 'transparent',
                    color: 'var(--ad-text-secondary)',
                    fontSize: '0.78rem',
                    height: 34,
                    '&:hover': {
                      backgroundColor: 'var(--ad-bg-hover)',
                      borderColor: 'var(--ad-border-hover)'
                    }
                  }
                }}
              >
                Browser
              </Button>
              <Button
                variant={isBookmarked ? 'light' : 'default'}
                color={isBookmarked ? 'gold' : undefined}
                leftSection={isBookmarked ? <IconBookmarkFilled size={14} /> : <IconBookmark size={14} />}
                onClick={onToggleBookmark}
                radius="md"
                size="xs"
                styles={{
                  root: {
                    borderColor: isBookmarked ? undefined : 'var(--ad-border)',
                    backgroundColor: isBookmarked ? 'var(--ad-accent-soft)' : 'transparent',
                    color: isBookmarked ? 'var(--ad-accent)' : 'var(--ad-text-secondary)',
                    fontSize: '0.78rem',
                    height: 34,
                    ...(!isBookmarked && {
                      '&:hover': {
                        backgroundColor: 'var(--ad-bg-hover)',
                        borderColor: 'var(--ad-border-hover)'
                      }
                    })
                  }
                }}
              >
                {isBookmarked ? 'Saved' : 'Save'}
              </Button>
            </Group>
          </Stack>
        </Box>
      </Stack>
    </Stack>
  )
}
