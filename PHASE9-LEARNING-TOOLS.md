# Sanskrit Study Hub · Phase 9

## Word-form Laboratory
- Added a data-driven explorer for the curated noun and verb paradigms in `sanskrit-learning/data/grammar-paradigms.json`.
- Noun tables show all eight vibhaktis across singular, dual and plural.
- Verb tables show selected present-tense (लट्) parasmaipada forms across person and number.
- The UI explicitly describes the tables as selected teaching paradigms, not a complete Sanskrit morphology engine.

## Vocabulary Review
- Added a review interface using `data/vocabulary-level1.json`.
- Review progress and next-due timestamps are stored in localStorage under `sanskritPathVocabScheduleV1`.
- Simple intervals: Again (re-queue in current session), Hard (1 day), Good (2 days), Easy (4 days).
- This is a lightweight local spaced-review aid, not a validated mastery or adaptive assessment system.

## Technical notes
- New script: `sanskrit-learning/js/learning-tools.js`.
- New styles appended to `sanskrit-learning/css/workspace-ui.css`.
- Existing sentence laboratory, grammar reference, source library and ten-level curriculum retained.
- Static site must be served over HTTP(S), not opened with `file://`, because lesson data is loaded with `fetch()`.
- No live browser visual or interaction test has been performed in this build.
