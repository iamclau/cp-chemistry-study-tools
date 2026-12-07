# Explain This pages

Each page walks through the practice problems from one slide deck. A student clicks "Explain this" on a practice slide and gets that problem explained in three short steps, each led by a drawing. Then a "Try one" box gives a new problem that checks itself, and a question box hands any follow-up question to ChatGPT with the class rules attached.

Live example: https://iamclau.github.io/cp-chemistry-study-tools/explain-unit-5-imf/ (Unit 5 Slides 3, intermolecular forces)

## Files

| File | What it does |
|---|---|
| `chem.py` | Takes a formula and works out the valence electrons, Lewis structure, VSEPR shape, bond ΔEN, polarity and intermolecular forces using the class rules. It also writes the step text. Handles diatomics and molecules with one central atom. |
| `draw.py` | Draws the 2-D Lewis structure (red δ labels), the shaded 3-D polarity model, and the two-molecule picture with the force as a dashed line. |
| `lewis2d.py`, `model3d.py` | The drawing engines. They are the same ones used for the review game and the exam keys. |
| `template.html` | The page: steps, try-one check, ChatGPT question box, and problem links. |
| `build.py` | Turns `problems.json` into `<slug>/index.html` and `figs/` at the repo root. |
| `buttons.py` | Makes the Google Slides requests that add the blue "Explain this" button to each practice slide. |
| `examples/unit-6-*/` | Unit 6 naming pages (ionic, polyatomic, molecular). Custom problems with figures from the Unit 6 slide builder; their try-ones use `"kind": "text"` (type a name or formula). |
| `examples/unit-5-imf/` | The Unit 5 IMF problem file and its hand-drawn figures (amino acids, methanol + water). |

## Making a new page

1. Read the deck and list each practice slide with its answer slide.
2. Write `examples/<name>/problems.json`:
   - `slug`: the folder name on the site.
   - `meta`: title, course and topic.
   - `slides`: the deck id, and a map from each practice slide id to its problem id.
   - `meta` may also set `rules` (class rules sent to ChatGPT) and `quick` (the three quick-question buttons); the IMF rules are the default.
   - A try-one can be `{"kind": "text", "type": "formula" | "name", "q", "acc": [answers], "why"}`: students type the answer; names ignore case and spaces, formulas keep case, and plain digits count as subscripts.
   - `problems`: use `"kind": "imf"` with a `formula` and a `try` formula for small molecules. Use `"kind": "custom"` with hand-written steps and figures for anything bigger.
3. Run `python3 tools/explain/build.py tools/explain/examples/<name>/problems.json`.
4. Check every problem in a browser: figures load, the Check button works, and the chemistry matches the answer slide.
5. Commit and push. GitHub Pages publishes the page.
6. Re-read the deck to get its `revisionId`, run `python3 tools/explain/buttons.py <problems.json> <revisionId>`, and send the output with the Slides connector's `update_presentation`. Then check the slides.

Class rules built in:
- ΔEN 0.0–0.3 nonpolar, 0.4–1.7 polar, 1.8+ ionic (C–H counts as polar).
- A symmetric molecule with no lone pairs on the central atom is nonpolar.
- Hydrogen bonds form only when H is bonded to N, O or F.
- Every molecule has London dispersion forces.
