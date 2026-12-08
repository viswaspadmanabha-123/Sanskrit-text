# Sanskrit Study Hub · Phase 8

## Sentence Laboratory

Phase 8 adds an interactive sentence laboratory to `sanskrit-learning/index.html`.

### Included
- Three guided sentence examples: active SOV/object-fronted order, passive construction, and a dative recipient construction.
- Devanāgarī input and word-by-word analysis tables.
- IAST and explicit grammatical labels for built-in example forms.
- Cautious ending-based hints for unknown words; these are deliberately marked as tentative.
- Alternative sentence frames with notes about emphasis and voice.
- Links back to the Grammar Reference and the source-based reading library.
- Responsive layout for mobile and desktop.

### Important limitation
This is a teaching aid, not a complete Sanskrit morphological parser. It does not claim to derive arbitrary forms, resolve sandhi, identify all stem classes, or generate a guaranteed correct anvaya. Unknown forms are flagged for manual checking. Built-in examples carry explicit curated analyses.

### Deployment
Keep the existing static-hosting setup. Serve the site over HTTP(S), not `file://`, because the page loads JSON with `fetch()`.
