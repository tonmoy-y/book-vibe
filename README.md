# Book Vibe

Lightweight React + Vite app to browse books and manage Read/Wish lists locally.

**Project summary**: Book Vibe is a client-side single-page application that displays a static catalog of books and lets users add books to a Read List or a Wish List. The app uses `localStorage` for simple persistence and is styled with Tailwind CSS + DaisyUI.

**Key features**
- Browse books and view details
- Add / remove books from Read List and Wish List
- Persistent lists via local storage (`src/utils/localDB.js`)
- Responsive UI using Tailwind CSS + DaisyUI

**Tech stack**
- React 19
- Vite
- Tailwind CSS
- DaisyUI
- React Router
- react-toastify, react-tabs, lucide-react

**Quick links**
- Project manifest: [package.json](package.json)
- Vite config: [vite.config.js](vite.config.js)
- Entry point: [src/main.jsx](src/main.jsx)
- Context provider: [src/context/BookProvider.jsx](src/context/BookProvider.jsx)
- Local persistence helper: [src/utils/localDB.js](src/utils/localDB.js)
- Example data: [public/booksData.json](public/booksData.json)

**Prerequisites**
- Node.js 18+ recommended
- npm (bundled with Node) or your preferred package manager

**Installation**
1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview production build locally

```bash
npm run preview
```

**Available scripts**
- `dev`: Start Vite dev server (`npm run dev`)
- `build`: Create production build (`npm run build`)
- `preview`: Preview production build (`npm run preview`)
- `lint`: Run ESLint (`npm run lint`)

See full script list in [package.json](package.json).

**Project structure (important files)**
- `src/` — application source
  - `assets/` — images and static assets
  - `components/` — UI and page components
  - `context/BookProvider.jsx` — global context for books and lists
  - `layout/MainLayout.jsx` — app layout and navigation
  - `pages/` — route pages (Books, BookDetails, Homepage)
  - `utils/localDB.js` — read/write helpers for `localStorage`
- `public/booksData.json` — sample/static book data used by the app

**Data & local storage**
- Static book data is stored in [public/booksData.json](public/booksData.json).
- The `localDB` helper in [src/utils/localDB.js](src/utils/localDB.js) handles reading and writing the user's Read and Wish lists to `localStorage`.

**Contributing**
- Fork the repo and create a feature branch for changes.
- Run `npm run lint` and ensure code style matches the project before opening a PR.

**Environment & notes**
- This project is client-side only and does not require an external API.
- If you add environment files, do not commit them — add to `.gitignore`.

**License**
This repository is licensed under the MIT License — see `LICENSE`.

**Contact / Help**
If you want me to add a CI badge, a contributing guide, or choose another license, tell me and I will add it.
