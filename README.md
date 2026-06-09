# Documents Archive

Internal document archive for Protokolle and Statuten. Members can browse Sitzungsprotokolle (AV, AC, DaC, CC) and Vereinsdokumente (Satzung, Vereinsordnung, Beschlussbuch, Fuxenfibel) and view them as PDFs directly in the browser.

## Tech Stack

### Frontend

| Technology | Description |
|---|---|
| [Next.js 16](https://nextjs.org) | React framework with App Router and Server Components |
| [React 19](https://react.dev) | UI library |
| [TypeScript](https://www.typescriptlang.org) | Type-safe development |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS framework |
| [shadcn/ui](https://ui.shadcn.com) | Component library (style: `radix-vega`, base color: Zinc) |
| [Radix UI](https://www.radix-ui.com) | Primitive, accessible UI components |
| [Remix Icons](https://remixicon.com) | Icon library (`@remixicon/react`) |
| `class-variance-authority` | Variant management for components |
| `tailwind-merge` | Conflict-free merging of Tailwind classes |
| `tw-animate-css` | CSS animations for Tailwind |

**shadcn/ui components:** `Button`, `Badge`, `Breadcrumb`, `Card`, `DropdownMenu`, `Field`, `Input`, `Label`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Table`, `Tooltip`

### Backend

| Technology | Description |
|---|---|
| Next.js API Routes | Server-side endpoints in the App Router (`/api/files/[id]`) |
| [PostgreSQL](https://www.postgresql.org) | Database for document metadata (`pg`) |
| `server-only` | Prevents accidental import of server code on the client |

### Testing & Tooling

| Technology | Description |
|---|---|
| [Vitest](https://vitest.dev) | Unit testing framework |
| [ESLint](https://eslint.org) | Linting with `eslint-config-next` |

## UI Layout

The app uses a collapsible sidebar navigation with a content area on the right.

**Protokolle view** (sidebar + list + PDF viewer):

```
┌────────────────────┬─────────────────────────────┬──────────────────────────────┐
│ Hauptmenü          │ Protokoll-Liste             │ PDF-Viewer                   │
│                    │                             │                              │
│ Protokolle         │ AC-Protokolle               │ 2. AC 14.11.2023.pdf         │
│   AV-Protokolle    │ [Suche...]                  │                              │
│ > AC-Protokolle    │ [Jahr ▼] [Semester ▼]       │ ┌──────────────────────────┐ │
│   DaC-Protokolle   │                             │ │                          │ │
│   CC-Protokolle    │ 1. AC 02.11.2020            │ │        PDF               │ │
│                    │ 2. AC 16.11.2020            │ │                          │ │
│ Statuten           │ 3. AC 30.11.2020            │ └──────────────────────────┘ │
│   Satzung          │ ...                         │                              │
└────────────────────┴─────────────────────────────┴──────────────────────────────┘
```

**Statuten view** (sidebar + PDF viewer):

```
┌────────────────────┬──────────────────────────────────────────────┐
│ Hauptmenü          │ PDF-Viewer                                   │
│                    │                                              │
│ Protokolle         │ Satzung                                      │
│   AV-Protokolle    │ ┌──────────────────────────────────────────┐ │
│   AC-Protokolle    │ │                                          │ │
│   DaC-Protokolle   │ │                 PDF                      │ │
│   CC-Protokolle    │ │                                          │ │
│                    │ └──────────────────────────────────────────┘ │
│ Statuten           │                                              │
│ > Satzung          │                                              │
│   Vereinsordnung   │                                              │
│   Beschlussbuch    │                                              │
│   Fuxenfibel       │                                              │
└────────────────────┴──────────────────────────────────────────────┘
```

## Project Structure

```
├── app/
│   ├── api/files/[id]/          # API route: fetch a PDF file by ID
│   ├── intern/                  # Internal area (authenticated route)
│   │   ├── protokolle/[type]/   # Protokolle pages (av, ac, dac, cc)
│   │   └── statuten/[document]/  # Statuten pages
│   └── layout.tsx               # Root layout
├── components/
│   └── ui/                      # shadcn/ui components
├── hooks/                       # React hooks (e.g. use-mobile)
├── lib/                         # Server utilities, format helpers, API helpers
├── types/                       # TypeScript type definitions
└── public/                      # Static assets (Wappen, SVGs)
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
DB_HOST=127.0.0.1
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
ARCHIVE_ROOT=
```

| Variable | Description |
|---|---|
| `DB_HOST` | PostgreSQL host |
| `DB_PORT` | PostgreSQL port (default: `5432`) |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `ARCHIVE_ROOT` | Absolute path to the directory where PDF files are stored |

## Local Development

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

```bash
npm run test   # Run tests
npm run lint   # Run linter
```

## Status

> **This repository is complete and no longer actively developed.**
>
> It serves as a reference implementation in Next.js. The project is being rebuilt from scratch using Django — see `documents-archive-django` for the active repository.
