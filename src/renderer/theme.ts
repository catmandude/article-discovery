import { createTheme, MantineColorsTuple } from '@mantine/core'

const gold: MantineColorsTuple = [
  '#fdf6e3',
  '#f5e6c0',
  '#e8d49e',
  '#dbc17c',
  '#d4b365',
  '#c9a54a',
  '#b8943f',
  '#a68335',
  '#8f702d',
  '#715825'
]

export const theme = createTheme({
  primaryColor: 'gold',
  colors: {
    gold
  },
  fontFamily: '"Outfit", system-ui, sans-serif',
  headings: {
    fontFamily: '"Newsreader", Georgia, serif',
    fontWeight: '600'
  },
  radius: {
    xs: '4px',
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px'
  },
  defaultRadius: 'md',
  spacing: {
    xs: '6px',
    sm: '10px',
    md: '16px',
    lg: '24px',
    xl: '32px'
  },
  components: {
    NavLink: {
      styles: {
        root: {
          borderRadius: 'var(--mantine-radius-sm)',
          fontWeight: 500,
          fontSize: '0.835rem',
          padding: '7px 10px'
        }
      }
    },
    Card: {
      styles: {
        root: {
          transition: 'all 0.2s ease'
        }
      }
    },
    Button: {
      styles: {
        root: {
          fontWeight: 600,
          letterSpacing: '0.01em'
        }
      }
    },
    TextInput: {
      styles: {
        input: {
          fontFamily: '"Outfit", system-ui, sans-serif'
        }
      }
    }
  }
})
