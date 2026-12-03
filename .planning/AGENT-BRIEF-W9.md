# Agent brief, week 9 (SQL and JDBC): read this FIRST, then the brief it points to

You build the page or pages named in your task, in `week-09/`. Work only inside this repository folder:
`/Users/ray/Desktop/Training/Pluralsight/YearUp/YearUp-Fall-2026/06.Website/yearup-java-fall2026`.

Read, in this order:
1. `CLAUDE.md` (every rule is binding).
2. `.planning/week-09-plan.md`: the idea, picture, action and example for every page, the real example data, the list of what is an
   exercise this week (never use it outside companions), and "What Ray's reviews of weeks 6 and 7 taught us".
3. The brief for your kind of page, written for week 7 and still valid for shape and deliverables, with the corrections below:
   visuals `.planning/AGENT-BRIEF-W7.md`; companions `.planning/COMPANION-BRIEF-W7.md`; reference `.planning/REFERENCE-BRIEF-W7.md`;
   games `.planning/GAME-BRIEF-W7.md`.
4. The finished week 7 pages of the same kind as calibration for CSS, header, caption, take and rail block:
   visuals `week-07/visuals/19-stream-methods-one-at-a-time.html` and `17-from-the-loop-to-the-stream.html` (items move one at a time);
   companions `week-07/exercises/data-processing.html` and `reading-the-exercises.html`; reference `week-07/reference/*.html`;
   games `week-07/games/stream-predictor.html`, `which-calls-compile.html`, `bug-hunter-7.html`.
5. `week-09/manifest.js` for your file name, title, group and description.
6. The workbook text `.planning/workbook-text/wb7a.txt` (grep your section) and, for the workshop companion, `wb7-pageturner.md`.

## Week 9 corrections (they override the older briefs)
- Wherever an older brief says week 7, use week 9: `Rail.render(...,{week:9,kind:"<kind>",current:"<file without .html>"})`, `<title>Title | Week 9 Visual Hub</title>`, `.back` to `../index.html#<slug>`.
- SQL MAY be shown on a visual this week. Show ONE statement, the one the learner is acting on, large and in mono, as part of the picture, with the table it reads and the result. Keywords in upper case, as the workbook writes them. No Java listing on SQL pages. On the three JDBC pages (16 to 18) at most the one line named in the plan.
- A table on the page is drawn as a real table (header row, rows, cells) in the design system, not as cards.
- Rows are handled ONE AT A TIME where the idea is a filter, a grouping or a match: one press checks or moves one row, or a single "Run" press plays them one after another slowly enough to follow (about 450 ms each), and the learner can press again. State which you chose in your report.
- Every row, count and result on the page must be true. Verify on the real database, READ ONLY:
  `MYSQL_PWD=yearup26 /opt/homebrew/opt/mysql@8.0/bin/mysql -uroot sakila -e "SELECT ..."` (or `northwind` for the JDBC pages).
  SELECT statements ONLY. Never INSERT, UPDATE, DELETE, CREATE, DROP, ALTER or SET on this server: it is the instructor's machine.
  Error messages quoted on a page must be the real MySQL 8.0 or JDBC text. For messages that would need a write to produce, use the well-known exact text and say so in your report.
- No learner first names in examples: check `../../docs/PEOPLE.md` (roster). The film titles, the names in Ray's join database and John Doe / Jane Smith of the School script are example content and stay as they are, unless one is a roster first name, in which case say so in your report and pick another row.
- "learners", never "students", in our own prose. The School script's table is named Students: that is content and stays.
- Money in any Java shown is BigDecimal. US spelling. No emoji. No em dashes. No HTML entities inside `<script>`. Never a double-escaped entity.
- Scratch work goes under `/private/tmp/claude-501/-Users-ray-Desktop-Training-Pluralsight-YearUp-YearUp-Fall-2026/b9490693-595c-495c-bafd-bbdafabb7571/scratchpad/hub9/<your file name>/`, never inside the repository.
- Do NOT edit `manifest.js`, `index.html`, other pages, or anything outside `week-09/<kind>/<your file>`. Do NOT commit, do NOT push, do NOT open a browser.

## Deliver
Write the file(s). Run `node --check` on your own inline script (extract only it). Self-check: div balance, one `<style>`, title, exactly one `.take` (visuals), rail present, no em dash, no entity in script, no exercise content outside companions, text budget, every number verified.
Final report, under 12 lines per page: file, size, what the learner does and what answers, the example used, what you verified on the database and how, anything you are unsure of.
