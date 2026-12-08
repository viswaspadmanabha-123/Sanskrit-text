# Source-based learning redesign

This update redesigns the Source-based Sanskrit Learning workspace while preserving the existing source library, IDs, learning-stage activities, vocabulary quiz and reading/analysis functionality.

## UX changes
- Read & Analyse is now the default workspace tab.
- The source identity/intro header is shared above the tabs instead of consuming the Learning Pathway tab.
- Source selection, collection, verse selection and search are grouped in a compact responsive toolbar.
- Desktop reading uses a two-column analysis layout for anvaya/translation and padapāṭha/sentence-role material.
- Mobile collapses to a single column with compact controls and a sticky workspace tab bar.
- Padapāṭha word chips have a bounded scroll region to avoid excessive page length.
- Theme tokens are used for surfaces, borders, foregrounds and controls so light and dark modes remain consistent.
- Learning Pathway and Vocabulary Quiz are separate focused workspaces.

## Preserved
- Source JSON data and source attribution.
- Existing source-selection and learning-stage element IDs.
- Existing grammar notes, anvaya, translation, padapāṭha, wheels, practice mode and quiz behavior.
- Original Upanishads page.

## Validation
- 43 JSON files parse successfully.
- JavaScript syntax checks pass for workspace-ui.js and upanishad-learning.js.
- 288 HTML IDs; no duplicates.
- A local browser smoke test could not be completed because the browser runtime blocked localhost navigation. Visual verification is therefore still recommended after deployment.
