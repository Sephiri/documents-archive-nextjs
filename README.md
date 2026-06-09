# Documents Archive

Internes Dokumentenarchiv für Protokolle und Statuten. Die Anwendung ermöglicht es Mitgliedern, Sitzungsprotokolle (AV, AC, DaC, CC) sowie Vereinsdokumente (Satzung, Vereinsordnung, Beschlussbuch, Fuxenfibel) direkt im Browser als PDF einzusehen.

## Techstack

### Frontend

| Technologie | Beschreibung |
|---|---|
| [Next.js 16](https://nextjs.org) | React-Framework mit App Router und Server Components |
| [React 19](https://react.dev) | UI-Bibliothek |
| [TypeScript](https://www.typescriptlang.org) | Typsichere Entwicklung |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS-Framework |
| [shadcn/ui](https://ui.shadcn.com) | Komponentenbibliothek (Style: `radix-vega`, Basisfarbe: Zinc) |
| [Radix UI](https://www.radix-ui.com) | Primitive, zugängliche UI-Komponenten |
| [Remix Icons](https://remixicon.com) | Icon-Bibliothek (`@remixicon/react`) |
| `class-variance-authority` | Varianten-Management für Komponenten |
| `tailwind-merge` | Konfliktfreies Zusammenführen von Tailwind-Klassen |
| `tw-animate-css` | CSS-Animationen für Tailwind |

**shadcn/ui Komponenten:** `Button`, `Badge`, `Breadcrumb`, `Card`, `DropdownMenu`, `Field`, `Input`, `Label`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Table`, `Tooltip`

### Backend

| Technologie | Beschreibung |
|---|---|
| Next.js API Routes | Serverseitige Endpunkte im App Router (`/api/files/[id]`) |
| [PostgreSQL](https://www.postgresql.org) | Datenbank für Dokumentmetadaten (`pg`) |
| `server-only` | Verhindert versehentliches Importieren von Servercode im Client |

### Testing & Tooling

| Technologie | Beschreibung |
|---|---|
| [Vitest](https://vitest.dev) | Unit-Test-Framework |
| [ESLint](https://eslint.org) | Linting mit `eslint-config-next` |

## UI-Layout

Die Anwendung nutzt ein dreispaltiges Layout mit einer kollabierenden Sidebar-Navigation.

**Protokoll-Ansicht** (Sidebar + Liste + PDF-Viewer):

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

**Statuten-Ansicht** (Sidebar + PDF-Viewer):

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

## Projektstruktur

```
├── app/
│   ├── api/files/[id]/     # API-Route: PDF-Datei nach ID abrufen
│   ├── intern/             # Interner Bereich (geschützte Route)
│   │   ├── protokolle/[type]/  # Protokoll-Seiten (av, ac, dac, cc)
│   │   └── statuten/[document]/  # Statuten-Seiten
│   └── layout.tsx          # Root-Layout
├── components/
│   └── ui/                 # shadcn/ui Komponenten
├── hooks/                  # React-Hooks (z. B. use-mobile)
├── lib/                    # Server-Utilities, Format-Helpers, API-Helpers
├── types/                  # TypeScript-Typdefinitionen
└── public/                 # Statische Assets (Wappen, SVGs)
```

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Die App läuft anschließend unter [http://localhost:3000](http://localhost:3000).

```bash
npm run test   # Tests ausführen
npm run lint   # Linting
```
