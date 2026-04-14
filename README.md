# Article Discovery

Desktop app that aggregates articles from the [NewsMesh API](https://newsmesh.co), displays summaries across news categories, and lets you read and save articles.

Built with Electron, React, Mantine, TanStack Query, and SQLite.

## Prerequisites

- Node.js >= 18
- A [NewsMesh](https://newsmesh.co) API key

## Setup

```bash
npm install
```

Create a `.env` file in the project root:

```
NEWSMESH_API_KEY=your_api_key_here
```

## Development

```bash
npm run dev
```

This starts electron-vite in dev mode with hot module replacement for the renderer process.

## Build

```bash
npm run build
```

Production output is written to the `out/` directory.

## Project Structure

```
src/
├── main/           # Electron main process
│   ├── index.ts    # App entry, window creation
│   ├── ipc.ts      # IPC handler registrations
│   ├── database.ts # SQLite bookmarks + article cache
│   └── newsmesh.ts # NewsMesh API client
├── preload/
│   └── index.ts    # contextBridge exposing IPC to renderer
└── renderer/       # React UI
    ├── App.tsx     # AppShell layout
    ├── components/ # Sidebar, ArticleCard, ArticleList, ArticleDetail
    └── hooks/      # useArticles, useBookmarks (TanStack Query)
```
