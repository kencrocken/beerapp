# Beer Explorer (Remix + Prisma)

This repository is now a TypeScript-first Remix application that replaces the original Rails stack.
It ships with Tailwind CSS, React Hook Form, Prisma (SQLite), Storybook, and Vitest so you can build
and test the beer discovery experience end to end.

## Getting started

1. Install dependencies (requires npm registry access):

   ```bash
   npm install
   ```

2. Configure environment variables:

   ```bash
   cp .env.example .env
   # update SESSION_SECRET with a strong random value
   ```

3. Set up the database:

   ```bash
   npx prisma migrate dev --name init
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — start Remix in dev mode (Vite runtime).
- `npm run build` — create a production build in `build/`.
- `npm start` — serve the production build with `remix-serve`.
- `npm run test` — run Vitest.
- `npm run storybook` — launch Storybook for component docs.
- `npm run prisma:migrate` — run Prisma migrations against the SQLite database.

## Stack highlights

- **Routing & data**: Remix (React Router data APIs) with loaders and actions.
- **Styling**: Tailwind CSS with a small brand palette.
- **Forms**: React Hook Form for login, registration, and search interactions.
- **Persistence**: Prisma with SQLite, modeling users and beer favorites.
