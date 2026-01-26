# KiCad Configs - Web Application

Web application for discovering and browsing KiCad configurations.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: Tailwind CSS
- **State Management**: Zustand + React Query
- **Validation**: Zod

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- Browse KiCad configurations by category
- Search and filter configurations
- Add configurations to cart
- Generate CLI installation commands

## Project Structure

```
apps/web/
├── app/                # Next.js app directory
│   ├── api/           # API routes
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Home page
├── components/        # React components
│   └── ui/           # UI components
└── lib/              # Utility functions
```
