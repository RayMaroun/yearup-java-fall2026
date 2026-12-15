/* Week 10 manifest: every page of the week, per kind, in order. The rail and the week index read this.
 * Visuals follow the workbook topics of Modules 1 to 5 in order: file number = position in this list.
 * Weeks 10 and 11 are one workbook: week-10/index.html shows both, and the rail joins them through assets/rest-run.js. */
window.HUB_MANIFEST = {
  week: 10,
  title: "REST APIs with Spring Boot",
  live: true,              // live 2026-12-14, module by module: see "published" in assets/rest-run.js
  visuals: [
    { file: "01-what-an-api-is.html", title: "An API: Client, Server and Database", group: "Module 1 · The web", section: "1-1 How the web works", desc: "Ask from the front end and follow the request to the games and back. Try to make the server speak first, then change where the games live." },
    { file: "04-follow-a-request.html", title: "Follow a Request", group: "Module 1 · The web", section: "1-1 How the web works", desc: "Type an address and follow it hop by hop: the name, DNS, the IP address, the port, the program. Then put the hops of three requests in order." },
    { file: "05-ports-on-your-laptop.html", title: "Ports on Your Laptop", group: "Module 1 · The web", section: "1-1 How the web works", desc: "Start programs on one laptop, then send a request to a port and see who answers." },
    { file: "06-parts-of-a-url.html", title: "The Parts of a URL", group: "Module 1 · The web", section: "1-1 How the web works", desc: "Press a part of the address to change it, and see what that part decides." },
    { file: "09-build-a-request.html", title: "Build a Request", group: "Module 1 · The web", section: "1-2 HTTP", desc: "Choose a method, an address and a body; a small game library answers with a status and a body. Eight missions, then which requests are safe to send twice." },
    { file: "12-status-families.html", title: "Read the First Digit", group: "Module 1 · The web", section: "1-2 HTTP", desc: "Type any status code. Its first digit tells you who has to fix it." },
    { file: "13-send-it-again.html", title: "Send It Again", group: "Module 1 · The web", section: "1-2 HTTP", desc: "Pick a request and send it again and again. Watch what the server holds." },
    { file: "14-the-raw-exchange.html", title: "One Exchange, as It Really Travels", group: "Module 1 · The web", section: "1-2 HTTP", desc: "Pick a request, send it, and read the plain text that goes out and comes back, line by line." },
    { file: "16-what-json-looks-like.html", title: "What JSON Looks Like", group: "Module 1 · The web", section: "1-3 JSON", desc: "Tap the fields of game 4 and watch its JSON write itself. Then sort three answers by their first character." },
    { file: "19-json-next-to-java.html", title: "JSON Next to Java", group: "Module 1 · The web", section: "1-3 JSON", desc: "Press a value in the JSON and see where it lands in Java. Then give the game a studio: an object inside the object." },
    { file: "20-four-usual-mistakes.html", title: "The Usual Mistakes", group: "Module 1 · The web", section: "1-3 JSON", desc: "Break the game with a switch, send it, and see who stops it." },
    { file: "24-five-endpoints.html", title: "The Five Endpoints", group: "Module 1 · The web", section: "1-4 REST", desc: "Two addresses, four methods, eight cells. Press each one and find the five that work." },
    { file: "28-who-does-the-work.html", title: "Who Does the Work?", group: "Module 2 · Spring Boot and a first API", section: "2-1 Spring and Spring Boot", desc: "One request, six jobs. For each job, say who does it: you, or the framework." },
    { file: "34-the-base-package.html", title: "The Base Package", group: "Module 2 · Spring Boot and a first API", section: "2-1 Spring and Spring Boot", desc: "Move a class to another package, press Run, and see where Spring looks." },
    { file: "38-how-a-request-reaches-your-method.html", title: "How a Request Reaches Your Method", group: "Module 2 · Spring Boot and a first API", section: "2-2 Your first controller", desc: "Send GET /games and follow it: Tomcat, the dispatcher, your method, the JSON answer. Then a wrong address, and a controller outside the base package." },
    { file: "39-from-object-to-json.html", title: "From Object to JSON", group: "Module 2 · Spring Boot and a first API", section: "2-2 Your first controller", desc: "Switch a game's getters on and off, then press a line of the JSON to see which getter and Java type it came from." },
    { file: "46-new-or-handed-over.html", title: "New, or Handed Over?", group: "Module 2 · Spring Boot and a first API", section: "2-4 The container, the service, dependency injection", desc: "Two classes need the games. Start the program both ways, change one price, and see who notices." },
    { file: "51-spring-starts-up.html", title: "Spring Starts Up", group: "Module 2 · Spring Boot and a first API", section: "2-4 The container, the service, dependency injection", desc: "Press Run and step through the startup: scan, create, connect, then see one bean shared by every class that asks." },
    { file: "53-three-names-three-jobs.html", title: "Three Names, Three Jobs", group: "Module 3 · Data with JPA", section: "3-1 From objects to tables", desc: "Send one findAll() down the stack and watch each layer do its job." },
    { file: "57-ddl-auto.html", title: "ddl-auto: Who Makes the Tables", group: "Module 3 · Data with JPA", section: "3-1 From objects to tables", desc: "Pick one of the five values, restart the app, and watch what happens to the table and its rows." },
    { file: "64-class-next-to-table.html", title: "Class Next to Table", group: "Module 3 · Data with JPA", section: "3-2 The entity", desc: "Click a column or a row of the games table, change the Game class, restart, and see what Hibernate does to the table." },
    { file: "67-ask-in-java-sql-comes-out.html", title: "Ask in Java, SQL Comes Out", group: "Module 3 · Data with JPA", section: "3-3 Repositories", desc: "Start the app on an empty GameRepository interface, then press a free method and read the SQL Hibernate runs." },
    { file: "71-a-box-that-may-be-empty.html", title: "A Box That May Be Empty", group: "Module 3 · Data with JPA", section: "3-4 One by id, and an honest 404", desc: "Ask the repository for one game, then open the box it sends back." },
    { file: "72-which-status.html", title: "Which Status?", group: "Module 3 · Data with JPA", section: "3-4 One by id, and an honest 404", desc: "Three requests for one game: pick the honest status for each, then switch the line that puts the message in the body." },
    { file: "74-one-request-three-layers.html", title: "One Request, Three Layers", group: "Module 3 · Data with JPA", section: "3-4 One by id, and an honest 404", desc: "Send one request and follow it, one hop per press, there and back." },
    { file: "76-json-becomes-a-game.html", title: "JSON Becomes a Game", group: "Module 4 · Changing data", section: "4-1 Create", desc: "Choose GET or POST on /games, then watch Spring turn the JSON body into a Game, one setter per key." },
    { file: "78-save-insert-or-update.html", title: "Save: Insert or Update?", group: "Module 4 · Changing data", section: "4-1 Create", desc: "Give a Game an id and press save to see INSERT or UPDATE, then slip an id into a POST and switch setGameId(0) off." },
    { file: "81-load-copy-save.html", title: "Load, Copy, Save", group: "Module 4 · Changing data", section: "4-2 Update and delete", desc: "Run PUT /games/4 one step per press, then leave a copy line out or send only the price and see what gets saved." },
    { file: "86-another-origin.html", title: "Another Origin", group: "Module 4 · Changing data", section: "4-2 Update and delete", desc: "Three callers ask one API for the games. Press GET on each, then flip the switch." },
    { file: "88-build-a-finder.html", title: "Build a Finder", group: "Module 5 · Finding and checking data", section: "5-1 Finder methods and search", desc: "Build a finder name from its words, or read a finished one piece by piece, and see the query and the games it returns." },
    { file: "91-the-same-address-a-shorter-list.html", title: "The Same Address, a Shorter List", group: "Module 5 · Finding and checking data", section: "5-1 Finder methods and search", desc: "Switch optional filters on GET /games on and off, then send the games through them one at a time." },
    { file: "97-the-gates-a-body-passes.html", title: "The Gates a Body Passes", group: "Module 5 · Finding and checking data", section: "5-2 Validation", desc: "A rule is a gate on a field. Press a value for the title, the price or the year, and see which gate stops it. Then try every rule of the workbook, one at a time." },
    { file: "98-valid-on-and-off.html", title: "@Valid On and Off", group: "Module 5 · Finding and checking data", section: "5-2 Validation", desc: "Switch the rules and @Valid on and off, send a bad body, see how far it gets, and read which fields the 400 names." },
  ],
  reference: [
    { file: "cheat-sheet.html", title: "Week 10 Cheat Sheet", group: "Reference · Modules 1 to 5", desc: "The patterns of the week on one page: requests and status codes, JSON, REST addresses, the controller, the service, the entity, the repository, POST, PUT and DELETE, finders and validation." },
    { file: "glossary.html", title: "Glossary", group: "Reference · Modules 1 to 5", desc: "The words of the week, module by module, each in one sentence, with the page that shows it." },
    { file: "common-errors.html", title: "Common Errors", group: "Reference · Modules 1 to 5", desc: "Port already in use, a whitelabel 404, a 405, a bean not found, a database that does not exist, a finder with a typo, a 400 from validation: what it says, what to do." }
  ],
  exercises: [
    { file: "follow-a-request.html", title: "Exercise 1: Follow a Request", group: "Module 1 · The web", desc: "A real tool first, then eight requests of your own. Every answer goes in one text file." },
    { file: "design-the-sneaker-drops-api.html", title: "Exercise 2: Design the Sneaker Drops API", group: "Module 1 · The web", desc: "You design the API you build in the next modules: three JSON files and one design file." },
    { file: "sneaker-drops-design.html", title: "Design Table: Sneaker Drops API", group: "Module 1 · The web", desc: "Fill in method, address and status for every row of an API. The page checks each row against the naming rules." },
    { file: "new-project-old-code.html", title: "New Project, Old Code", group: "Module 2 · Spring Boot and a first API", desc: "Every exercise is a new project. How to create it and bring your classes over, from your last project or from the solution." },
    { file: "sneaker-drops-1.html", title: "Your First Endpoints", group: "Module 2 · Spring Boot and a first API", desc: "Your Sneaker Drops design starts to answer: two addresses, two lists, as JSON." },
    { file: "sneaker-drops-2.html", title: "A Service, Handed Over", group: "Module 2 · Spring Boot and a first API", desc: "Same answers from the outside. Inside, the lists move into services Spring hands over." },
    { file: "your-table-from-your-class.html", title: "Your Table, from Your Class", group: "Module 3 · Data with JPA", desc: "Connect Sneaker Drops to MySQL and let Hibernate build the sneakers table from your class." },
    { file: "real-rows-through-three-layers.html", title: "Real Rows Through Three Layers", group: "Module 3 · Data with JPA", desc: "Your API stops answering from a list in memory and answers from MySQL." },
    { file: "the-other-three-rows.html", title: "The Other Three Rows", group: "Module 4 · Changing data", desc: "Create, replace and remove sneakers, each with the status your design promised." },
    { file: "the-search-rows.html", title: "The Search Rows", group: "Module 5 · Finding and checking data", desc: "One address, every filter, any combination. Leave them all out and you get every sneaker." },
    { file: "refuse-bad-data.html", title: "Refuse Bad Data", group: "Module 5 · Finding and checking data", desc: "A sneaker with no brand, no model or a negative price is refused before it reaches MySQL." }
  ],
  games: [
    { file: "take-an-address-apart.html", title: "Take an Address Apart", group: "Module 1 · The web", desc: "Five addresses: write the protocol, host, port, path and query string of each. Every part is checked." },
    { file: "first-digit-first.html", title: "First Digit First", group: "Module 1 · The web", desc: "A request and what happened to it. Pick the family first, then the code. Ten rounds." },
    { file: "json-fixer.html", title: "JSON Fixer", group: "Module 1 · The web", desc: "Six JSON documents, each with a mistake. Edit each one until the page accepts it; it tells you what is still wrong." },
    { file: "name-the-address.html", title: "Name the Address", group: "Module 1 · The web", desc: "A wish in plain words: pick the method and the proper address, and see why the tempting ones are wrong." },
    { file: "annotation-jobs.html", title: "Annotation Jobs", group: "Module 2 · Spring Boot and a first API", desc: "A job in plain words. Pick the annotation that does it. Nine rounds." },
    { file: "first-line-first-cause.html", title: "First Line, First Cause", group: "Module 3 · Data with JPA", desc: "A line from the console or the answer. Pick what caused it. Ten rounds." },
    { file: "pick-the-status.html", title: "Pick the Status", group: "Module 4 · Changing data", desc: "A request to the game library and what is going on. Which status comes back? Twelve rounds." },
    { file: "which-rule-refuses-it.html", title: "Which Rule Refuses It?", group: "Module 5 · Finding and checking data", desc: "One field, one value arriving in a body. Which constraint stops it? Twelve rounds." }
  ]
};
