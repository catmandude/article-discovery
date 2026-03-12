import { Card, Image, Text, Group, Badge, ActionIcon } from '@mantine/core'
import { IconBookmark, IconBookmarkFilled } from '@tabler/icons-react'
import type { Article } from '../types'

interface ArticleCardProps {
  article: Article
  isSelected: boolean
  isBookmarked: boolean
  onSelect: () => void
  onToggleBookmark: () => void
}

function formatRelativeDate(dateStr: string | null): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
}

export function ArticleCard({ article, isSelected, isBookmarked, onSelect, onToggleBookmark }: ArticleCardProps) {
  return (
    <Card
      shadow={isSelected ? 'md' : 'xs'}
      padding="sm"
      radius="md"
      withBorder
      style={{
        cursor: 'pointer',
        borderColor: isSelected ? 'var(--mantine-color-blue-5)' : undefined,
        backgroundColor: isSelected ? 'var(--mantine-color-blue-light)' : undefined
      }}
      onClick={onSelect}
    >
      <Group wrap="nowrap" align="flex-start" gap="sm">
        {article.media_url && (
          <Image
            src={article.media_url}
            w={80}
            h={60}
            radius="sm"
            fit="cover"
            fallbackSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjZGRkIi8+PC9zdmc+"
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <Text size="sm" fw={600} lineClamp={2}>
            {article.title}
          </Text>
          <Group gap="xs" mt={4}>
            {article.source && (
              <Text size="xs" c="dimmed">{article.source}</Text>
            )}
            {article.published_date && (
              <Text size="xs" c="dimmed">{formatRelativeDate(article.published_date)}</Text>
            )}
            {article.category && (
              <Badge size="xs" variant="light">{article.category}</Badge>
            )}
          </Group>
        </div>
        <ActionIcon
          variant="subtle"
          color={isBookmarked ? 'yellow' : 'gray'}
          onClick={(e) => {
            e.stopPropagation()
            onToggleBookmark()
          }}
          size="sm"
        >
          {isBookmarked ? <IconBookmarkFilled size={16} /> : <IconBookmark size={16} />}
        </ActionIcon>
      </Group>
    </Card>
  )
}
