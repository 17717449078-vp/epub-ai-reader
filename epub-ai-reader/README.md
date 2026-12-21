# EPUB AI Reader

A browser-based EPUB reader with typography controls, chapter navigation, optional chapter summaries, and side-by-side reading.

[中文说明与快速上手](../README.md)

## Features

- Local EPUB upload and reading
- Font and reading-layout controls
- Chapter navigation and parallel reading views
- Optional DeepSeek summaries via the local proxy. A failed request can produce a mock summary.
- The AI comparison dialog displays a canned example. Use the parallel panes to compare chapters manually.

## Run locally

Requirements: Node.js 18 or later. No dependency installation is required.

Run the following from the repository root. Set `DEEPSEEK_API_KEY` in the process environment before starting the server only if you need chapter summaries. Reading and parallel scrolling work without a key.

```sh
cd epub-ai-reader
npm start
```

Then open [http://localhost:3000](http://localhost:3000) and upload EPUB files you have the right to use.

## Security and publishing

The browser never receives the API key: AI requests go through the local `/api/chat` proxy. This public release deliberately excludes sample books, contest documents, personal information, build output, and historical API keys. Do not commit `.env` or reuse a key that was previously exposed; revoke and replace it in the provider console first.
