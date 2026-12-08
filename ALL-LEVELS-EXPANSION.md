# Sanskrit Study Hub — All-levels expansion

This package continues the Classical Reader Expansion and adds practice material throughout Levels 1–10.

## What changed

- **Level 1:** two additional lessons, 12 vocabulary entries, three beginner reading passages, and five quiz questions.
- **Levels 2–6:** two supplementary worked-example lessons and five quiz questions per level.
- **Level 7:** two connected-prose lessons, one additional graded passage, and five quiz questions.
- **Level 8:** two additional classical-reading method lessons and five quiz questions. The existing Kālidāsa and Bhāsa selections remain, with their source notes.
- **Level 9:** two source-analysis lessons, an explicitly labelled original learner-practice passage alongside the authentic selections, and five quiz questions.
- **Level 10:** two sustained-reading lessons, an explicitly labelled original learner-practice passage, and five quiz questions.
- **Read & Analyse:** added a separate learner-composition catalogue with six graded entries. These are clearly identified as original teaching examples, not quotations from classical authors.
- Quiz retry labels and displayed counts were updated to use the actual question-bank sizes.

## Source and attribution policy

Original learner-created passages are explicitly labelled as such. They must not be cited or presented as classical Sanskrit literature. Existing classical selections retain their source references and should be checked against the linked edition where textual variants matter. No new classical quotation was introduced in this expansion.

## Validation

- All JSON files parse successfully.
- JavaScript syntax checks pass for `app.js`, `upanishad-learning.js`, and `workspace-ui.js`.
- The main Study Hub HTML has no duplicate element IDs.
- All added Level 7, 9 and 10 reader selector values exist in their corresponding passage data.
- The original `upanishads/index.html` is byte-for-byte unchanged from the previous package.
- A live browser interaction/visual test was not performed; deploy or run through a local HTTP server rather than opening with `file://`.

## Render deployment

Deploy the same static site root as before. Keep the complete `sanskrit-learning` folder, including `data`, `lessons`, `exercises`, `corpus`, `js`, and `css`. The app loads JSON with `fetch`, so it must be served over HTTP(S).
