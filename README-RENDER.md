# Sanskrit Study Hub — Render static deployment

This folder is a complete static site. It contains:

- `/index.html` — landing page linking both applications
- `/sanskrit-learning/` — the complete ten-level Sanskrit Learning course and its JSON data
- `/upanishads/` — the standalone Upanishads HTML (the Vishnu Sahasranama B19 version)

## Deploy on Render

1. Create a GitHub repository, for example `sanskrit-study-hub`.
2. Upload/push the **contents of this folder** to the repository root. The root should contain `index.html`, `sanskrit-learning/`, `upanishads/`, and this README.
3. In Render, choose **New → Static Site** and connect the repository.
4. Configure:
   - Branch: `main` (or your chosen branch)
   - Build Command: leave empty
   - Publish Directory: `.`
5. Create the Static Site. Render will publish the static files and provide a `*.onrender.com` URL.

## Expected URLs

- `https://YOUR-SITE.onrender.com/`
- `https://YOUR-SITE.onrender.com/sanskrit-learning/`
- `https://YOUR-SITE.onrender.com/upanishads/`

## Local test before deployment

Run from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`. Test both links. In the Sanskrit Learning app, open several levels and verify lesson JSON and quiz data load. Do not test by double-clicking `index.html`; the course uses `fetch()` for JSON and needs an HTTP server.

## Important

- Keep the complete `sanskrit-learning` directory structure intact. Do not upload only its `index.html`; the JS, CSS, lessons, exercises and data folders are required.
- The Upanishads page is copied as a standalone HTML file and is not otherwise edited in this package.
- Both apps run entirely in the browser; no server-side runtime or database is required.
- Sanskrit Learning progress and quiz scores are stored in the visitor's browser using local storage. They do not automatically sync across devices.


## Source-linked Sanskrit Learning

The Sanskrit Learning app now includes a **Source-Based Reading Lab** that uses the embedded `UP_LIB` data from `upanishads/index.html`. The source library is extracted into `sanskrit-learning/data/upanishads-learning-library.json` so the static site can fetch and query it efficiently without executing the entire Upanishads application inside the learning app.

The lab currently indexes 19 texts and 3,388 mantra / verse entries, including the Upanishads represented in the source data, Bhagavad Gītā, Aṣṭāvakra Gītā, Śrī Rudram Namakam and Chamakam, and Viṣṇu Sahasranāma. It provides text and verse selection, Sanskrit search, source-provided padapāṭha, anvaya, anvayārtha, translation, available kāraka-wheel fields, word-meaning reveal practice, and vocabulary quizzes generated from the selected text's padapāṭha.

**Important source fidelity:** The study lab displays the fields present in the source HTML. It does not invent missing IAST, padapāṭha, anvaya, translation or grammatical analysis. If you later edit the `UP_LIB` data embedded in `upanishads/index.html`, regenerate `sanskrit-learning/data/upanishads-learning-library.json` from that updated `UP_LIB` before redeploying, so both applications stay in sync.


## Progressive source-text learning pathway

The Sanskrit Learning app includes an eleven-stage learning pathway in its Source-Based Reading Lab. Select a text and entry, then choose:

1. Beginner: recognise words and their supplied meanings.
2. Elementary: recall supplied meanings while viewing the mantra context.
3. Intermediate: compare padapāṭha and anvaya when those fields exist.
4. Advanced: practise kartṛ identification from supplied wheels data where enough source data exists.
5. Independent: write a translation and compare it with supplied anvayārtha/translation. Free-form translation is self-assessed, not automatically graded.

Stage completion is saved in the browser's local storage separately for each selected text. The learning pathway does not invent missing IAST, padapāṭha, anvaya, translation or sentence-role fields.

## Source-linked Sanskrit grammar explorer

The Sanskrit Learning application includes a Source-Based Reading Lab that reads the extracted `sanskrit-learning/data/upanishads-learning-library.json` file. The sixth learning stage, **Grammar lab — investigate word forms**, provides a rule-of-thumb ending explorer for words in the selected source entry. It displays the source-supplied word gloss separately from possible grammatical patterns.

Important limitation: this is an introductory suffix-pattern aid, not a complete Sanskrit morphological parser. Sanskrit forms can be ambiguous, irregular, Vedic, compounded or affected by sandhi. Candidate endings must be checked against sentence context and a reliable grammar reference. It does not fabricate grammatical tags absent from the source library.


## Sanskrit grammar paradigm workshop
The Source-Based Reading Lab now includes Stage 7, a curated paradigm workshop. It loads `sanskrit-learning/data/grammar-paradigms.json` and displays five nominal paradigms (राम, फल, लता, नदी, गुरु) and three present-tense parasmaipada conjugations (भू, पठ्, गम्). The tables are reference paradigms, not automatic morphological analyses of the source corpus. Keep the JSON file alongside the other application data when deploying.


## Latest learning enhancement — Stage 8

The Source-Based Reading Lab includes contextual morphology practice. A learner selects a padapāṭha word; the tool searches the included curated nominal and verbal paradigms for exact surface-form matches, displays candidate analyses and the full reference paradigm, and places the word back in the source mantra/anvaya/wheels context where those fields exist. The learner writes a reasoned analysis before recording completion. This is candidate matching, not a complete morphological parser. The current reference bank covers five nominal paradigms and three present-parasmaipada paradigms only.


## Stage 9 — Sandhi and Samāsa workshop

The ninth stage introduces six curated sandhi examples and five compound examples with vigraha, type labels, explanatory notes and multiple-choice questions. The learner then applies the method to the currently selected source mantra by recording a possible boundary or compound analysis and the evidence used. The teaching examples are clearly separated from the source text; the application does not claim to automatically split or classify arbitrary Upanishad words. It warns that sandhi and compound interpretation can be ambiguous and should be checked against padapāṭha, context and a trusted grammar. The data is stored in `sanskrit-learning/data/stage9-sandhi-samasa.json`.


## Source-based Sanskrit learning — Stage 10

The Source-Based Reading Lab includes Stage 10 (Dhātu and Kṛdanta), backed by `sanskrit-learning/data/stage10-dhatu-krdanta.json`. It teaches selected क्त, क्त्वा, तुमुन् and शतृ forms for four roots. The examples are explicitly curated teaching examples, not a complete morphology engine or an assertion that each example occurs in the source corpus. Progress is stored locally in the browser.


## Stage 11 — Sentence Construction (वाक्यरचना)

Stage 11 helps learners move from grammatical analysis to composing simple Sanskrit sentences. It presents eight sentence patterns: intransitive clauses, transitive clauses, adjective agreement, locative expressions, instrumental expressions, genitive relationships, absolutive sequences and infinitive purpose constructions. It includes six guided English-to-Sanskrit composition prompts, optional hints, model answers, IAST and explanations, plus an eight-question knowledge check. Learners can insert words from the currently selected source entry's padapāṭha into their draft as vocabulary prompts. The tool explicitly warns that source forms are not automatically inflected to fit a newly composed sentence.

The model sentences and tasks are original learner examples, not quotations from the Upanishads. Free-form compositions are not automatically graded. To record Stage 11 completion, learners must submit a sentence attempt, score at least 6/8 on the knowledge check, and complete at least two self-assessment checks. Stage completion is stored locally for each selected text. The data is in `sanskrit-learning/data/stage11-sentence-construction.json`.


### Latest learning additions
The Sanskrit Learning app now includes source-based Stages 12–14: Translation Workshop, Connected Reading and Independent Reading Capstone. The stages use the extracted Upanishads library and preserve missing source fields as missing. Learner drafts are stored locally in the browser.


### Source-based Sanskrit learning: Stage 15
The learning application includes Stage 15, Vedic Text Reading and Accent Awareness (वैदिकपाठः). It reports visible accent-related marks in the selected source transcription and explicitly requires verification against the edition's notation key. It does not claim to teach or certify Vedic recitation.


## Source-based learning Stage 16

Stage 16 (Śikṣā / Sanskrit phonetics) adds vowel quantity, traditional articulation places, consonant-class contrasts, semivowels, sibilants, anusvāra and visarga, source-text observation, and an eight-question assessment. It is text-only and does not claim to provide audio or certify pronunciation/Vedic recitation. Data: `sanskrit-learning/data/stage16-shiksha.json`.

## Compact learning interface update

The Sanskrit Learning page now uses progressive disclosure to reduce unnecessary page length:
- Level 1 supporting material (curriculum map, guided example, vocabulary, graded reader, quiz and completion checklist) is expandable; the active lesson remains the primary view.
- Levels 2–10 keep the selected lesson prominent and place reference labs, reading sections, quizzes and completion notes in expandable panels.
- Only one main course level stays expanded at a time.
- The former long navigation row is replaced by quick links and a course jump selector.
- A back-to-top control, sticky desktop lesson navigation, compact mobile navigation and bounded source-word list reduce scrolling.
- All original lesson data and source-text content are retained. The Upanishads HTML file is not modified.

The compact behaviour is implemented in `sanskrit-learning/js/ux-compact.js` and appended styles in `sanskrit-learning/css/style.css`.

## Unified learning workspace UI (December 2026)

The Sanskrit Learning interface now combines a persistent course-navigation sidebar with a tabbed work area:

- The left navigation switches between Levels 1–10, Source-Based Learning, and the full Upanishad Library.
- Each level is divided into focused tabs such as Lesson, Practice, Reference, and Reader. Only the selected tab is displayed, reducing long continuous pages.
- On mobile, the course navigation becomes a slide-in drawer; the lesson's internal navigation becomes a compact horizontal strip.
- The full Upanishads application is available in the Text Library workspace through an iframe pointing to `../upanishads/`. It remains a separate application and its source HTML is preserved unchanged.
- The Source-Based Learning workspace continues to use the extracted JSON library generated from the Upanishads `UP_LIB` data.

The learning workspace adopts the Upanishads reader's warm paper background, terracotta accent, compact sticky header, serif Devanāgarī text treatment, rounded reading cards, and light/dark theme preference. The theme preference uses the same `theme` localStorage key as the Upanishads application.

The tabbed layout moves existing DOM nodes without changing their IDs, so the lesson scripts and data bindings continue to address the same elements. Test the course navigation, all level tabs, the Source-Based Learning controls, and the embedded Text Library after deployment.
