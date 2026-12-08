# PROGRESS

## Week 1 visuals (25). Updated 2026-10-12, 9 pm Beirut.
- ALL 30 visuals built and verified (2026-10-12). Hero layout (picture first, caption, toolbar, Focus) applied to all 25 and re-verified in Chrome the same night. Rules in CLAUDE.md, agent brief in .planning/RESTYLE-BRIEF.md.
- tools/pick-a-learner.html: wheel with the class roster (tools/roster.js, first names). Teacher only: not linked from any page, Ray opens it from a bookmark (2026-10-13).
- Lead verification routine per page: open via http://127.0.0.1:8765/YearUp/YearUp-Fall-2026/06.Website/yearup-java-fall2026/week-01/visuals/NN-slug.html
  (server: `python3 -m http.server 8765 --bind 127.0.0.1` from /Users/ray/Desktop/Training/Pluralsight), click through steps/chips with
  the Chrome tools, read console errors, run the static sweep (scratchpad sweep.sh: node --check, div balance, one style, title, take, rail, fonts, no em dash, no entity in script, back link, char count), then commit.
- Fixes applied by the lead so far: 02 code lines wrap; 07 wording "Here y is declared only".

## Done 2026-10-13 (early hours, while Ray was away)
- [x] Reference (4): cheat-sheet, glossary, common-errors, intellij-shortcuts. Verified in Chrome. Note: IntelliJ dialog wording on common-errors written from memory; confirm on a real machine.
- [x] 2026-10-13: 1a+1b merged workbook; visuals 01-04 renumbered to its section order, relabelled, first-maven-project. See DECISIONS.
- [x] week-01/index.html (tabs, grouped, hash lands on the item), index.html landing (12 weeks, no Tools card), search.js restyled, build-search-index.js reads manifests, search-index.json built (29 items).

## Still to do for week 1
- [x] Exercise companions (10), spoiler-free: 10 done, 2026-10-13, checklist shape; the rest follow Ray's section reviews
- [x] Games (13, redone 2026-10-13 per Ray: 7 new mechanics + 6 kept, 7 quizzes dropped; see week-01-plan.md), all verified in the browser
- [x] manifest exercises/games arrays (2026-10-13)
- [x] GitHub Pages live 2026-10-13: https://raymaroun.github.io/yearup-java-fall2026/

## Week 2 (built 2026-10-15 night on Ray's instruction, ahead of his review; LOCAL ONLY until Mon 19 Oct)
- [x] Idea list drafted: .planning/week-02-plan.md (Ray confirms Thu 16 Oct). Agent brief: .planning/AGENT-BRIEF-W2.md. Workbook text: .planning/workbook-text/wb2a.txt, wb2b.txt, wb2w.txt.
- [x] 19 visuals built (Opus, one per page), static sweep clean (scratchpad sweep.sh), all 19 clicked through in Chrome by the lead: steps, chips, Experiment (15), rail. Examples from the rebuilt fall demos in 04.Weeks/Week 02/demos/ (demo-01 to demo-07).
- [x] 13 companions (checklist shape), ticks persist, links resolve once reference exists.
- [x] 8 games built, all 8 opened and started in Chrome (one answer each).
- [x] week-02/index.html (from the week 1 template), landing card set live (local), manifest filled (19/4/13/8).
- [x] Reference 4 pages built and opened in Chrome (glossary: 84 entries, every chip resolves).
- [x] search-index.json rebuilt (101 items, 2 weeks). Committed locally 7b0a73d. NOT PUSHED: push on Mon 19 Oct after Ray's review (git push origin main).
- Notes for Ray's review: page 03 teaches compareTo (not in the fall workbook, Ray decides); page 19 is the 2b debugger (2b skipped in spring); page 05 uses the workbook's own date example, not the theater one; page 15's exception name is from the demo, the workbook never names it.

- 2026-10-17: week 2 visuals 01 to 18 rebuilt on the rebuilt demos (Ray: demo examples over workbook examples), reordered to the fall TOC, cheat sheet / glossary / common-errors re-valued, search index rebuilt (101 items). All 18 verified in Chrome. Uncommitted; commit with the demo rebuild after Ray's review. Still Ray's call: 19 debugger (2b skipped).
- 2026-10-17 later: page 10 object-references removed on Ray's word, 11 to 19 renumbered to 10 to 18, links and index fixed, search index 100 items. Trims to one example per page done and verified. Modules 1 and 2 reviewed by Ray; learner copies demo-01 to demo-05.

## 2026-10-22 Assessment 1 Practice (pushed, ef8328b)
- assessment-reviews/assessment-1-practice.html rebuilt simple on Ray's word: start, 25-question paper (Question n of 25, options, Back/Next), answers at the end (score, all 25 with the pick, the answer, one why line), New paper. Categories, quotas, clock, topic map, verdict words, retry round and hints all removed. Bank: 75 questions, same eight topics as the real paper, at least two per topic per draw, no repeats until the bank is used up; six questions harder than the real paper dropped (scratchpad assess/a1-bank-simple.json). Landing index.html Assessment practice block (1 live, 2 and 3 greyed). Built by hand, verified in Chrome.

## 2026-10-21 — Week 2 visuals rebuilt as "one picture you touch"
All 17 week 2 visuals rebuilt to the new rule (CLAUDE.md "ONE PICTURE YOU TOUCH"): no code listing, no readouts/console/steps/dots/Focus; the learner acts on the picture, one sentence answers. Calibration page 07 by hand (approved by Ray), 16 pages by Opus agents, every page verified in Chrome by the lead (every press, failure cases, console clean). Old pages in `~/.Trash/hub-week02-old-visuals-2026-10-21/`. Not committed, awaiting Ray's review of the set. Week 1 visuals: same treatment after Assessment 1 (Mon Oct 26). Manifest `size` field is now unused (kept, harmless).

## 2026-10-24 Week 3 built ahead of Ray's review (LOCAL ONLY, push Mon 26 Oct)
- Plan .planning/week-03-plan.md; briefs AGENT-BRIEF-W3, COMPANION-BRIEF-W3, GAME-BRIEF-W3, REFERENCE-BRIEF-W3, CONTENT-BRIEF-W3. Workbook text wb3a/wb3b/wb3w/wb3-outline.
- 15 visuals (14 by Opus, one per page, one-picture rule; 04 From Lines to Objects by hand on 2026-10-24 after Main2 was added to demo-02, 05 to 15 renumbered and every link fixed), 4 reference, 11 companions + reading-the-exercises.html (by hand, first of its kind), 8 games. Every page opened in Chrome by the lead, main actions pressed, console clean, static sweep clean, every href resolves (fetch HEAD from the browser). Fixes by the lead: rail `current` slugs without .html on 4 pages; visual 03 default missing file renamed notes.txt (story.txt was the Bedtime Stories domain).
- week-03/index.html, manifest (14/4/12/8), landing card live locally, search-index.json 137 items.

## Week 4 (Capstone 1) built 2026-10-29, local only, push Fri Oct 30 on Ray's go
Capstone week shape: custom index (how the week runs + guide cards + hint visuals), 3 reference pages (build-guide 13 steps with localStorage ticks, requirements-checklist 30 boxes, demo-day = Ray's presentation guide with a 10 minute budget), 7 visuals (menu flow map, one line one object, deposit or payment, date range reports, load then append, custom search pipeline, the commit message added 2026-10-30). No exercises, no games. Landing row 4 flipped live. Search index 148 items. All pages verified in Chrome on the local server (no console errors, presses answer). Plan: .planning/week-04-plan.md, brief: .planning/AGENT-BRIEF-W4.md.

## 2026-12-03 Week 9 (SQL and JDBC) built ahead of Ray's review (LOCAL ONLY, not pushed, manifest live:false)
- Ray: build the full hub on my own judgment, no list to confirm; SQL statements may be shown on the pages this week. Plan `.planning/week-09-plan.md`, brief `.planning/AGENT-BRIEF-W9.md` (on top of the W7 briefs), workbook text `workbook-text/wb7a.txt` (the revised v7.2Y-R workbook) and `wb7-pageturner.md`.
- 18 visuals (Opus, one per page): 01 a table, 02 choosing columns, 03 WHERE, 04 ORDER BY, 05 LIKE, 06 NULL, 07 aggregates, 08 GROUP BY, 09 WHERE or HAVING, 10 a nested query (the Documentary example of workbook page 71), 11 keys (School script), 12 INNER JOIN and 13 LEFT JOIN (Ray's customer and order tables), 14 the WHERE on a change, 15 CREATE TABLE (School Courses), 16 the JDBC pipeline, 17 injection or placeholder, 18 the DAO and JPA (the demo's Products query).
- 4 reference (cheat sheet, clause order, glossary 59 terms, common errors 15), 8 companions (reading-the-exercises, five Northwind SQL exercises, northwind-traders, pageturner-workshop), 6 games.
- Examples: sakila film and address for SQL pages; no Northwind or bookstore content outside companions. Every count was checked read-only on MySQL 8.0.46 by the page's builder.
- Verified by the lead in headless Chrome with a harness (every control pressed, no script error, no page wider than the window, every link resolves) and a static sweep (36 files match the manifest, div balance, one style, rail week/kind/current, title, one take per visual, no em dash, no double-escaped entity): 0 problems. Looked at on screen: index, 10, 12, 16, 17, join-matcher. NOT yet played through by a person.
- Lead fixes: northwind-traders companion (console box could overflow; "Argentina at the top" corrected because the class Northwind has two customers with an empty country that sort first).
- Notes for Ray's review: page 11 sits under Section 4-1 although the workbook explains keys in Section 1-1; page 13 includes RIGHT JOIN as a third position; pages 16 to 18 show four product names without their accents because that is how the class Northwind stores them; page 15 uses MySQL's well-known messages (not produced, they need a write); the LIKE page uses single quotes where the workbook writes double quotes.
- search-index.json rebuilt. Landing row for week 9 still hidden.

## 2026-12-08 (Tue): week 9, one reference page added on Ray's request (reviewed by Ray and PUSHED the same day, commit 63dea6b)
- `week-09/reference/sql-types-and-java-types.html`: 21 MySQL types in five kinds (whole numbers, numbers with decimals, text, dates and times, other), each next to its Java type. Pick a type: the column in CREATE TABLE, a value, the field in the Java class, the JDBC line, one sentence, and where the type sits in the class databases. Base: Ray's own SQL data types cheat sheet (his cheat-sheets-java repository), with the Java side added.
- Checked: every pair was created, filled and read back through JDBC on MySQL 8.0.46 with the class driver (a session-only table); every "in the class databases" line read from information_schema; pressed every row and chip in headless Chrome at 390 and 1200 px (no script error, no overflow); `node --check` on the inline script.
- Three lines of his cheat sheet differ from MySQL 8.0 and are written the 8.0 way on the page (told to Ray): TIMESTAMP is not updated by itself unless the column is declared so; FLOAT(M,D) and DOUBLE(M,D) are deprecated, plain FLOAT and DOUBLE; YEAR is four digits only. BOOLEAN added (it was missing); BLOB sits with the bytes, not with the text.
- Manifest: placed third in Reference (after The Order of the Clauses). Linked from the CREATE TABLE card of the cheat sheet. Search index rebuilt (328 items).
- Ray, Dec 8: looks good, the title stays "SQL Types and Java Types" although the types are MySQL's; pushed on his go. Commit messages carry no AI lines from now on, in any repository.
