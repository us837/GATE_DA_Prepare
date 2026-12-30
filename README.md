# GATE DA Study Desk

A free study website for the GATE **Data Science and Artificial Intelligence (DA)** paper. It is written in easy English and needs no installation and no account.

## What you get

- **Daily plan and calendar** that shows what to study today and how much is left
- **64 lessons** covering the GATE 2027 DA syllabus and General Aptitude, with solved examples and 65 diagrams
- **214 YouTube videos** placed inside the matching lessons
- **Books**: links to NCERT chapters and other free books
- **245 practice questions** with explanations, and a notebook of your mistakes
- **Mock tests** with a timer, calculator and GATE marking: one full mock, a mixed mock, and the 2024, 2025 and 2026 papers
- **Formula sheet** for quick revision

## Open it

1. Download the project: **Code → Download ZIP** and unzip it, or

       git clone https://github.com/us837/GATE_DA_Prepare.git

2. Double-click `index.html`.

To play the videos **inside** the page, run this in the project folder and open http://localhost:8000 :

    python3 -m http.server 8000

You need internet for the videos, books and past papers. The lessons, practice questions and full mock work offline.

## Your progress

Progress is saved only in your browser. Nothing is uploaded. Each browser, and each way of opening the site, keeps its own progress. Use **Settings → Export** for a backup and **Import** to move it.

If your exam is not on 14 February 2027, change the date in **Settings** and the plan adjusts.

## Folders

| Folder | What it holds |
|---|---|
| `content/` | Lessons, questions and the mock test as plain text. Edit these. |
| `assets/` | Page code, styles and diagrams. `content.js` is generated, so do not edit it. |
| `tools/` | `build.py` rebuilds `content.js` and checks questions. `check_videos.py` checks that the videos still exist. |
| `vendor/katex/` | KaTeX, which draws the formulas (MIT licence) |
| `old-codex-version/` | An earlier version of the site. It is not used. |

After editing anything in `content/`, run:

    python3 tools/build.py

## Please note

- This is not an official GATE website. Exam facts were checked on the [GATE 2027 website](https://gate2027.iitm.ac.in) on 29 December 2026. Always follow your admit card.
- The lessons and practice questions were written with AI help and may contain mistakes. Only some of the answers were re-checked by a program.
- Marks per topic are an unofficial count from the 2024 to 2026 papers.
- Videos, books and past papers belong to their owners. This site only links to them.
