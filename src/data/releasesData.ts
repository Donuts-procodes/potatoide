export interface Release {
  version: string
  label: string
  date: string
  notes: string[]
}

export interface PlatformDownload {
  os: string
  icon: string
  primary: { label: string; filename: string; url: string }
  alternatives: { label: string; filename: string; url: string }[]
  packageManager?: { label: string; command: string }
  checksum: string
}

export const releases: Release[] = [
  {
    version: 'v0.1.0',
    label: 'Latest Stable',
    date: 'August 2026',
    notes: [
      'Autonomous Potato Agent with 9 native tools',
      'Local RAG semantic indexer (.potato/rag_index.json)',
      'Inline Ctrl+K Copilot with diff proposals',
      'Thunder Potato REST Client with benchmarks',
      'Potato SQLite Table GUI with CSV export',
      'Git 3-Way Merge Conflict Resolver',
      'Visual DAP Breakpoint Debugger',
      'Open VSX Marketplace integration',
    ],
  },
  {
    version: 'v2.3.1',
    label: 'LTS',
    date: 'June 2026',
    notes: [
      'Vim/Neovim modal engine stability improvements',
      'PTY terminal performance optimization',
      'LSP JSON-RPC bridge reliability fixes',
      'Extension marketplace pagination',
    ],
  },
  {
    version: 'v2.2.0',
    label: 'Previous',
    date: 'April 2026',
    notes: [
      'Initial multi-IDE keymap profiles',
      'Web browser preview with viewport switching',
      'Cargo diagnostics async pipeline',
      'Settings panel redesign',
    ],
  },
]

export const platforms: PlatformDownload[] = [
  {
    os: 'Windows',
    icon: '🪟',
    primary: {
      label: 'Windows Installer (.msi)',
      filename: 'Potato.IDE_0.1.0_x64_en-US.msi',
      url: 'https://github.com/Donuts-procodes/Potato/releases/latest/download/Potato.IDE_0.1.0_x64_en-US.msi',
    },
    alternatives: [
      { label: 'Setup Wizard (NSIS)', filename: 'Potato.IDE_0.1.0_x64-setup.exe', url: 'https://github.com/Donuts-procodes/Potato/releases/latest/download/Potato.IDE_0.1.0_x64-setup.exe' },
    ],
    packageManager: {
      label: 'winget',
      command: 'winget install potato-ide',
    },
    checksum: 'sha256:a1b2c3d4e5f6...abcdef1234567890',
  },
  {
    os: 'macOS',
    icon: '🍎',
    primary: {
      label: 'Disk Image (.dmg)',
      filename: 'Potato.IDE_0.1.0_x64.dmg',
      url: 'https://github.com/Donuts-procodes/Potato/releases/latest/download/Potato.IDE_0.1.0_x64.dmg',
    },
    alternatives: [
      { label: 'Mac App', filename: 'Potato.IDE.app', url: 'https://github.com/Donuts-procodes/Potato/releases/latest/download/Potato.IDE.app.tar.gz' },
    ],
    packageManager: {
      label: 'Homebrew',
      command: 'brew install --cask potato-ide',
    },
    checksum: 'sha256:f6e5d4c3b2a1...1234567890abcdef',
  },
  {
    os: 'Linux',
    icon: '🐧',
    primary: {
      label: 'AppImage',
      filename: 'potato-ide_0.1.0_amd64.AppImage',
      url: 'https://github.com/Donuts-procodes/Potato/releases/latest/download/potato-ide_0.1.0_amd64.AppImage',
    },
    alternatives: [
      { label: 'Debian Package', filename: 'potato-ide_0.1.0_amd64.deb', url: 'https://github.com/Donuts-procodes/Potato/releases/latest/download/potato-ide_0.1.0_amd64.deb' },
    ],
    packageManager: {
      label: 'curl',
      command: 'curl -fsSL https://potato.sh/install.sh | bash',
    },
    checksum: 'sha256:0987654321fe...dcba0987654321fe',
  },
]

export const systemRequirements = {
  minimum: { os: 'Windows 10 / macOS 11 / Ubuntu 20.04', ram: '2 GB', disk: '150 MB', cpu: 'Dual-core 1.6 GHz' },
  recommended: { os: 'Windows 11 / macOS 14 / Ubuntu 22.04', ram: '8 GB', disk: '500 MB', cpu: 'Quad-core 2.4 GHz' },
}
