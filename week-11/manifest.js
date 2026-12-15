/* Week 11 manifest: every page of the week, per kind, in order. The rail and the week index read this.
 * Visuals follow the workbook topics of Modules 6 and 7 in order: file number = position in this list.
 * Weeks 10 and 11 are one workbook: week-10/index.html shows both, and the rail joins them through assets/rest-run.js. */
window.HUB_MANIFEST = {
  week: 11,
  title: "Security and Testing",
  live: true,              // module by module: see "published" in assets/rest-run.js
  visuals: [
    { file: "02-the-login-flow.html", title: "The Login Flow", group: "Module 6 · Security and documentation", section: "6-1 Authentication and authorization", desc: "Register, log in, receive a token, send it on every request. Press each step and see what travels between the client and the server." },
    { file: "03-the-token-flow.html", title: "The Token Flow", group: "Module 6 · Security and documentation", section: "6-1 Authentication and authorization", desc: "The server forgets every request: register, log in, copy the token into the Auth tab, and watch each request with and without it." },
    { file: "05-two-gates.html", title: "Two Gates", group: "Module 6 · Security and documentation", section: "6-1 Authentication and authorization", desc: "Send four visitors to three endpoints. The first gate asks who you are and answers 401; the second asks what you may do and answers 403." },
    { file: "07-inside-a-token.html", title: "Inside a Token", group: "Module 6 · Security and documentation", section: "6-2 The token", desc: "Open the three parts of a token, change one letter and watch the signature stop matching." },
    { file: "10-one-rule-per-endpoint.html", title: "One Rule per Endpoint", group: "Module 6 · Security and documentation", section: "6-3 Securing the API", desc: "Choose @PreAuthorize for GET, POST and DELETE, send users with no token, USER or ADMIN, and read 200, 401 or 403." },
    { file: "17-the-kinds-of-test.html", title: "The Kinds of Test", group: "Module 7 · Testing", section: "7-1 Why test, and the service on its own", desc: "Pick a kind of test to see which layers it really runs, then hide a bug in one layer or stop MySQL and run all four." },
    { file: "20-the-service-on-the-test-bench.html", title: "The Service on the Test Bench", group: "Module 7 · Testing", section: "7-1 Why test, and the service on its own", desc: "Swap the real repository for a stand-in, tell it what to answer, and run the test: found, not found, and a refused duplicate with nothing saved." },
    { file: "21-a-stand-in.html", title: "A Stand-In", group: "Module 7 · Testing", section: "7-1 Why test, and the service on its own", desc: "Write answers on the stand-in's card, run getById on it, then use verify to ask which calls it received." },
    { file: "27-a-request-without-a-server.html", title: "A Request Without a Server", group: "Module 7 · Testing", section: "7-2 The web layer and the data layer", desc: "Send a request straight into the controller, then check the status and the JSON." },
    { file: "28-a-database-just-for-the-test.html", title: "A Database Just for the Test", group: "Module 7 · Testing", section: "7-2 The web layer and the data layer", desc: "Run the repository tests one step at a time, and keep an eye on MySQL." },
  ],
  reference: [
    { file: "cheat-sheet.html", title: "Week 11 Cheat Sheet", group: "Reference · Modules 6 and 7", desc: "The patterns of the week on one page: the token flow, register and log in, the Authorization header, one rule per endpoint, Swagger, a service test with a stand-in, a controller test and a repository test." },
    { file: "glossary.html", title: "Glossary", group: "Reference · Modules 6 and 7", desc: "The words of the week, module by module, each in one sentence, with the page that shows it." },
    { file: "common-errors.html", title: "Common Errors", group: "Reference · Modules 6 and 7", desc: "A 401, a 403, a token that ran out, a stand-in that answers nothing, a red test, a test that cannot start: what it says, what to do." }
  ],
  exercises: [
    { file: "lock-it.html", title: "Lock It", group: "Module 6 · Security and documentation", desc: "Close the open door of Sneaker Drops, then prove each lock refuses and accepts." },
    { file: "test-your-service.html", title: "Test Your Service", group: "Module 7 · Testing", desc: "Three tests for SneakerService that need no MySQL, no server and no Spring." },
    { file: "one-test-per-layer.html", title: "One Test per Layer", group: "Module 7 · Testing", desc: "A controller test and a repository test join your service tests, and none of them needs MySQL." },
    { file: "food-truck-api.html", title: "Food Truck API", group: "Mini project · Food Truck API", desc: "A running API you did not write. Get it going, find your way around, then take the tickets." },
    { file: "ticket-1-menu-items.html", title: "Ticket 1: Menu Items Have No Endpoints", group: "Mini project · Food Truck API", desc: "The dishes are in the table, and nobody can reach them through the API. Give them five endpoints." },
    { file: "ticket-2-reviews.html", title: "Ticket 2: Reviews Are in the Database but Not in the API", group: "Mini project · Food Truck API", desc: "Six reviews sit in a table that no code knows about. Build the whole path, starting from the table." },
    { file: "tickets-3-4-search-and-rules.html", title: "Tickets 3 and 4: Search, and Rules on a Truck", group: "Mini project · Food Truck API", desc: "Two features on the same address: find the trucks you want, and refuse the trucks nobody wants." },
    { file: "ticket-5-who-may-change-trucks.html", title: "Ticket 5: Anyone Can Delete a Truck", group: "Mini project · Food Truck API", desc: "The security pieces are in place, but no rule is set. Set the three levels." },
    { file: "ticket-6-three-bug-reports.html", title: "Ticket 6: Three Bug Reports", group: "Mini project · Food Truck API", desc: "Three users wrote in. For each one: see what they saw, prove it with a red test, then make it green." },
    { file: "ticket-7-only-my-orders.html", title: "Ticket 7: Every User Sees Everybody's Orders", group: "Mini project · Food Truck API", desc: "An order belongs to the user who placed it. Today everyone sees all of them." },
    { file: "bonus-all-or-nothing.html", title: "Bonus: An Order That Fails Is Saved Halfway", group: "Mini project · Food Truck API", desc: "An order is saved whole or not at all. Step through it with and without a transaction." }
  ],
  games: [
    { file: "which-answer.html", title: "Which Answer?", group: "Module 6 · Security and documentation", desc: "A visitor sends a request to the game library. Let them in, or 401, or 403?" },
    { file: "read-the-red.html", title: "Read the Red", group: "Module 7 · Testing", desc: "A test went red. Read its message and pick what it tells you. Ten rounds." }
  ]
};
