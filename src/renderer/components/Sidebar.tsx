import { Stack, NavLink, Divider, Text } from '@mantine/core'
import {
  IconFlame,
  IconWorld,
  IconBuildingBank,
  IconCpu,
  IconFlask,
  IconBriefcase,
  IconHeartbeat,
  IconBallFootball,
  IconBookmark
} from '@tabler/icons-react'

const CATEGORIES = [
  { label: 'Trending', value: 'trending', icon: IconFlame },
  { label: 'World', value: 'world', icon: IconWorld },
  { label: 'Politics', value: 'politics', icon: IconBuildingBank },
  { label: 'Technology', value: 'technology', icon: IconCpu },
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
  return (
    <Stack gap={0}>
      <Text size="xs" fw={700} c="dimmed" p="sm" pb={4}>
        CATEGORIES
      </Text>
      {CATEGORIES.map((cat) => (
        <NavLink
          key={cat.value}
          label={cat.label}
          leftSection={<cat.icon size={18} stroke={1.5} />}
          active={activeView === cat.value}
          onClick={() => onViewChange(cat.value)}
        />
      ))}
      <Divider my="sm" />
      <NavLink
        label="Saved"
        leftSection={<IconBookmark size={18} stroke={1.5} />}
        active={activeView === 'saved'}
        onClick={() => onViewChange('saved')}
      />
    </Stack>
  )
}
