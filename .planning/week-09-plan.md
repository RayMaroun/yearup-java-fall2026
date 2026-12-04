# Week 9 plan (SQL and JDBC, Dec 7 to 11), written 2026-12-03

Ray (Dec 3): build the full hub for the week without asking him for the list; he reviews after. SQL pages MAY show the SQL
statement: this week the statement is the subject. So the "no code on the page" rule is relaxed for week 9 only, in this way:
the page shows ONE SQL statement (the one the learner is acting on), big, in mono, as part of the picture, and the result table
next to or under it. Everything else in CLAUDE.md stays: one idea, one example, the learner acts and the page answers, one
sentence in the caption, one `.take`, no decoration, no second example.

Sources: workbook text `.planning/workbook-text/wb7a.txt` (the REVISED workbook, v7.2Y-R: official modules 1 to 5, our Module 6).
Demos: `../../04.Weeks/Week 09/demos/demo-01-jdbc-northwind/` (JDBC), `../../04.Weeks/Week 09/demos-spring/sql-example-lesson-db.sql`
(Ray's two join databases), `../../04.Weeks/Week 09/demos-spring/script-school-db/school-db.sql` (Ray's School script).
The workbook's own examples use the sakila `film` table; the learners have sakila installed and Ray shows those queries live.

NEVER use an exercise on a visual, a game or a reference page. This week's exercises are ALL on the NORTHWIND database
(products, categories, suppliers, employees, orders, order details, shippers, customers: basic-queries, aggregates-and-grouping,
nested-queries, joins, insert-update-delete), plus `northwind-traders` (Java: list products and customers) and the PageTurner
workshop (the `bookstore` database: books, authors, genres, customers, orders, order_items, reviews). Do not use Northwind
tables or the bookstore tables in SQL examples. EXCEPTION: the JDBC demo itself queries Northwind `Products`
(`SELECT ProductID, ProductName, UnitPrice FROM Products WHERE UnitPrice < ?`); pages 16 to 18 use exactly that, as the demo does.

Every result shown must be TRUE. Check it on the real database, read only:
`MYSQL_PWD=yearup26 /opt/homebrew/opt/mysql@8.0/bin/mysql -uroot sakila -e "SELECT ..."` (also `northwind`). SELECT ONLY.
Never run INSERT, UPDATE, DELETE, CREATE, DROP or ALTER on this server: it is the instructor's own machine.
For the two join databases and the School database (not installed), use the rows quoted below.

## Example data (real)

sakila `film`, first twelve rows (film_id, title, rating, length, rental_rate, replacement_cost):
1 ACADEMY DINOSAUR PG 86 0.99 20.99 · 2 ACE GOLDFINGER G 48 4.99 12.99 · 3 ADAPTATION HOLES NC-17 50 2.99 18.99 ·
4 AFFAIR PREJUDICE G 117 2.99 26.99 · 5 AFRICAN EGG G 130 2.99 22.99 · 6 AGENT TRUMAN PG 169 2.99 17.99 ·
7 AIRPLANE SIERRA PG-13 62 4.99 28.99 · 8 AIRPORT POLLOCK R 54 4.99 15.99 · 9 ALABAMA DEVIL PG-13 114 2.99 21.99 ·
10 ALADDIN CALENDAR NC-17 63 4.99 24.99 · 11 ALAMO VIDEOTAPE G 126 0.99 16.99 · 12 ALASKA PHANTOM PG 136 0.99 22.99
A page that needs a small table uses 6 to 8 of these rows, unchanged, and says "the first rows of the film table".
Whole table: 1000 films; by rating G 178, PG 194, PG-13 223, R 195, NC-17 210.
sakila `address`: rows 1 to 4 have address2 NULL; rows 5 and 6 have address2 as empty text ('').
  1 47 MySakila Drive · 2 28 MySQL Boulevard · 3 23 Workhaven Lane · 4 1411 Lillydale Drive · 5 1913 Hanoi Way · 6 1121 Loja Avenue
  (`WHERE address2 = NULL` returns 0 rows; `IS NULL` returns 4; `= ''` returns 599.)
Ray's join database `join_customer_order`:
  customer(id, name, email): 101 Ezra Aiden theater_guy@gmail.com · 102 Ian Auston gamer05@yahoo.com · 103 Siddalee Grace susa@gmail.com · 104 Elisha Aslan gamer06@yahoo.com
  `order`(id, sold_date, customer_id): 1 2021-05-21 104 · 2 2021-05-21 102 · 3 2021-05-21 NULL · 4 2021-05-22 103 · 5 2021-05-23 NULL · 6 2021-05-25 103
  (orders 3 and 5 are cash orders with no customer; customer 101 has no order.)
Ray's School script: Students(StudentID, FirstName, LastName, ...): 1 John Doe, 2 Jane Smith · Courses(CourseID, CourseName, Credits):
  1 Introduction to Computer Science 3, 2 Calculus I 4 · StudentCourses(StudentCourseID, StudentID, CourseID): (1,1,1), (2,1,2), (3,2,1).
  ("Students" is his table name: keep it as content. In prose we still say learners for our class.)
JDBC demo: `Product(id, name, price)` with BigDecimal price, `ProductDao.getUnderPrice(maxPrice)`, Northwind `Products`;
  products under 10: Konbu 6.00, Teatime Chocolate Biscuits 9.20, Tunnbrod 9.00, Guarana Fantastica 4.50, Geitost 2.50 (11 in all; 77 products).

## Visuals (18)

| # | File | Idea | Picture and action | Example |
|---|---|---|---|---|
| 01 | 01-a-table.html | A table is rows and columns; a row is one thing, a column is one property, the primary key names each row | A small table drawn big. Click a column header, a row, a cell, the key column: that part lights and the sentence names it (column, row or record, value, primary key) | six film rows |
| 02 | 02-primary-and-foreign-keys.html | A primary key names one row; a foreign key holds the primary key of a row in another table; many rows can hold the same value: one-to-many (workbook page 11) | Categories and Products side by side. Click a product: a line runs from its CategoryID to the one category. Click a category: the products are checked one at a time and the ones pointing at it light | Northwind Categories and Products (five products, three categories) |
| 03 | 03-many-to-many.html | When both sides can have many, a third table of key pairs holds the links (workbook page 12, intersection table) | Orders, an empty Order Details, Products. Click an order then a product: a row appears in the middle with the two keys; the sentence counts products per order and orders per product until both are many | Northwind style: three orders, three products |
| 04 | 04-normalization.html | Normalization splits one wide table into tables linked by keys so each fact is written once (workbook page 13); the three forms in one line each (added on Ray's word, Dec 4) | Four chips: one sheet, first, second, third form. The same three orders redrawn each time, the cells that break the next rule marked. A button moves a customer to another city and counts the cells that had to change: 2, 3, 2, 1 | invented order sheet with Northwind names |
| 02 | 05-choosing-columns.html | SELECT says which columns, FROM says which table; * means all | The statement `SELECT ___ FROM film;` with column chips to toggle on the table header; only the chosen columns stay in the result. A `*` chip takes them all | film rows |
| 03 | 07-choosing-rows.html | WHERE keeps the rows that pass a test; AND needs both, OR needs one | The statement with a WHERE the learner builds from two or three chips (`rating = 'G'`, `length < 100`, AND / OR). Rows are checked ONE AT A TIME on a press: pass stays, fail fades | eight film rows |
| 08 | 08-between.html | BETWEEN low AND high keeps a range, both ends included; the same as two comparisons with AND (workbook pages 39 to 40; added Dec 4) | The statement with a from value and a to value picked from chips. Eight films, each length a dot on a 0 to 180 line with the range as a band; rows inside light, rows exactly on an end are marked "the end counts"; from larger than to finds nothing | eight film rows |
| 04 | 06-sorting-the-result.html | ORDER BY sorts the result; DESC reverses; a second column breaks ties | Choose the column and ASC / DESC; rows slide into the new order. A tie (two films with the same rental_rate) shows what a second column does | eight film rows |
| 05 | 09-like-and-wildcards.html | LIKE matches a pattern; % stands for any text | One input holding the pattern (`A%`, `%EGG`, `%AL%`), with three chips to fill it. Matching titles light, the matched part underlined | twelve film titles |
| 06 | 10-null-is-not-a-value.html | NULL means "no value"; `= NULL` never matches; use IS NULL | Six address rows: four with a NULL address2 drawn as an empty outlined box, two with empty text. Three buttons: `= NULL`, `IS NULL`, `= ''`. See which rows each one finds | address rows |
| 11 | 11-distinct.html | DISTINCT removes repeated rows from the result; with two columns the whole row is compared (workbook pages 45 to 46; added Dec 4) | DISTINCT as a switch, rental_rate and rating as column chips, Run: the eight rows are read one at a time, a value seen before is struck out, a new one drops into the result; the sentence counts rows in and rows out (5, 3, 7, or 8 without DISTINCT) | eight film rows |
| 07 | 12-many-rows-one-answer.html | An aggregate function reads many rows and gives back one value | Pick COUNT, SUM, AVG, MIN or MAX on the length column of eight rows: the rows fold into one result cell, with the arithmetic shown in the sentence | eight film rows |
| 08 | 13-group-by.html | GROUP BY makes one group per value and runs the function once per group | Press: the rows drop one at a time into buckets by rating; then each bucket shows its COUNT (or AVG of rental_rate, by a switch). Result table: one row per bucket | twelve film rows |
| 14 | 14-as-a-name.html | AS gives a computed column a name: it becomes the header and can be used in ORDER BY (workbook pages 63 to 64; added Dec 4 on Ray's word) | `SELECT rating, COUNT(*) FROM film GROUP BY rating`: the learner types a name (or picks films / how_many) and the result header changes from COUNT(*) to the name; a sort switch adds ORDER BY with the name, or with the repeated expression when there is no name | the five rating groups of sakila film (194, 178, 210, 223, 195) |
| 09 | 15-where-or-having.html | WHERE filters rows before grouping; HAVING filters groups after | The same buckets; two switches: a WHERE (`length > 60`) that removes rows before they drop, a HAVING (`COUNT(*) >= 3`) that removes whole buckets after. The learner sees which one acts where | twelve film rows |
| 10 | 16-a-nested-query.html | The inner query runs first and its answer is used by the outer query | `SELECT title, length FROM film WHERE film_id IN (SELECT film_id FROM film_category WHERE category_id = 6);` Press once: the inner query runs and returns a list of ids; press again: the list drops into the outer query, which keeps the films in the list | the Documentary example of workbook page 71: film_category rows for category 6 start with film ids 1, 3, 40; use six film rows of which three are in the list |
| 11 | 17-keys-between-tables.html | A foreign key holds the primary key of a row in another table; a middle table gives many-to-many | The three School tables. Click a StudentCourses row: lines run from its StudentID and CourseID to the rows they point at. Click a student: the courses light through the middle table | School script |
| 12 | 19-inner-join.html | A join puts a row of one table next to the row it points at; INNER keeps only rows that find a partner | The `order` and customer tables side by side. Press: each order looks for its customer by id, one at a time; matched pairs slide into the result; orders 3 and 5 (NULL) and customer 101 find nobody and stay out | Ray's customer and order |
| 13 | 20-left-join.html | LEFT JOIN keeps every row of the left table, with NULL where there is no partner | Same tables, a switch INNER / LEFT: with LEFT, orders 3 and 5 enter the result with NULL in the customer columns. The sentence counts the rows: 4 against 6 | Ray's customer and order |
| 14 | 22-the-where-on-a-change.html | UPDATE and DELETE change every row the WHERE lets through; without a WHERE that is every row | Six customer-like rows (invented names, see roster rule) and an UPDATE statement with a WHERE that can be switched off. Press Run: the changed rows flash and the count shows "1 row affected" or "6 rows affected". Reset restores | invented `guest` table (id, first_name, city) |
| 15 | 24-building-a-database.html | CREATE TABLE names the columns, their types, which may be empty, and the key | The School `Courses` statement as lines the learner switches on (NOT NULL, AUTO_INCREMENT, PRIMARY KEY); then two inserts are tried against the table and each is accepted or refused with the reason | School script, Courses |
| 16 | 25-the-jdbc-pipeline.html | Every database call takes the same five stops | Five stops in a row (DataSource, Connection, PreparedStatement, ResultSet, close) with a pool of three connections drawn in the first. One press per stop: a connection leaves the pool, the SQL goes out, rows come back, the connection returns to the pool | the demo query |
| 17 | 26-injection-or-placeholder.html | Text glued into SQL becomes SQL; a value sent through ? stays a value | Two lanes: glued and placeholder. One input for what the user types, with chips `10` and `0 OR 1=1`. Each lane shows the exact text the database receives and how many products come back (11 or 77 in the glued lane; 11 or refused in the other) | the demo query |
| 18 | 27-the-dao-and-jpa.html | A DAO holds one table's SQL; next week JPA writes the same steps for you | One request, "products under 10", sent two ways by a switch: through `productDao.getUnderPrice(...)` (the five steps light one by one inside the DAO box) and through `productRepository.findByUnitPriceLessThan(...)` (the same steps light inside a closed box, greyed, marked "done for you") | the demo |

Groups (the `.tag` eyebrow): pages 01 "Workbook 7a · Section 1-1"; 02 to 06 "Workbook 7a · Section 2-1"; 07 "Section 3-1"; 08, 09 "Section 3-2";
10 "Section 3-3"; 11 to 13 "Section 4-1"; 14 "Section 5-1"; 15 "Section 5-2"; 16 "Section 6-1"; 17 "Section 6-2"; 18 "Sections 6-3 and 6-4".

## What Ray's reviews of weeks 6 and 7 taught us (binding)
- A new idea starts from something the learner already does or knows (a spreadsheet, a list, the loop they write), not from the definition.
- Things move ONE at a time and each press does one thing. Rows are checked, dropped or matched singly.
- The picture must be correct in mechanism and values. No fact that is not in the workbook or the demo.
- One example, never the whole demo. No animation for its own sake.
- Keep the page calm: the statement, the table, the result, one sentence.

## Reference (4)
cheat-sheet.html (the week's statements on one page: SELECT with every clause in order, the aggregate functions, joins, INSERT / UPDATE / DELETE, CREATE TABLE, the JDBC pattern);
clause-order.html (the order clauses are WRITTEN and what each does: SELECT, FROM, JOIN ON, WHERE, GROUP BY, HAVING, ORDER BY; one worked statement that the reader can switch clause by clause);
glossary.html; common-errors.html (real MySQL and JDBC messages: Unknown column, Table doesn't exist, You have an error in your SQL syntax, safe update mode error 1175, Cannot delete or update a parent row (foreign key), Access denied, Communications link failure, Unknown database, Column not found, No suitable driver).

## Exercise companions (8)
reading-the-exercises.html (invented SQL exercises in the workbook's style, as in earlier weeks), basic-queries, aggregates-and-grouping, nested-queries, joins, insert-update-delete (all on Northwind, .sql files, uploaded to GitHub in the browser as the workbook says; folder `pluralsight/java-development/workbook-7/<name>`; Northwind is already installed), northwind-traders (Java, one project: menu, products, customers; from Module 6's exercise page), pageturner-workshop (text in `.planning/workbook-text/wb7-pageturner.md`; repository `pageturner-sql-workshop`; questions 1 to 25 required, 26 to 30 bonus; due Wed Dec 16 before class; hand in on the hub submission page `../../tools/submit.html`).
No solutions, no query text that answers a question.

## Games (6)
query-output-predictor (a statement and a small table: which rows come back), clause-order (put shuffled clauses of a statement in the order they are written), where-or-having (a condition: does it go in WHERE or HAVING), join-matcher (two small tables and a join type: how many rows in the result), like-pattern-match (a pattern and titles: which match), bug-hunter-9 (short SQL and JDBC snippets with one mistake: tap the line).
Rules from Ray for games and quizzes: 20 seconds minimum where a timer exists, a third of the questions easy, never all tricks.


Note Dec 4: the numbers in the first column of the table above are the original idea numbers; the file names carry the current order (ORDER BY moved before WHERE to follow the workbook; the ORDER BY page no longer shows a WHERE line).

Note Dec 4: reference page added, `reference/sql-files-on-github.html` (save from Workbench into the exercise folder, create the empty repository, upload in the browser, commit; three situations: first file, next file, changed file). Follows workbook page 48, the browser upload. Linked from the five SQL exercise companions and the workshop page. Ray shows it live the first time.

Note Dec 4: 17-keys-between-tables.html rebuilt on Ray's word with the workbook's own join tables (employee and pay_grade, page 78) instead of the School tables: click an employee to follow pay_grade_id to its pay grade, click a pay grade to see who points at it (ES20 has nobody). No SQL on the page. The School script is taught after Module 5 and is not used on the join pages.

Note Dec 4: new visual 18-kinds-of-join.html on Ray's word, as the introduction to joins (he used to search for a join diagram online): two overlapping circles, orders on the left and customers on the right (the workbook's customer and order tables), matched pairs in the overlap; chips INNER JOIN, LEFT JOIN, RIGHT JOIN shade what each keeps and fill a small result table (4, 6, 5 rows). INNER JOIN and LEFT JOIN pages follow as 19 and 20. Ray's flow for the section: what a foreign key is, the kinds of join, inner join tried live, then the cash-order case (orders with no customer) to reach left and right joins.

Note Dec 4: 19-inner-join.html got a select-list switch on Ray's word (his way of teaching it): SELECT * first, the result shows all six columns of both tables side by side with the two matching ids marked; then SELECT chosen columns keeps the same rows with four columns.

Note Dec 4: 24-building-a-database.html rebuilt on Ray's word with the workbook's own example (advertisements, page 98, PRIMARY KEY(AdId) on its own line) instead of the School Courses table; same mechanics (switch int, AUTO_INCREMENT, NOT NULL on Title, the PRIMARY KEY line; three inserts tried). No hub page uses the School tables any more.

Note Dec 4 (Module 5, on Ray's word): new visual 21-insert-into.html (the invented guest table of the next page; column list on or off, each column given or left out; accepted, NULL for an optional column, or refused with MySQL's error 1364 / 1136; three new guests). 22-the-where-on-a-change.html now models Workbench's safe update mode: three WHERE choices (on the key, on another column, none) and a safe update switch; with safe mode on, a WHERE that is not on the key or a missing WHERE is refused with Error 1175 and no row changes; with it off the statement is wrapped in SET SQL_SAFE_UPDATES=0 / =1 as in the workbook and runs. Visuals now number 26.

Note Dec 4 (later): visual 23 is now 24-building-a-database.html, on Ray's word: he skips the PDF's CREATE TABLE pages and teaches the topic with his School script after Module 5. The page builds the School database statement by statement (CREATE DATABASE, three CREATE TABLE, three INSERT), each button showing the script's own statement; StudentCourses is refused until the two tables it points at exist (Error 1824), its rows are refused until the students and courses are in (Error 1452); at the end a StudentCourses row can be clicked to follow its two keys. The advertisements version of the page is in the hub history (commit 438a34a).

Note Dec 4 (last): Ray wants both pages, written his way (primary key on the column, as in the School script). 23-create-table.html = 'CREATE TABLE: The Rules of a Table', the first version of the page restored from history: the School Courses statement with INT, AUTO_INCREMENT, PRIMARY KEY and NOT NULL as switches and three inserts tried. 24-building-a-database.html follows. Visuals now number 27.

Note Dec 4 (end of session): the visuals written on Dec 4 (02, 03, 04, 08, 11, 14, 17, 18, 21, 24) were generated by a script in the session scratchpad that no longer exists. Edit their HTML files directly. Pages were tested in headless Chrome with a small harness page that loads the visual in an iframe and clicks its controls; use `--force-prefers-reduced-motion` so Web Animations finish under `--virtual-time-budget`.

Note Dec 5 (JDBC review, on Ray's word): 26-injection-or-placeholder.html follows the demo's new input line, `scanner.nextBigDecimal()`. Right lane: the ? gets the first word typed when it is a number (`0 OR 1=1` gives ? = 0, 0 of 77 products, with a grey note that the rest is left unread and never part of the SQL); a first word that is not a number is still refused, now with java.util.InputMismatchException. Tested in headless Chrome with eight inputs and Reset: no script error, nothing wider than the window.
