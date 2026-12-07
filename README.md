# CP Chemistry Study Tools

Online test-prep tools for my high school CP Chemistry class. Students choose the topic they know least, review that topic's lecture slides, then answer multiple-choice and click-and-type labeling questions with instant feedback.

**Live site:** https://iamclau.github.io/cp-chemistry-study-tools/

## Units

| Tool | Covers | Topics | Questions | Link |
|---|---|---|---|---|
| Semester 1 Final | Units 1–6, grouped by unit | 44 | 220 | [Open](https://iamclau.github.io/cp-chemistry-study-tools/semester-1-final/) |
| Final Review Game | Quiz-show board for class review (teams on whiteboards) | 6 categories | 265 clues | [Open](https://iamclau.github.io/cp-chemistry-study-tools/final-review-game/) |
| Explain This: Unit 5 IMF practice | Worked answers with Lewis, 3-D and force drawings + a try-one check, linked from the Unit 5 Slides 3 practice slides | 4 problems | 4 try-ones | [Open](https://iamclau.github.io/cp-chemistry-study-tools/explain-unit-5-imf/) |
| Explain This: Unit 6 ionic naming | Worked answers (ion charges, charge balance, crisscross, Roman numerals) + a typed try-one, linked from Unit 6 Slides 1 | 5 problems | 5 try-ones | [Open](https://iamclau.github.io/cp-chemistry-study-tools/explain-unit-6-ionic/) |
| Explain This: Unit 6 polyatomic ions | Parentheses, ammonium, -ate/-ite, Roman numerals with polyatomic ions; linked from Unit 6 Slides 2 | 5 problems | 5 try-ones | [Open](https://iamclau.github.io/cp-chemistry-study-tools/explain-unit-6-polyatomic/) |
| Explain This: Unit 6 molecular compounds | Prefixes, molecular formulas, ionic vs molecular, fixing common mistakes; linked from Unit 6 Slides 3 | 5 problems | 5 try-ones | [Open](https://iamclau.github.io/cp-chemistry-study-tools/explain-unit-6-molecular/) |

The Semester 1 Final tool is grouped by unit, one color per unit:

| Unit | Topic | Topics |
|---|---|---|
| Unit 1 | Intro, Math & Measurement | 10 |
| Unit 2 | Energy & Matter | 8 |
| Unit 3 | Atoms & Elements | 6 |
| Unit 4 | Electronic Structure & Periodic Trends | 11 |
| Unit 5 | Bonding | 6 |
| Unit 6 | Naming & Formulas | 3 |

## Why I built it

Students study best when they start with what they don't know. The tool sends them straight to the slides and questions for the topic they pick. Every question from the Semester 1 Final study guide is included, plus questions from the slides and the unit study guides; questions based on the final exam are reworded so they are not identical to the test.

## Features

- Topic picker with each student's best score saved in their browser
- Slide review for each topic, with a "Show slide" link on every question
- Multiple-choice questions with one-line explanations, including figure questions (ruler, graduated cylinder, orbital diagrams)
- Click-and-type labeling questions (metric prefixes, changes of state, heating curve, the atom, periodic table regions and blocks, the visible spectrum, Bohr energy levels, VSEPR shapes) that accept misspellings
- Results page with "Retry missed"
- Direct links to a topic (for example `semester-1-final/#vsepr`) to post in Schoology
- Works on phones and Chromebooks; no login, no data collected

## How it works

| File | What it holds |
|---|---|
| `index.html` | The engine: topic grid, slide viewer, questions, grading, results |
| `data.js`, `data2.js` | The topics and questions |
| `slides/` | Lecture slide images |
| `figs/`, `diagrams/` | Figures and diagrams drawn for the questions |

Typed answers are graded by matching to the closest accepted answer, so small spelling mistakes are allowed but similar terms are never confused.

## Run it

Open `semester-1-final/index.html` in any browser, or use the live site.

## Privacy

This repository contains course materials only — no student names, IDs, grades or work. The tools store nothing except a student's own best scores in their own browser. `.gitignore` blocks common student-data files (scans, spreadsheets, documents) as an extra safeguard.

## How I built it

I designed the tools, chose the topics, and checked the chemistry and the questions. Claude (Anthropic's AI) wrote most of the code and drafted questions from my study guides and slides for me to review.

## Related

- [CP Biology Study Tools](https://github.com/iamclau/cp-biology-study-tools)
- [Electron Configuration Explorer](https://github.com/iamclau/electron-config-explorer)
- [VSEPR Shape Explorer](https://github.com/iamclau/vsepr-visualization-tool)

## License

MIT — see [LICENSE](LICENSE).
