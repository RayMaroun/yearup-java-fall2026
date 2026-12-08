/* Week 9 manifest: every page of the week, per kind, in order. The rail and the week index read this.
 * Visuals follow the idea list in .planning/week-09-plan.md (2026-12-03): file number = position in this list. */
window.HUB_MANIFEST = {
  week: 9,
  title: "Introduction to SQL",
  live: true,
  visuals: [
    { file: "01-a-table.html", title: "A Table", group: "Workbook 7a · Section 1-1" },
    { file: "02-primary-and-foreign-keys.html", title: "Primary Key and Foreign Key", group: "Workbook 7a · Section 1-1" },
    { file: "03-many-to-many.html", title: "Many-to-Many", group: "Workbook 7a · Section 1-1" },
    { file: "04-normalization.html", title: "Normalization", group: "Workbook 7a · Section 1-1" },
    { file: "05-choosing-columns.html", title: "Choosing Columns: SELECT and FROM", group: "Workbook 7a · Section 2-1" },
    { file: "06-sorting-the-result.html", title: "Sorting the Result: ORDER BY", group: "Workbook 7a · Section 2-1" },
    { file: "07-choosing-rows.html", title: "Choosing Rows: WHERE", group: "Workbook 7a · Section 2-1" },
    { file: "08-between.html", title: "BETWEEN: A Range", group: "Workbook 7a · Section 2-1" },
    { file: "09-like-and-wildcards.html", title: "LIKE and Wildcards", group: "Workbook 7a · Section 2-1" },
    { file: "10-null-is-not-a-value.html", title: "NULL Is Not a Value", group: "Workbook 7a · Section 2-1" },
    { file: "11-distinct.html", title: "DISTINCT: No Repeats", group: "Workbook 7a · Section 2-1" },
    { file: "12-many-rows-one-answer.html", title: "Many Rows, One Answer", group: "Workbook 7a · Section 3-1" },
    { file: "13-group-by.html", title: "GROUP BY", group: "Workbook 7a · Section 3-2" },
    { file: "14-as-a-name.html", title: "AS: Naming a Column", group: "Workbook 7a · Section 3-2" },
    { file: "15-where-or-having.html", title: "WHERE or HAVING", group: "Workbook 7a · Section 3-2" },
    { file: "16-a-nested-query.html", title: "A Nested Query", group: "Workbook 7a · Section 3-3" },
    { file: "17-keys-between-tables.html", title: "Keys Between Tables", group: "Workbook 7a · Section 4-1" },
    { file: "18-kinds-of-join.html", title: "The Kinds of Join", group: "Workbook 7a · Section 4-1" },
    { file: "19-inner-join.html", title: "INNER JOIN", group: "Workbook 7a · Section 4-1" },
    { file: "20-left-join.html", title: "LEFT JOIN", group: "Workbook 7a · Section 4-1" },
    { file: "21-insert-into.html", title: "INSERT INTO: A New Row", group: "Workbook 7a · Section 5-1" },
    { file: "22-the-where-on-a-change.html", title: "The WHERE on a Change", group: "Workbook 7a · Section 5-1" },
    { file: "23-create-table.html", title: "CREATE TABLE: The Rules of a Table", group: "Workbook 7a · Section 5-2" },
    { file: "24-building-a-database.html", title: "Building a Database", group: "Workbook 7a · Section 5-2" },
    { file: "25-the-jdbc-pipeline.html", title: "The JDBC Pipeline", group: "Workbook 7a · Section 6-1" },
    { file: "26-injection-or-placeholder.html", title: "Injection or Placeholder", group: "Workbook 7a · Section 6-2" },
    { file: "27-the-dao-and-jpa.html", title: "The DAO, and What JPA Will Do", group: "Workbook 7a · Sections 6-3 and 6-4" }
  ],
  reference: [
    { file: "cheat-sheet.html", title: "Week 9 Cheat Sheet", group: "Reference", desc: "The statements of the week on one page: SELECT with every clause, the aggregate functions, joins, INSERT, UPDATE, DELETE, CREATE TABLE, and the JDBC pattern." },
    { file: "clause-order.html", title: "The Order of the Clauses", group: "Reference", desc: "SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY: the order they are written in and what each one does, on one statement you can switch on clause by clause." },
    { file: "sql-types-and-java-types.html", title: "SQL Types and Java Types", group: "Reference", desc: "Every MySQL column type next to the Java type that holds the same value: INT and int, VARCHAR and String, DECIMAL and BigDecimal, DATE and LocalDate. Pick a type and see the column, the field and the JDBC line." },
    { file: "glossary.html", title: "Glossary", group: "Reference", desc: "The words of the week, each in one sentence, with the page that shows it." },
    { file: "common-errors.html", title: "Common Errors", group: "Reference", desc: "Unknown column, a table that does not exist, a syntax error, safe update mode, a row another table still points at, access denied, column not found: what it says, what to do." },
    { file: "sql-files-on-github.html", title: "SQL Files on GitHub", group: "Reference", desc: "Save a .sql file from Workbench into the exercise folder, create the repository, upload the file in the browser and commit it. First file, next files, and changing a file." }
  ],
  exercises: [
    { file: "reading-the-exercises.html", title: "Reading This Week's Exercises", group: "Before you start", desc: "Tap any sentence of a workbook-style SQL exercise and see what it asks you to write. Invented exercises, this week's words." },
    { file: "basic-queries.html", title: "Basic Queries", group: "Workbook 7a · Section 2-1", desc: "Sixteen questions about Northwind answered with SELECT, WHERE, ORDER BY, LIKE, BETWEEN and DISTINCT, saved as .sql files." },
    { file: "aggregates-and-grouping.html", title: "Aggregates and Grouping", group: "Workbook 7a · Section 3-2", desc: "Nine questions about Northwind answered with COUNT, SUM, AVG, MIN, MAX, GROUP BY and HAVING." },
    { file: "nested-queries.html", title: "Nested Queries", group: "Workbook 7a · Section 3-3", desc: "Five questions about Northwind where one query needs the answer of another." },
    { file: "joins.html", title: "Joins", group: "Workbook 7a · Section 4-1", desc: "Six questions about Northwind whose answer sits in two or three tables at once." },
    { file: "insert-update-delete.html", title: "Insert, Update and Delete", group: "Workbook 7a · Section 5-1", desc: "Add a supplier and a product to Northwind, change the price, then remove both again." },
    { file: "northwind-traders.html", title: "NorthwindTraders", group: "Workbook 7a · Section 6-4", desc: "A small Java program that finds one supplier of Northwind by its id, with a model class and a DAO." },
    { file: "pageturner-workshop.html", title: "Workshop: PageTurner Bookstore", group: "Workshop", desc: "Thirty questions for an online bookstore's database, in five tiers, from one table to joins and nested queries." }
  ],
  games: [
    { file: "query-output-predictor.html", title: "Query Output Predictor", group: "Workbook 7a · Section 2-1", desc: "A statement and a small table: pick the rows that come back." },
    { file: "like-pattern-match.html", title: "LIKE Pattern Match", group: "Workbook 7a · Section 2-1", desc: "A pattern with % and a list of titles: tap the ones that match." },
    { file: "clause-order.html", title: "Clause Order", group: "Workbook 7a · Section 3-2", desc: "The clauses of a statement, shuffled: put them back in the order they are written." },
    { file: "where-or-having.html", title: "WHERE or HAVING", group: "Workbook 7a · Section 3-2", desc: "A condition and a question: does the condition belong in WHERE or in HAVING." },
    { file: "join-matcher.html", title: "Join Matcher", group: "Workbook 7a · Section 4-1", desc: "Two small tables and a join: how many rows are in the result." },
    { file: "bug-hunter-9.html", title: "Bug Hunter 9", group: "Workbook 7a", desc: "Short SQL and JDBC snippets, one mistake each: tap the line that breaks it." }
  ]
};
