import { ActionIcon, Group, Text, Box } from '@mantine/core'
import { IconArrowLeft, IconExternalLink } from '@tabler/icons-react'
import { useState, useRef, useEffect } from 'react'
import type { Article } from '../types'

interface ArticleReaderProps {
  article: Article
  onBack: () => void
}

export function ArticleReader({ article, onBack }: ArticleReaderProps) {
  const [loading, setLoading] = useState(true)
  const webviewRef = useRef<HTMLWebViewElement>(null)

  useEffect(() => {
    const webview = webviewRef.current
    if (!webview) return

    const onStartLoad = () => setLoading(true)
    const onStopLoad = () => setLoading(false)

    webview.addEventListener('did-start-loading', onStartLoad)
    webview.addEventListener('did-stop-loading', onStopLoad)

    return () => {
      webview.removeEventListener('did-start-loading', onStartLoad)
      webview.removeEventListener('did-stop-loading', onStopLoad)
    }
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Group
        className="reader-toolbar"
        p="xs"
        px="md"
        gap="sm"
      >
        <ActionIcon
          variant="subtle"
          onClick={onBack}
          radius="md"
          color="gray"
          size="sm"
          style={{ color: 'var(--ad-text-secondary)' }}
        >
          <IconArrowLeft size={16} />
        </ActionIcon>

        <Box style={{ flex: 1, minWidth: 0 }}>
          <Text
            size="sm"
            fw={600}
            lineClamp={1}
            style={{
              fontFamily: '"Newsreader", Georgia, serif',
              color: 'var(--ad-text-primary)',
              fontSize: '0.88rem'
            }}
          >
            {article.title}
          </Text>
          {article.source && (
            <Text size="xs" style={{ color: 'var(--ad-text-muted)', fontSize: '0.72rem' }}>
              {article.source}
            </Text>
          )}
        </Box>

        {loading && (
          <div style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            border: '2px solid var(--ad-border)',
            borderTopColor: 'var(--ad-accent)',
            animation: 'spin 0.7s linear infinite'
          }} />
        )}

        <ActionIcon
          variant="subtle"
          onClick={() => window.electronAPI.openExternal(article.link)}
          radius="md"
          color="gray"
          size="sm"
          style={{ color: 'var(--ad-text-secondary)' }}
        >
          <IconExternalLink size={16} />
        </ActionIcon>
      </Group>

      <webview
        ref={webviewRef as React.RefObject<HTMLWebViewElement>}
        src={article.link}
        style={{ flex: 1, border: 'none' }}
      />

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
