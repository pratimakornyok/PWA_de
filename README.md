# PWA Task App

Simple Progressive Web App (PWA) task manager built with React + Vite.

## Features
- Add, edit, delete tasks
- Filter and search
- Persist tasks using localStorage (works offline)
- Simple service worker to cache app shell
- Web manifest for installability

## Commands
- `npm run dev` - start dev server
- `npm run build` - build production
- `npm run preview` - preview production build

## Next steps / Improvements
- Use IndexedDB (idb) for larger data and better queries
- Use Workbox or Vite PWA plugin for more robust caching and background sync
- Add push notifications and authentication (sync tasks between devices)
