# UCP Rawalpindi Website

Website for **Punjab College, UCP Campus Rawalpindi**, built with React, Vite and Tailwind CSS.
It has a public site for students and visitors and an admin panel for managing content.

## Features

### Public site
- Home, About, Societies, Campus Info, Notice Board, E-Magazine, Projects and Contact pages
- Notice Board with search, category filter and "Add to calendar" for events
- Final-year Projects showcase with search and technology filters
- Contact form with inline validation; messages are saved to the admin inbox
- Newsletter subscription in the footer
- Admissions FAQ on the home page
- Lazy-loaded pages, custom 404 page, error boundary and per-page document titles
- Accessibility improvements: skip link, keyboard-friendly mobile menu

### Admin panel (`/admin`)
- Dashboard with charts and quick actions
- Editors for Home, About, Notices, Magazines, Projects, Campus Info and Societies
- Contact message inbox with status, search, reply by email and CSV export

> The admin panel currently stores data in the browser's `localStorage`.
> Demo login: `admin@ucp.com` / `admin123`. Replace this with a real backend before going live.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## Project structure

```
src/
  admin/        admin panel (pages, components, services, context)
  components/   shared layout: Navbar, Footer, Layout, ErrorBoundary, ...
  hooks/        reusable hooks (scroll effects, document title, ...)
  pages/        public pages
  utils/        small helpers (assets, calendar, csv)
public/         static images and files
```
