# Weekly Pulse Desk

Personal offline desktop task tracker. Captures work tasks during the week and generates meeting-ready weekly reports. Single-user, offline-first.

## Stack

- SvelteKit 2 + Svelte 5 + TypeScript
- Tauri 2 (desktop wrapper, Rust backend)
- SQLite (local persistence via Tauri commands)
- Tailwind CSS v4
- bits-ui (headless components)
- shadcn-svelte conventions for UI components (in `src/lib/components/ui/`)

## Project Structure

```
src/
  lib/
    components/
      ui/        # shadcn-svelte base components (do not modify internals)
      app/       # app-specific components
    interfaces/  # TypeScript types and interfaces
    hooks/       # Svelte custom stores/hooks
    utils.ts     # cn() helper and shared utilities
  routes/
    +page.svelte       # main app shell
    +layout.svelte     # root layout
src-tauri/             # Rust/Tauri backend
```

## Current Status

Frontend scaffold is in-memory only. Next milestone: wire Tauri commands and SQLite persistence.

Planned implementation order:
1. ✅ SvelteKit + Tauri + UI scaffold
2. Tauri commands + SQLite wiring
3. Task CRUD persistence
4. Weekly report date-range filtering
5. Fullscreen presentation mode
6. Markdown copy export + SQLite backup

## Dev Commands

```bash
npm run dev        # SvelteKit dev server
npm run check      # svelte-check + TypeScript
npm run build      # production build
```

For Tauri (desktop):
```bash
npx tauri dev      # dev with native window
npx tauri build    # package desktop app
```

## Code Rules

- Always use TypeScript. No plain JS.
- Use Svelte 5 runes (`$state`, `$derived`, `$effect`). Never use legacy Svelte 4 stores or reactive declarations.
- Keep components small and single-purpose. If a component does more than one thing, it should be split.
- Interfaces and types go in `src/lib/interfaces/`. Co-locate only if the type is truly component-local.
- Do not modify files inside `src/lib/components/ui/` — these are generated shadcn-svelte components.
- App-specific components go in `src/lib/components/app/`.
- Use `cn()` from `$lib/utils` for conditional class merging.
- No inline styles. Tailwind only.
- Data flow: user action → validation → SQLite write (via Tauri command) → reactive state update.

## What's Out of Scope (v1)

- Team collaboration
- Cloud sync
- Jira or external integrations
- Recurring tasks
