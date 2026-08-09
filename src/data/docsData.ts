export interface DocSection {
  id: string
  icon: string
  title: string
  content: string
}

export const docSections: DocSection[] = [
  {
    id: 'getting-started',
    icon: '🚀',
    title: 'Getting Started',
    content: `## Prerequisites

Before installing Potato IDE, ensure you have the following:

- **Node.js** v18+ — [Download](https://nodejs.org/)
- **Rust** 2024 Edition — [Install](https://www.rust-lang.org/tools/install)
- **Git** — For version control integration

## Quick Install

### From Binary (Recommended)
Download the latest release for your platform from the [Downloads](/downloads) page.

### From Source
\`\`\`bash
# Clone the repository
git clone https://github.com/Donuts-procodes/Potato.git
cd potato

# Install frontend dependencies
npm install

# Run in development mode (hot-reload)
npm run tauri dev
\`\`\`

## First Launch

1. Open Potato IDE — it boots in **< 400ms**
2. Use \`Ctrl+O\` or \`File > Open Folder\` to open a workspace
3. The editor will automatically detect your project type and initialize LSP
4. Press \`Ctrl+P\` to open the Quick File Palette
5. Start coding! The Vim modal engine is active by default (press \`i\` to enter Insert mode)`,
  },
  {
    id: 'configuration',
    icon: '⚙️',
    title: 'Configuration & Settings',
    content: `## Settings File

Potato IDE stores its configuration in \`settings.json\` inside your workspace's \`.potato/\` directory.

### Opening Settings
Press \`Ctrl+,\` to open the Settings panel, or edit the file directly:

\`\`\`json
{
  "editor.fontSize": 14,
  "editor.fontFamily": "JetBrains Mono",
  "editor.tabSize": 2,
  "editor.wordWrap": true,
  "editor.minimap": false,
  "theme": "One Dark Pro",
  "vim.enabled": true,
  "vim.defaultMode": "normal",
  "terminal.shell": "powershell",
  "agent.model": "ollama/codellama",
  "agent.autoIndex": true,
  "rag.chunkSize": 512,
  "rag.overlapTokens": 50
}
\`\`\`

### Keymap Profiles
Switch between keymap profiles in Settings > Keymap:
- **Vim/Neovim** (default) — Full modal editing
- **VS Code** — Standard shortcuts
- **Emacs** — Classic Emacs bindings
- **Sublime Text** — Sublime-style multi-cursor`,
  },
  {
    id: 'potato-agent',
    icon: '🤖',
    title: 'Potato Agent & Local RAG',
    content: `## Overview

The Potato Agent is an autonomous AI assistant with 9 native system tools that can read, write, search, and execute commands on your workspace.

## Safe Diff Proposals

AI-proposed changes **never silently overwrite** your files. Every modification emits an interactive diff proposal:

\`\`\`diff
--- a/src/main.rs
+++ b/src/main.rs
@@ -12,6 +12,8 @@
 fn main() {
+    // Initialize logging
+    env_logger::init();
     let app = App::new();
     app.run();
 }
\`\`\`

You must explicitly click **Accept** or **Reject** before any change hits disk.

## Local RAG Semantic Index

Potato IDE indexes your workspace files into semantic chunks stored at \`.potato/rag_index.json\`:

1. Files are chunked into ~512 token blocks with 50-token overlap
2. Each chunk is embedded using a local model
3. Semantic search queries find the most relevant code context
4. Results are injected into the agent's prompt for contextual responses

## Configuring the AI Model

\`\`\`json
{
  "agent.provider": "ollama",
  "agent.model": "codellama:13b",
  "agent.endpoint": "http://localhost:11434",
  "agent.temperature": 0.2,
  "agent.maxTokens": 4096
}
\`\`\`

Supported providers: **Ollama**, **LM Studio**, **OpenAI**, **Anthropic**, **Google AI**`,
  },
  {
    id: 'vim-engine',
    icon: '⌨️',
    title: 'Vim & Modal Editing Reference',
    content: `## Modes

| Mode | Activation | Status Bar |
|------|-----------|------------|
| **NORMAL** | \`Esc\` | \`-- NORMAL --\` |
| **INSERT** | \`i\`, \`a\`, \`o\`, \`O\` | \`-- INSERT --\` |
| **VISUAL** | \`v\` | \`-- VISUAL --\` |

## Navigation (Normal Mode)

| Key | Action |
|-----|--------|
| \`h\` \`j\` \`k\` \`l\` | Left / Down / Up / Right |
| \`w\` | Next word start |
| \`b\` | Previous word start |
| \`0\` | Start of line |
| \`$\` | End of line |
| \`gg\` | First line of file |
| \`G\` | Last line of file |

## Editing Commands

| Key | Action |
|-----|--------|
| \`yy\` | Yank (copy) current line |
| \`dd\` | Delete current line |
| \`p\` | Paste after cursor |
| \`u\` | Undo |
| \`x\` | Delete character under cursor |
| \`ciw\` | Change inner word |

## Ex Commands (\`:\` in Normal mode)

| Command | Action |
|---------|--------|
| \`:w\` | Save file |
| \`:q\` | Quit (close tab) |
| \`:wq\` | Save & quit |
| \`:wqa\` | Save all & quit |
| \`:%s/find/replace/g\` | Global search & replace |`,
  },
  {
    id: 'rest-client',
    icon: '⚡',
    title: 'Thunder REST Client',
    content: `## Sending Requests

1. Open the Thunder Potato tab from the sidebar (\`Ctrl+Shift+R\`)
2. Select HTTP method: \`GET\`, \`POST\`, \`PUT\`, \`DELETE\`
3. Enter the endpoint URL
4. Add headers, query parameters, or JSON body as needed
5. Click **Send** or press \`Ctrl+Enter\`

## Request Configuration

### Headers
\`\`\`
Content-Type: application/json
Authorization: Bearer <your-token>
X-Custom-Header: value
\`\`\`

### JSON Body
\`\`\`json
{
  "name": "Potato IDE",
  "version": "2.4.0",
  "features": ["agent", "vim", "rest", "sqlite"]
}
\`\`\`

## Response Panel

- **Status Code** with color-coded badge (2xx green, 4xx yellow, 5xx red)
- **Response Time** in milliseconds
- **Response Size** in KB
- **Body** with syntax-highlighted JSON/XML/HTML
- **Headers** tab for response headers`,
  },
  {
    id: 'sqlite-explorer',
    icon: '🗄️',
    title: 'SQLite Explorer',
    content: `## Opening a Database

1. Right-click any \`.db\` or \`.sqlite\` file in the file explorer
2. Select **Open with Potato SQLite**
3. The database schema loads in the sidebar

## Schema Browser

- View all tables, columns, and types
- See primary keys, foreign keys, and indexes
- Right-click a table to quick-query \`SELECT * FROM table LIMIT 100\`

## Custom Queries

\`\`\`sql
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id
WHERE orders.total > 100
ORDER BY orders.total DESC
LIMIT 20;
\`\`\`

## Inline Cell Editing

- Double-click any cell to edit its value
- Press \`Enter\` to commit, \`Esc\` to cancel
- Changes are written immediately to the database

## CSV Export

Click the **Export CSV** button to download the current query results as a \`.csv\` file.`,
  },
  {
    id: 'extensions',
    icon: '🧩',
    title: 'Extensions & Marketplace',
    content: `## Browsing Extensions

1. Open the Extensions panel (\`Ctrl+Shift+X\`)
2. Search the Open VSX marketplace
3. Click **Install** on any extension
4. Restart is rarely needed — most extensions activate instantly

## Popular Themes

| Theme | Style |
|-------|-------|
| **One Dark Pro** | Dark, rich colors |
| **Dracula Official** | Purple-tinted dark |
| **Tokyo Night** | Cool blue/purple |
| **Monokai** | Classic warm dark |
| **Gruvbox** | Retro warm tones |
| **SynthWave '84** | Neon retrowave |
| **Cyberpunk 2077** | Futuristic neon |

## Material Icon Theme

Install the Material Icon Theme to get beautiful file and folder icons in the explorer sidebar.

## Extension Details

Each extension page shows:
- README documentation (parsed markdown)
- Version history & changelog
- Contributor list
- Download count & ratings`,
  },
]
