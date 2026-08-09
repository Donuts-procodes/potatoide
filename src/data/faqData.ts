export interface FaqItem {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: 'Is Potato IDE really free and open source?',
    answer: 'Yes! Potato IDE is fully open source under the MIT License. You can use it for personal and commercial projects, modify it, and contribute back to the community.',
  },
  {
    question: 'How does Potato IDE achieve such low memory usage?',
    answer: 'Potato IDE is built with Rust and Tauri v2 instead of Electron. Tauri uses the native OS webview (WebView2 on Windows, WebKit on macOS/Linux) instead of bundling an entire Chromium instance, resulting in ~45MB idle vs ~650MB+ for Electron-based editors.',
  },
  {
    question: 'Does the AI Agent require an internet connection?',
    answer: 'No! The Potato Agent supports fully local models via Ollama or LM Studio. The RAG semantic index is stored locally in .potato/rag_index.json. You can optionally connect to cloud providers (OpenAI, Anthropic, Google AI) if preferred.',
  },
  {
    question: 'Can I use VS Code extensions?',
    answer: 'Potato IDE integrates with the Open VSX marketplace, which hosts open-source versions of many popular VS Code extensions. Proprietary extensions from the Microsoft marketplace are not directly supported.',
  },
  {
    question: 'Is the Vim mode a full implementation?',
    answer: 'The Vim engine covers the most common motions, operators, and Ex commands. It supports NORMAL, INSERT, and VISUAL modes with yy, dd, p, u, ciw, and Ex commands like :w, :q, :%s. Advanced features like macros and registers are on the roadmap.',
  },
  {
    question: 'What languages and LSP servers does Potato IDE support?',
    answer: 'Potato IDE supports any language server that implements the Language Server Protocol (LSP). Popular servers like rust-analyzer, tsserver, pyright, gopls, and clangd work out of the box with auto-detection.',
  },
  {
    question: 'How do I build Potato IDE from source?',
    answer: 'Clone the repository, install Node.js 18+ and Rust 2024 Edition, run `npm install`, then `npm run tauri dev` for development or `npm run tauri build` for production binaries. Full instructions are in the Docs section.',
  },
  {
    question: 'Can I customize the theme and keybindings?',
    answer: 'Absolutely. Potato IDE supports One Dark Pro, Dracula, Tokyo Night, Monokai, and many more themes via Open VSX. Keybindings can be switched between Vim, VS Code, Emacs, and Sublime Text profiles, or customized in settings.json.',
  },
]
