# Durva Revision 🌸

A premium, production-ready revision platform for **Durva Hindlekar** — Maharashtra SSC 10th Standard Board Exam **March 2027**.

Built with modern UI inspired by Notion, Duolingo, Khan Academy, and Apple design principles. This is a **revision app**, not a textbook — designed to make studying enjoyable and reduce exam stress.

![Durva Revision](./docs/screenshots/home.png)

## Features

- **Beautiful Home Dashboard** — Greeting, quote of the day, exam countdown, progress tracking
- **Subject & Chapter Pages** — Dynamic content from JSON files
- **Interactive Revision** — Summaries, formulas (KaTeX), PYQs, flashcards, MCQ quizzes
- **Progress Tracking** — LocalStorage-based progress, heatmap, weak topics
- **Bookmarks & Notes** — Save questions, formulas, chapters
- **Global Search** — Instant search across all content (⌘K)
- **Dark Mode** — Light, dark, and system themes
- **PWA Ready** — Offline support, installable on mobile
- **Scalable Architecture** — Add subjects by dropping JSON folders

## Tech Stack

- Vite + React 19
- React Router
- Tailwind CSS 4
- Framer Motion
- KaTeX (math rendering)
- React Helmet Async (SEO)
- LocalStorage (no backend)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <repository-url>
cd durva
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview
```

Deploy to Vercel with zero configuration — just connect your repo.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── layout/       # App shell, sidebar, search
│   ├── cards/        # Subject, chapter, question cards
│   ├── formula/      # KaTeX rendering, formula cards
│   ├── quiz/         # MCQ quiz engine
│   ├── flashcards/   # Flip card deck
│   ├── progress/     # Rings, bars, heatmap
│   └── ...
├── pages/            # Route pages
├── context/          # Global state (progress, bookmarks, theme)
├── hooks/            # Custom hooks
├── utils/            # Helpers, search, storage
└── data/
    └── subjects/     # JSON-driven content
        └── algebra/
            ├── manifest.json
            └── chapter*.json
```

## Adding New Subjects

1. Create a folder under `src/data/subjects/` (e.g., `geometry/`)
2. Add `manifest.json` with subject metadata
3. Add `chapter1.json`, `chapter2.json`, etc. following the schema
4. **No code changes required** — subjects are auto-discovered via `import.meta.glob`

## Algebra Chapters (Current)

| Chapter | Weightage | Priority |
|---------|-----------|----------|
| Linear Equations in Two Variables | 12 marks | High |
| Quadratic Equations | 12 marks | High |
| Arithmetic Progression | 8 marks | Medium |
| Financial Planning | 8 marks | Medium |
| Probability | 8 marks | Medium |
| Statistics | 12 marks | High |

## Student Profile

- **Name:** Durva Hindlekar
- **Class:** SSC Standard 10
- **Board:** Maharashtra State Board
- **Exam:** March 2027

## License

MIT License — see [LICENSE](./LICENSE)

## Screenshots

> Place screenshots in `docs/screenshots/`:
> - `home.png` — Home dashboard
> - `chapter.png` — Chapter revision page
> - `quiz.png` — MCQ quiz results

---

Made with 💙 for board exam success
