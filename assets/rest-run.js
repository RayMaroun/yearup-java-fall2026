/* The REST run: weeks 10 and 11 are one workbook (Modules 1 to 7), shown on one joined page, week-10/index.html.
 * Loaded by every page of week-10 and week-11 before assets/rail.js. The rail of a visual uses it for the module row
 * (M1 to M7) and to step across the folder boundary (last visual of Module 5 <-> first visual of Module 6).
 * Generated from week-10/manifest.js and week-11/manifest.js: keep the first and last files in step with them. */
window.REST_RUN = {
 "published": 4,
 "title": "REST APIs with Spring Boot",
 "index": "week-10/index.html",
 "idPrefix": {
  "10": "",
  "11": "w11-"
 },
 "modules": [
  {
   "n": 1,
   "name": "The web",
   "day": "Mon Dec 14",
   "week": 10,
   "first": {
    "file": "01-what-an-api-is.html",
    "title": "What an API Is"
   },
   "last": {
    "file": "26-same-rules-everywhere.html",
    "title": "Read Any API"
   },
   "count": 26
  },
  {
   "n": 2,
   "name": "Spring Boot and a first API",
   "day": "Tue Dec 15",
   "week": 10,
   "first": {
    "file": "27-why-a-framework.html",
    "title": "Why You Need a Framework"
   },
   "last": {
    "file": "51-spring-starts-up.html",
    "title": "Spring Starts Up"
   },
   "count": 25
  },
  {
   "n": 3,
   "name": "Data with JPA",
   "day": "Wed Dec 16",
   "week": 10,
   "first": {
    "file": "52-objects-and-rows.html",
    "title": "Objects and Rows"
   },
   "last": {
    "file": "74-one-request-three-layers.html",
    "title": "One Request, Three Layers"
   },
   "count": 23
  },
  {
   "n": 4,
   "name": "Changing data",
   "day": "Thu Dec 17",
   "week": 10,
   "first": {
    "file": "75-a-post-carries-a-game.html",
    "title": "A POST Carries a Game"
   },
   "last": {
    "file": "87-choose-the-status.html",
    "title": "Choose the Status"
   },
   "count": 13
  },
  {
   "n": 5,
   "name": "Finding and checking data",
   "day": "Fri Dec 18",
   "week": 10,
   "first": {
    "file": "88-build-a-finder.html",
    "title": "Build a Finder"
   },
   "last": {
    "file": "99-read-the-400.html",
    "title": "Read the 400"
   },
   "count": 12
  },
  {
   "n": 6,
   "name": "Security and documentation",
   "day": "Mon Dec 21",
   "week": 11,
   "first": {
    "file": "01-two-questions.html",
    "title": "Two Questions"
   },
   "last": {
    "file": "15-the-authorize-button.html",
    "title": "The Authorize Button"
   },
   "count": 15
  },
  {
   "n": 7,
   "name": "Testing",
   "day": "Tue Dec 22",
   "week": 11,
   "first": {
    "file": "16-by-hand-or-by-test.html",
    "title": "By Hand or by Test"
   },
   "last": {
    "file": "29-worth-a-test.html",
    "title": "Worth a Test?"
   },
   "count": 14
  }
 ]
};

/* What is published. Only the modules up to REST_RUN.published are shown on the public site: the pages of a later
 * module, the reference pages that cover it and the mini project stay out until that module is published.
 * On this computer (localhost or a file opened from disk) every page is shown, so later modules can be reviewed.
 * To see locally what the public site shows, add ?as=public to the address once; ?as=all brings everything back. */
(function () {
  var run = window.REST_RUN, last = run.published || 0, all = false;
  try {
    var h = location.hostname, q = /[?&]as=(public|all)/.exec(location.search);
    if (q) sessionStorage.setItem("hub-rest-as", q[1]);
    var forced = sessionStorage.getItem("hub-rest-as");
    all = forced ? forced === "all" : (h === "" || h === "localhost" || h === "127.0.0.1");
  } catch (e) { all = false; }
  /* the last module a page needs: "Module 4 ..." needs 4, "Reference · Modules 1 to 5" needs 5, the mini project needs 8 */
  function needs(group) {
    var g = String(group || ""), nums = g.match(/\d+/g);
    if (/^Mini project/.test(g)) return 8;
    if (!/^(Module|Reference)/.test(g) || !nums) return 0;
    return Math.max.apply(null, nums.map(Number));
  }
  run.needs = needs;
  run.filter = function (man) {
    if (all || !man) return man;
    ["visuals", "reference", "exercises", "games"].forEach(function (k) {
      if (man[k]) man[k] = man[k].filter(function (p) { return needs(p.group) <= last; });
    });
    return man;
  };
  if (!all) run.modules = run.modules.filter(function (m) { return m.n <= last; });
  run.filter(window.HUB_MANIFEST);
})();
