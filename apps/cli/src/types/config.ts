export interface Config {
  id: string
  name: string
  category: ConfigCategory
  version: string
  kicad_version: string
  description: string
  author: string
  license: string
  tags: string[]
  files: ConfigFile[]
  install_steps: string[]
  compatibility: {
    min_kicad: string
    max_kicad: string
  }
  downloads: number
  rating: number
  created_at: string
  updated_at: string
}

export type ConfigCategory = 'design-rules' | 'templates' | 'libraries' | 'settings' | 'scripts'

export interface ConfigFile {
  path: string
  destination: string
  description: string
}

export interface Manifest {
  configs: Config[]
  categories: Category[]
  updated_at: string
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
}
