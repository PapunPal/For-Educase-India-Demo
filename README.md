For-Educase-India-Demo
======================

A small React + TypeScript + Vite demo app for Educase India showcasing authentication flows and a responsive mobile-friendly layout.

Tech stack
----------

- React
- TypeScript
- Vite
- Plain CSS

Quick start
-----------

Prerequisites: Node.js 18+ and npm (or pnpm/yarn).

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Build for production:

```
npm run build
```

Preview production build locally:

```
npm run preview
```

Available scripts
-----------------

- `dev`: Start Vite dev server (HMR)
- `build`: Create production build
- `preview`: Preview production build

Check `package.json` for exact script names.

Project structure
-----------------

- `src/` — application source
  - `components/` — reusable UI components (`Button`, `InputField`, `MobileContainer`)
  - `pages/` — route pages (`Login`, `Register`, `Profile`, `Welcome`)
  - `routes/` — routing setup (`AppRoutes.tsx`)
  - `types/` — TypeScript types (e.g. `user.ts`)
  - `utils/` — helper utilities

Features
--------

- Authentication UI: login and register pages
- Profile page placeholder
- Responsive layout with a mobile container component

Notes for contributors
----------------------

- Keep components small and focused.
- Add unit tests for new logic in `utils/` or complex components.

License
-------

This repository does not include a license file. Add a `LICENSE` if you want to define usage terms.

---

Next steps (optional):

- add a `CONTRIBUTING.md`
- add a minimal `LICENSE`
- update `package.json` scripts or `README` with exact commands