import { Category } from './types'

export const CATEGORIES: Category[] = [
  {
    id: 'design-rules',
    name: 'Design Rules',
    description: 'PCB design rules for different manufacturers',
    icon: '⚙️'
  },
  {
    id: 'templates',
    name: 'Project Templates',
    description: 'Complete project templates to get started',
    icon: '📦'
  },
  {
    id: 'libraries',
    name: 'Libraries',
    description: 'Symbols and footprints',
    icon: '📚'
  },
  {
    id: 'settings',
    name: 'Settings',
    description: 'Global KiCad settings',
    icon: '🔧'
  },
  {
    id: 'scripts',
    name: 'Python Scripts',
    description: 'Automation scripts',
    icon: '🐍'
  }
]

export const KICAD_VERSIONS = ['6.0', '7.0', '8.0', '9.0'] as const

export const PLATFORMS = ['windows', 'linux', 'macos'] as const

export const DEFAULT_KICAD_PATHS = {
  windows: '%APPDATA%\\kicad',
  linux: '~/.config/kicad',
  macos: '~/Library/Preferences/kicad'
}
