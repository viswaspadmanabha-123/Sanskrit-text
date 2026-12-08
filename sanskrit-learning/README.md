# Sanskrit Path — Level 1: Complete Beginner

A standalone static website for a learner starting Sanskrit with no prior knowledge. Devanāgarī is primary; IAST is available as optional support.

## Included in this release
- Ten sequenced beginner units: vowels, consonants, vowel signs, syllables, special signs and conjuncts, pronunciation, word reading, punctuation, vocabulary, and first graded reading.
- Complete beginner reference for the main Sanskrit consonants and independent vowels.
- Searchable starter vocabulary.
- Five short original learner passages with word help, anvaya, translations and comprehension prompts.
- Thirty-question interactive knowledge check with explanations and saved best score.
- Lesson completion tracking saved locally in the browser.
- Responsive desktop and mobile layout; no backend required.

## Run locally
From this folder, run `python -m http.server 8000` and open `http://localhost:8000`.

## Deploy to Render
Create a Static Site connected to this folder/repository:
- Build command: leave blank
- Publish directory: `.`

## Scope and accuracy notes
This is the completed first level, not the complete Sanskrit course. Level 1 teaches script recognition, basic pronunciation and very early reading. It does not yet teach full declension tables, conjugation paradigms, Sandhi rules or complete sentence grammar; these are sequenced into later levels.

The five graded reading passages are original constructed learner examples, not quotations from scripture. Starter vocabulary and notes are introductory. The Upanishads grammar CSV has not been imported into this site because it contains unanalysed records and requires a separate validation and mapping pass. No unverified corpus analyses have been presented as authoritative.

The browser saves progress and best quiz score locally on the device. Progress is not synchronised across devices.

## Level 2: Building simple sentences
- Eight guided lessons: subject and verb; beginner word order; grammatical gender; singular/dual/plural; pronouns; grammatical person; the present-tense parasmaipada pattern of पठ्; simple objects, questions and negation.
- A complete 3 × 3 present-tense table for पठ्, with examples.
- A guided sentence builder that checks subject/verb person agreement for its limited example set.
- Thirty interactive practice questions with explanations and a locally saved best score.
- Level 2 completion progress saved locally in the browser.

Level 2 is an introductory course. It teaches selected nominative pronouns, one verb pattern and a few object examples. Full noun declensions are reserved for Level 3; other verb classes, voices and lakāras are reserved for later study. The sentence builder intentionally warns about mismatched persons and is not a general Sanskrit parser or conjugator.

## Level 3: Subanta — noun forms
- Ten lessons covering subanta, three numbers, eight cases, case functions, six core noun paradigms, pronoun forms and adjective agreement.
- Full eight-case × three-number paradigms for राम (masculine a-stem), फल (neuter a-stem), लता (feminine ā-stem), नदी (feminine ī-stem), हरि (masculine i-stem) and गुरु (masculine u-stem).
- Interactive case/pattern selector and full declension tables.
- Selected declension references for अस्मद्, युष्मद् and तद् pronouns.
- Forty interactive review questions with explanations and locally saved best score.
- Level 3 lesson progress saved locally.

Accuracy and scope: these are standard teaching paradigms for the named model nouns. Sanskrit has additional stem classes, irregular forms and context-sensitive uses. The eight case labels and English glosses are introductory; actual case usage is construction-dependent. Pronoun tables show common forms, including short enclitic variants where relevant; these variants are context-sensitive. This is a learning reference, not a complete grammar or a substitute for checking a specific text's morphology.

## Level 4: Tiṅanta — finite verbs
- Ten guided lessons covering dhātu, present stems, person and number, parasmaipada and ātmanepada, and five beginner lakāras: लट्, लङ्, लृट्, लोट् and विधिलिङ्.
- Interactive conjugation lab with model tables for पठ्, भू and गम् (parasmaipada), and लभ् (ātmanepada).
- Twenty common upasargas with introductory meaning notes and examples.
- Forty interactive review questions with explanations and locally saved best score.
- Level 4 lesson progress saved locally.

Accuracy and scope: the tables are standard teaching paradigms for the named roots and selected lakāras. Sanskrit verb morphology includes ten traditional gaṇas, irregular roots, pada restrictions and context-sensitive usages. The ātmanepada tables for लभ् are presented as model forms; learners should use a standard grammar/dictionary to verify uncommon forms. Parasmaipada/ātmanepada are grammatical pada categories and do not map perfectly onto English active/middle voice. The course does not yet cover all gaṇas, perfect/aorist forms, passive, causative, desiderative, intensive or all derivative formations.


## Level 5 and usability update

Level 5 adds ten guided lessons covering sandhi, sandhi-viccheda, samāsa and vigraha, kṛdanta, taddhita, upasarga and pratyaya; an interactive word-formation reference; and a 40-question quiz. Level 3's missing interface has also been restored using the existing noun-declension lesson data and exercise bank.

Levels 2–5 are now collapsed course panels by default, keeping the page compact. Open a level from its summary bar or the top navigation. Lesson content is replaced in place rather than appended. Progress and quiz best scores remain stored locally in the browser.

Run with a local web server (for example `python -m http.server 8000` from this folder) or deploy the folder as a static site. Fetch-based lesson data will not load reliably when opening `index.html` directly with `file://`.


## Level 6 — Sentence Analysis and Anvaya

Level 6 adds ten lessons on kāraka roles, vibhakti versus kāraka, agreement, adjectives and modifiers, Sanskrit word order, anvaya, sentence parsing, clauses and a short graded prose passage. It includes a sentence-analysis lab with five worked examples and a 40-question quiz with feedback.

Progress is saved locally in the browser. Level 6 is a collapsible panel like the preceding levels. Run the site with a local web server (for example `python -m http.server 8000`) or deploy the folder to a static host; the lesson data is loaded with fetch and may not load from a `file://` URL.


## Level 7 — Sanskrit Prose Reading and Comprehension

Level 7 adds ten lessons on reading strategy, participles, present active participles, past passive participles, absolutives, participles versus absolutives, relative-correlative constructions, sentence transformations, paragraph cohesion and independent reading. The graded reader includes four passages with Sanskrit text, IAST, translations, vocabulary, grammar notes and comprehension prompts. A 40-question quiz gives answer feedback and stores the best score locally.

The Level 7 panel is collapsible and its lesson content updates in place. Run the website through a local web server (for example `python -m http.server 8000`) or deploy the folder to a static host; lesson data is fetched from JSON and may not load when opening `index.html` directly with `file://`.


## Level 8 — Classical Sanskrit Reading

Level 8 adds ten lessons on classical prose reading, compound analysis and vigraha, participial clauses, subordinate clause connectors, indirect speech, narrative reference tracking, figurative expressions, anvaya and extended translation. It includes four graded classical-style reading passages with Devanagari, IAST, English translation, vocabulary, grammar notes and comprehension prompts, plus a 40-question interactive quiz.

Level 8 progress and best quiz score are saved locally in the browser. As with the earlier levels, serve the folder through a local web server or deploy it as a static site; opening `index.html` directly with `file://` will prevent JSON fetches from working.


## Level 9 — Authentic Sanskrit texts and independent reading

Level 9 adds ten lessons on source context, sandhi, padapāṭha, morphology, anvaya, compounds, particles, contextual interpretation, responsible use of commentaries and independent text study. The reader contains selected authentic passages from Bhagavad Gītā 2.11, 2.13 and 2.22 and Īśā Upaniṣad 1, with Devanāgarī, IAST, English translations, vocabulary, grammar notes and comprehension prompts. Forty interactive questions assess reading method and grammatical interpretation. Progress and best quiz scores are stored locally in the browser.

The translations are concise learner-oriented renderings; the Īśā Upaniṣad opening expression is intentionally noted as interpretively contested. For formal study, compare a trusted edition and traditional commentaries.


## Level 10 — Sustained reading of Sanskrit literature

Level 10 adds ten lessons on sustained reading practice, tracking references across sentences, paragraph architecture and discourse markers, long compounds and nested syntax, participles and absolutives, literal-to-readable translation, critical use of dictionaries and commentaries, narrative and dialogue, an independent translation project and a cumulative reading assessment. The reader contains four extended original teaching compositions: a village assembly, a teacher and student, a traveller in a forest and a manuscript keeper. Each includes Devanāgarī, IAST, a learner translation, vocabulary, grammar notes and comprehension prompts. These passages are newly composed learning material, not quotations from a classical source. A 40-question interactive quiz provides explanations; lesson progress and best score are saved locally in the browser.

The recommended independent project is an 8–15 sentence passage from a text and edition selected by the learner. Record the source, padaccheda where needed, difficult morphology, anvaya or clause map, literal and polished translations, and unresolved questions. Level 10 is the current final course level; after it, continue by choosing a genre or author for sustained reading with a reliable edition, grammar and dictionary.

As with the other levels, run the folder through a local web server (for example `python -m http.server 8000`) or deploy it as a static site. JSON lesson, passage and quiz data are fetched at runtime and will not load reliably from a `file://` URL.


## Source-based learning stages 12–14

- Stage 12: Translation Workshop. Uses the selected source entry's own Sanskrit, padapāṭha, anvaya, anvayārtha and translation only when present. Learner drafts and journal notes are saved in browser localStorage; free-form translations are self-assessed.
- Stage 13: Connected Reading. Displays up to three consecutive source entries from the selected text and prompts the learner to track references, repeated words, structure and uncertainty.
- Stage 14: Independent Reading Capstone. Builds a small portfolio from up to three consecutive entries, with source fields revealed on demand, a self-assessment checklist and knowledge check.

The stages do not fabricate missing source fields and do not claim automatic grading of free-form Sanskrit or English composition.


## Source-based learning Stage 15

Stage 15 introduces Vedic text reading and accent awareness. It inspects visible accent-related Unicode marks in the currently selected source transcription, preserves the source text, and asks learners to consult the edition's notation key. It deliberately does not infer Udatta/Anudatta/Svarita labels or generate recitation. The lesson data is in `data/stage15-vedic-reading.json`.


## Source-based learning Stage 16

Stage 16 (Śikṣā / Sanskrit phonetics) adds vowel quantity, traditional articulation places, consonant-class contrasts, semivowels, sibilants, anusvāra and visarga, source-text observation, and an eight-question assessment. It is text-only and does not claim to provide audio or certify pronunciation/Vedic recitation. Data: `sanskrit-learning/data/stage16-shiksha.json`.
