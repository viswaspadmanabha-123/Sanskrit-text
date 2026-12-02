UPANISHADS LIBRARY — RENDER STATIC SITE

Contents
--------
index.html
  Complete self-contained Upanishads library, including embedded scripture
  content, grammar lookup data, styling, and reader JavaScript.

Deploy on Render
----------------
1. Create a GitHub repository, for example: upanishads-library.
2. Upload index.html to the repository root and commit the change.
3. In Render, choose New > Static Site.
4. Connect the GitHub repository and select the branch (usually main).
5. Configure:
   - Build Command: echo "No build step required"
   - Publish Directory: .
6. Click Create Static Site and wait for the deploy to become Live.
7. Open the onrender.com URL shown on the Render service page.

Notes
-----
- This is a static HTML site; no backend, Node.js server, or database is needed.
- The HTML includes all scripture and grammar data in the file.
- An internet connection is needed for the externally hosted web fonts;
  the site content itself is embedded in index.html.
- Keep a separate backup before publishing future revisions.
