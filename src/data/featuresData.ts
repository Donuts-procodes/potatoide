import {
  Bot, Keyboard, Zap, Database, Globe, GitMerge,
  Bug, Puzzle, Terminal, Search
} from 'lucide-react'
import type { ComponentType } from 'react'

export interface Feature {
  id: string
  icon: ComponentType<{ className?: string; size?: number }>
  title: string
  tagColor: string
  description: string
  highlights: string[]
}

export const features: Feature[] = [
  {
    id: 'agent',
    icon: Bot,
    title: 'Autonomous Potato Agent & Local RAG',
    tagColor: 'bg-lavender',
    description: '9 native system tools with safe diff proposals. AI changes never silently overwrite — they emit interactive diffs requiring explicit Accept / Reject.',
    highlights: [
      'list_dir, read_file, write_file, edit_file',
      'create_directory, delete_path, search_code',
      'rag_semantic_search, run_terminal_command',
      'Local .potato/rag_index.json semantic index',
    ],
  },
  {
    id: 'vim',
    icon: Keyboard,
    title: 'Universal Modal Keymap Engine',
    tagColor: 'bg-teal',
    description: 'Full Vim/Neovim state machine with NORMAL, INSERT, VISUAL modes, yank/delete/put, and Ex command-line (:w, :q, :%s/find/replace/g).',
    highlights: [
      'h, j, k, l, w, b, 0, $, gg, G navigation',
      'i, a, o, O insert modes',
      'yy, dd, p, u, x, ciw editing',
      'Multi-IDE profiles: Vim, VS Code, Emacs, Sublime',
    ],
  },
  {
    id: 'rest',
    icon: Zap,
    title: 'Thunder Potato — REST API Client',
    tagColor: 'bg-potato-gold',
    description: 'Test GET, POST, PUT, DELETE endpoints with custom headers, query params, JSON body, and live response benchmarks (ms / KB).',
    highlights: [
      'Full HTTP method support',
      'Custom headers & query parameters',
      'JSON body editor with syntax highlighting',
      'Response time & size benchmarking',
    ],
  },
  {
    id: 'sqlite',
    icon: Database,
    title: 'Potato SQLite — Table GUI Explorer',
    tagColor: 'bg-coral',
    description: 'Browse database schemas, execute custom SQL queries, edit cells inline, and export results as CSV.',
    highlights: [
      'Visual schema browser',
      'Custom SQL query execution',
      'Inline cell editing',
      'One-click CSV export',
    ],
  },
  {
    id: 'browser',
    icon: Globe,
    title: 'Live Web Browser Preview',
    tagColor: 'bg-sky',
    description: 'Full-tab in-IDE browser with responsive viewport switchers: Desktop 100%, Tablet 768px, Mobile 375px.',
    highlights: [
      'Embedded browser tab',
      'Desktop / Tablet / Mobile viewports',
      'Built-in DevTools console',
      'Live reload integration',
    ],
  },
  {
    id: 'git',
    icon: GitMerge,
    title: 'Git 3-Way Merge Conflict Resolver',
    tagColor: 'bg-lime',
    description: '1-click Accept Current, Accept Incoming, or Accept Both directly inside conflicting files.',
    highlights: [
      'Inline conflict markers',
      'Accept Current Change',
      'Accept Incoming Change',
      'Accept Both Changes',
    ],
  },
  {
    id: 'debugger',
    icon: Bug,
    title: 'Visual Breakpoint Debugger',
    tagColor: 'bg-coral-light',
    description: 'Floating DAP toolbar: Continue (F5), Step Over (F10), Step Into (F11), Step Out, and Stop.',
    highlights: [
      'Click-to-set breakpoints in gutter',
      'Variable inspection panel',
      'Call stack viewer',
      'DAP protocol support',
    ],
  },
  {
    id: 'extensions',
    icon: Puzzle,
    title: 'Open VSX Marketplace',
    tagColor: 'bg-lavender-light',
    description: 'Install themes and extensions from Open VSX. One Dark Pro, Dracula, Tokyo Night, Material Icons, and more.',
    highlights: [
      'Live extension README viewer',
      'Theme preview & install',
      'Syntax highlighting packs',
      'Contributor & version info',
    ],
  },
  {
    id: 'terminal',
    icon: Terminal,
    title: 'Cross-Platform PTY Terminal',
    tagColor: 'bg-teal-light',
    description: 'Multi-tab xterm.js terminal with full PTY support. Windows (PowerShell/CMD), macOS (zsh), Linux (bash).',
    highlights: [
      'Multi-tab terminal sessions',
      'Full PTY pseudo-terminal',
      'Copy/paste & scrollback',
      'Ctrl+~ toggle shortcut',
    ],
  },
  {
    id: 'search',
    icon: Search,
    title: 'Workspace Search & Replace',
    tagColor: 'bg-sky-deep',
    description: 'Ctrl+Shift+F workspace-wide search with regex support, file filtering, and inline replace.',
    highlights: [
      'Regex pattern matching',
      'File type filtering',
      'Replace all in workspace',
      'Search result navigation',
    ],
  },
]
