# Sanskrit Learning UI/UX update

## Design approach
The previous page put most Level 1 supporting sections in one continuous column and used a long header navigation row. Later levels were already collapsed at the top level, but their reference material, quizzes and completion sections still created long expanded pages.

## What changed
- **Progressive disclosure:** optional curriculum map, vocabulary, reader, quiz, reference labs and completion panels open only when needed.
- **One level at a time:** opening a course level closes the previously open level.
- **Compact navigation:** quick links plus a jump selector for Levels 1–10 and the source-based Text Lab.
- **Sticky lesson navigation:** desktop lesson navigation remains available while reading; mobile lesson navigation becomes a horizontal strip.
- **Source reader compactness:** word tokens sit in a bounded scroll region rather than expanding the whole page; selected word meaning remains visible.
- **Back to top:** a small floating control is available for long study sessions.
- **Accessibility:** keyboard focus indicators, semantic disclosure summaries and reduced-motion support.

## Content and behaviour preservation
No lesson text, exercise data, source-library entries or Upanishads HTML content was intentionally removed or rewritten. Existing element IDs are preserved so the original lesson and quiz scripts can continue to find their targets. The new controller only wraps selected sections in native HTML `details` elements and adds navigation behaviour.

## Validation performed
- JavaScript syntax checks for `app.js`, `upanishad-learning.js` and `ux-compact.js`.
- JSON parse validation for all course data files.
- HTML parse and duplicate-ID check.
- Static HTTP smoke tests for the main pages, stylesheets and JavaScript/data assets.
- ZIP integrity test.

Full browser interaction testing was attempted, but the environment blocked browser navigation to both the local HTTP test server and local file URL. Please test the deployed page in Chrome/Edge on desktop and mobile before treating the UI change as fully browser-verified.
