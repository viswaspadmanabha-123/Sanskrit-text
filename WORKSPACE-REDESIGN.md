# Workspace UI redesign

## Layout

This update combines:

1. **Option 2 — Tabbed learning workspace:** Lesson, Practice, Reference and Reader views are separated into tabs. Only one panel is visible at a time.
2. **Option 3 — Learning dashboard:** a persistent desktop sidebar lists Levels 1–10, Source-Based Learning and the Upanishad Library. On mobile it becomes a slide-in drawer.

## Upanishad visual alignment

The learning application uses the same visual language as `upanishads/index.html`:

- warm parchment background and warm white reading surfaces
- terracotta accent (`#bf5a1f` in light mode)
- compact sticky translucent header
- system UI text and Noto Serif Devanagari for Sanskrit
- rounded cards, subtle borders and restrained shadows
- light/dark theme preference shared through localStorage key `theme`

The full Upanishad application is loaded in the Text Library workspace from `../upanishads/`. The original `upanishads/index.html` file is byte-for-byte unchanged. Source-based learning still reads the extracted `data/upanishads-learning-library.json` file generated from the original embedded `UP_LIB` content.

## Existing functionality preserved

- Original course lesson, quiz and progress element IDs are preserved.
- Existing lesson, grammar and source-library JavaScript files are unchanged.
- Existing JSON lesson, exercise and source data are unchanged.
- The original Upanishads application remains a separate static application.
- Source deep links open the embedded Text Library workspace.

## Responsive behavior

- Desktop: 252px left navigation rail plus a wide lesson workspace.
- Tablet: narrower navigation rail and flexible content column.
- Mobile: slide-in navigation drawer, horizontally scrollable lesson navigation and full-width tabs.
- Text Library: embedded full application with its own internal scroll and controls.

## Deployment

Keep the repository structure intact and deploy the repository root as a Render Static Site (`Publish Directory: .`, no build command).


## Navigation redesign: one clear hierarchy

The course now uses one consistent navigation model on desktop and mobile:

1. **Course level** — choose one of the ten levels in the left navigation.
2. **Lesson within that level** — the selected level's lesson list expands directly beneath the active level in the same sidebar.
3. **Workspace view** — use the clearly labelled workspace tabs (Study, Reference, Practice, Read) to change the kind of work without changing the selected lesson.

The old lesson-navigation column inside each lesson layout has been removed from the visible content area. Level 1's duplicate unit-card navigation has also been removed from its Overview tab; its ten units are represented once in the shared sidebar. The lesson content therefore uses the full available width.

On mobile, the same hierarchy is retained inside the slide-in course drawer. Workspace tabs become a horizontally scrollable strip. The text library remains a separate top-level destination, not another course level.


## Global readability palette overhaul

The learning application now uses one high-contrast warm-light palette across all course levels, lesson subsections, consonant/vowel inventories, tables, cards, exercises, quizzes, reference panels, and navigation. The palette is intentionally light-only so OS dark-mode preferences cannot cause white text to be inherited by pale legacy cards. The Upanishads standalone HTML remains byte-for-byte unchanged; its own reading interface retains its existing theme.
