import { Stack, Text, Title, Badge, Group, Button, Divider, Image } from '@mantine/core'
import { IconExternalLink, IconBookmark, IconBookmarkFilled } from '@tabler/icons-react'
import type { Article } from '../types'

interface ArticleDetailProps {
  article: Article | null
  isBookmarked: boolean
  onToggleBookmark: () => void
}

export function ArticleDetail({ article, isBookmarked, onToggleBookmark }: ArticleDetailProps) {
  if (!article) {
    return (
      <Stack align="center" justify="center" h="100%" p="md">
        <Text c="dimmed" ta="center">
          Select an article to view details
        </Text>
      </Stack>
    )
  }

  return (
    <Stack p="md" gap="md" style={{ height: '100%', overflow: 'auto' }}>
      {article.media_url && (
        <Image
          src={article.media_url}
          radius="md"
          mah={200}
          fit="cover"
        />
      )}

      <Title order={4}>{article.title}</Title>

      <Group gap="xs">
        {article.source && (
          <Badge variant="light" color="blue">{article.source}</Badge>
        )}
        {article.category && (
          <Badge variant="light" color="gray">{article.category}</Badge>
        )}
      </Group>

      {article.published_date && (
        <Text size="sm" c="dimmed">
          {new Date(article.published_date).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </Text>
      )}

      {article.author && (
        <Text size="sm" c="dimmed">By {article.author}</Text>
      )}

      <Divider />

      {article.description && (
        <Text size="sm">{article.description}</Text>
      )}

      <Divider />

      <Group>
        <Button
          variant="filled"
          leftSection={<IconExternalLink size={16} />}
          onClick={() => window.electronAPI.openExternal(article.link)}
        >
          Open in Browser
        </Button>
        <Button
          variant={isBookmarked ? 'filled' : 'outline'}
          color={isBookmarked ? 'yellow' : 'gray'}
          leftSection={isBookmarked ? <IconBookmarkFilled size={16} /> : <IconBookmark size={16} />}
          onClick={onToggleBookmark}
        >
          {isBookmarked ? 'Saved' : 'Save'}
        </Button>
      </Group>
    </Stack>
  )
}
