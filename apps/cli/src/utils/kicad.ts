import os from 'os'
import path from 'path'

/**
 * Detect KiCad configuration directory based on platform
 */
export function detectKiCadPath(): string {
  const platform = process.platform as 'win32' | 'linux' | 'darwin'
  const paths = {
    win32: path.join(process.env.APPDATA || '', 'kicad'),
    linux: path.join(os.homedir(), '.config', 'kicad'),
    darwin: path.join(os.homedir(), 'Library', 'Preferences', 'kicad')
  }
  return paths[platform]
}

/**
 * Get platform name
 */
export function getPlatform(): 'windows' | 'linux' | 'macos' {
  const platform = process.platform
  if (platform === 'win32') return 'windows'
  if (platform === 'darwin') return 'macos'
  return 'linux'
}

/**
 * Version compatibility check
 */
export function checkCompatibility(
  configVersion: string,
  installedVersion: string
): boolean {
  const parseVersion = (v: string) => v.split('.').map(Number)

  const config = parseVersion(configVersion)
  const installed = parseVersion(installedVersion)

  // Simple comparison - can be enhanced
  for (let i = 0; i < Math.min(config.length, installed.length); i++) {
    if (installed[i] < config[i]) return false
    if (installed[i] > config[i]) return true
  }

  return true
}
