# EPUB AI Reader

A browser-based EPUB reader with typography controls, chapter navigation, AI summaries, and two-book comparison.

## Features

- Local EPUB upload and reading
- Font and reading-layout controls
- Chapter navigation and parallel reading views
- Optional AI summaries and book-to-book comparison through a local server-side proxy

## Run locally

Requirements: Node.js 18 or later. No dependency installation is required.

```powershell
$env:DEEPSEEK_API_KEY='your_own_key'
npm run start
```

Then open [http://localhost:3000](http://localhost:3000) and upload EPUB files you have the right to use.

## Security and publishing

The browser never receives the API key: AI requests go through the local `/api/chat` proxy. This public release deliberately excludes sample books, contest documents, personal information, build output, and historical API keys. Do not commit `.env` or reuse a key that was previously exposed; revoke and replace it in the provider console first.
