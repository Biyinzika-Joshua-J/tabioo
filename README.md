# Tabioo

Tabioo is a visual database schema designer. Add tables and fields on a canvas, connect them with relationships, and share saved schemas through view or edit links.

## Features

- Design a schema on the canvas at `/schema` without signing in.
- Create and manage saved schemas in the dashboard after signing in with GitHub or Google.
- Add, rename, move, and delete tables and fields; connect fields with relationships.
- Create share links with either view or edit access and see them in the shared schemas dashboard.
- Follow the illustrated guide at `/how-to-create-a-schema`.

The **Export schema** dialog currently shows sample SQL; it does not generate SQL from your schema. The feedback API endpoint is also a placeholder.

## Tech stack

Next.js 14 (App Router), React, TypeScript, Tailwind CSS, React Flow, Redux Toolkit, NextAuth, Prisma, PostgreSQL, and Vitest.

## Run locally

You need Node.js 20 or newer, npm, a PostgreSQL database, and OAuth credentials for GitHub and/or Google if you want to sign in and save schemas.

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create `.env` in the project root with your own values:

   ```dotenv
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/tabioo?schema=public"
   DIRECT_URL="postgresql://USER:PASSWORD@localhost:5432/tabioo?schema=public"
   NEXTAUTH_SECRET="replace-with-a-random-secret"
   NEXTAUTH_URL="http://localhost:3000"
   AUTH_GITHUB_ID=""
   AUTH_GITHUB_SECRET=""
   AUTH_GOOGLE_ID=""
   AUTH_GOOGLE_SECRET=""
   ```

   `DATABASE_URL` is the Prisma application connection; `DIRECT_URL` is the direct connection used for migrations. A local PostgreSQL setup can use the same URL for both. Set the OAuth credentials for each provider you plan to use. In the provider settings, use `http://localhost:3000/api/auth/callback/github` or `http://localhost:3000/api/auth/callback/google` as the callback URL. Keep `.env` private; it is ignored by Git.

3. Apply the existing database migrations:

   ```bash
   npx prisma migrate deploy
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). Use `/schema` to try the canvas, or sign in and go to `/dashboard` to create a saved schema. `npm ci` runs the `postinstall` script, which generates the Prisma client.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Apply Prisma migrations and build the production app. |
| `npm start` | Start the production server after a build. |
| `npm run lint` | Run Next.js linting. |
| `npm test` | Run Vitest in watch mode. |
| `npm test -- --run` | Run the tests once. |

`npm run build` connects to the configured database because it runs `prisma migrate deploy` before `next build`.

## Project layout

| Path | Contents |
| --- | --- |
| `app/` | Pages, layouts, and API routes. |
| `app/(core)/schema/` | Schema canvas and editing controls. |
| `app/(core)/dashboard/` | Saved schemas and share links. |
| `actions/schema/` | Server actions for schemas, tables, edges, and sharing. |
| `prisma/` | PostgreSQL data model and migrations. |
| `lib/state/` | Redux state for the canvas. |
| `tests/` | Vitest tests and setup. |

## Current limitations

The unsigned canvas is for trying the editor; create a schema from the dashboard to persist it. SQL export and feedback email delivery are not implemented yet.
