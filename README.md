# Weekly Pulse Desk

Personal offline desktop task tracker for capturing work tasks and generating meeting-ready weekly reports in fullscreen or markdown.

## Project Summary

Weekly Pulse Desk is a single-user desktop app designed to help you track tasks during the week, then present clean progress updates during meetings.

The app is offline-first, cross-platform, and built to be both practical for daily work and strong as a public portfolio project.

## Target User

- Single user (personal desktop workflow)

## Core Features (v1)

- Task CRUD with fields:
	- Title
	- Short description
	- Status
	- Created timestamp
	- Updated timestamp
- Task statuses:
	- Pending
	- In Progress
	- Blocked
	- Done
- One-click Include in Weekly Report toggle per task
- Dynamic custom date range for report generation
- Fullscreen live presentation mode for meetings
- Copy report output to markdown
- Backup by copying/exporting the SQLite database file

## Tech Stack

- SvelteKit + TypeScript
- Tauri desktop wrapper
- SQLite local database

### Why this stack

- Offline-first by default
- Cross-platform desktop packaging
- Lightweight runtime footprint
- Fast UI development with polished macOS-inspired branding

## Architecture Sketch

### Components

- UI Shell:
	- Branded macOS-inspired layout with sidebar, task panel, and report panel
- Task Module:
	- Create, edit, update status, and toggle report inclusion
- Report Module:
	- Compute report output from selected custom date range
- Presentation Module:
	- Fullscreen meeting view with clean typography
- Export Module:
	- Markdown generation and clipboard copy
- Persistence Module:
	- SQLite tables for tasks and report metadata
- Backup Module:
	- Export DB Copy action for SQLite file duplication
- Tauri Bridge:
	- File dialog, clipboard, and filesystem operations

### Data Flow

User action -> validation -> SQLite write -> reactive UI refresh

### Release Flow

Native installers for Windows, macOS, and Linux using a CI matrix.

## Project Scope

### In scope (v1)

- Personal task tracking
- Weekly reporting
- Presentation-ready output
- Local backup/export

### Out of scope (v1)

- Team collaboration
- Cloud sync
- Jira integration
- Recurring tasks

## Development Status

Currently in setup and foundation phase.

Planned implementation order:

1. Initialize SvelteKit + Tauri + SQLite wiring
2. Build task CRUD and status flow
3. Add weekly report include toggle and date-range reporting
4. Implement fullscreen presentation mode
5. Add markdown copy export and SQLite backup copy
6. Package cross-platform desktop builds

## License

TBD
