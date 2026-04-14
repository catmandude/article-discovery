import { Stack, NavLink, Text, Box } from '@mantine/core'
import { useMantineColorScheme } from '@mantine/core'
import {
  IconFlame,
  IconWorld,
  IconBuildingBank,
  IconCpu,
  IconCode,
  IconFlask,
  IconBriefcase,
  IconHeartbeat,
  IconBallFootball,
  IconBookmark,
  IconSun,
  IconMoon
} from '@tabler/icons-react'

const CATEGORIES = [
  { label: 'Trending', value: 'trending', icon: IconFlame },
  { label: 'World', value: 'world', icon: IconWorld },
  { label: 'Politics', value: 'politics', icon: IconBuildingBank },
  { label: 'Technology', value: 'technology', icon: IconCpu },
  { label: 'Software', value: 'software', icon: IconCode },
  { label: 'Science', value: 'science', icon: IconFlask },
  { label: 'Business', value: 'business', icon: IconBriefcase },
  { label: 'Health', value: 'health', icon: IconHeartbeat },
  { label: 'Sports', value: 'sports', icon: IconBallFootball }
]

interface SidebarProps {
  activeView: string
  onViewChange: (view: string) => void
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  const isDark = colorScheme === 'dark'

  return (
    <div className="sidebar-root">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 3h12M2 7h8M2 11h10" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <Text
          fw={700}
          style={{
            fontFamily: '"Newsreader", Georgia, serif',
            fontSize: '1.05rem',
            letterSpacing: '-0.02em',
            color: 'var(--ad-text-primary)'
          }}
        >
          Discovery
        </Text>
      </div>

      <Box px="xs" style={{ flex: 1, overflow: 'auto' }}>
        <div className="sidebar-section-label">Feed</div>
        <Stack gap={1}>
          {CATEGORIES.map((cat) => {
            const isActive = activeView === cat.value
            return (
              <NavLink
                key={cat.value}
                label={cat.label}
                leftSection={
                  <cat.icon
                    size={16}
                    stroke={isActive ? 2 : 1.5}
                    style={{
                      color: isActive ? 'var(--ad-accent)' : 'var(--ad-text-muted)',
                      transition: 'color 0.15s ease'
                    }}
                  />
                }
                active={isActive}
                onClick={() => onViewChange(cat.value)}
                styles={{
                  root: {
                    color: isActive ? 'var(--ad-text-primary)' : 'var(--ad-text-secondary)',
                    backgroundColor: isActive ? 'var(--ad-accent-soft)' : 'transparent',
                    fontWeight: isActive ? 600 : 400,
                    '&:hover': {
                      backgroundColor: isActive ? 'var(--ad-accent-soft)' : 'var(--ad-bg-hover)'
                    }
                  },
                  label: {
                    fontSize: '0.835rem'
                  }
                }}
              />
            )
          })}
        </Stack>

        <div className="section-divider" style={{ margin: '12px 4px' }} />

        <div className="sidebar-section-label">Library</div>
        <NavLink
          label="Saved Articles"
          leftSection={
            <IconBookmark
              size={16}
              stroke={activeView === 'saved' ? 2 : 1.5}
              style={{
                color: activeView === 'saved' ? 'var(--ad-accent)' : 'var(--ad-text-muted)',
                transition: 'color 0.15s ease'
              }}
            />
          }
          active={activeView === 'saved'}
          onClick={() => onViewChange('saved')}
          styles={{
            root: {
              color: activeView === 'saved' ? 'var(--ad-text-primary)' : 'var(--ad-text-secondary)',
              backgroundColor: activeView === 'saved' ? 'var(--ad-accent-soft)' : 'transparent',
              fontWeight: activeView === 'saved' ? 600 : 400
            },
            label: {
              fontSize: '0.835rem'
            }
          }}
        />
      </Box>

      <div className="sidebar-footer">
        <button className="theme-toggle" onClick={() => toggleColorScheme()}>
          {isDark ? <IconSun size={15} stroke={1.5} /> : <IconMoon size={15} stroke={1.5} />}
          <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>
      </div>
    </div>
  )
}
