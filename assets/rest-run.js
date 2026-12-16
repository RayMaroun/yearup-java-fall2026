/* The REST run: weeks 10 and 11 are one workbook (Modules 1 to 7), shown on one joined page, week-10/index.html.
 * Loaded by every page of week-10 and week-11 before assets/rail.js. The rail of a visual uses it for the module row
 * (M1 to M7) and to step across the folder boundary (last visual of Module 5 <-> first visual of Module 6).
 * Generated from week-10/manifest.js and week-11/manifest.js: keep the first and last files in step with them. */
window.REST_RUN = {
 "published": 8,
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
    "title": "An API: Client, Server and Database"
   },
   "last": {
    "file": "24-five-endpoints.html",
    "title": "The Five Endpoints"
   },
   "count": 12
  },
  {
   "n": 2,
   "name": "Spring Boot and a first API",
   "day": "Tue Dec 15",
   "week": 10,
   "first": {
    "file": "28-who-does-the-work.html",
    "title": "Who Does the Work?"
   },
   "last": {
    "file": "51-spring-starts-up.html",
    "title": "Spring Starts Up"
   },
   "count": 6
  },
  {
   "n": 3,
   "name": "Data with JPA",
   "day": "Wed Dec 16",
   "week": 10,
   "first": {
    "file": "53-three-names-three-jobs.html",
    "title": "Three Names, Three Jobs"
   },
   "last": {
    "file": "74-one-request-three-layers.html",
    "title": "One Request, Three Layers"
   },
   "count": 7
  },
  {
   "n": 4,
   "name": "Changing data",
   "day": "Thu Dec 17",
   "week": 10,
   "first": {
    "file": "76-json-becomes-a-game.html",
    "title": "JSON Becomes a Game"
   },
   "last": {
    "file": "86-another-origin.html",
    "title": "Another Origin"
   },
   "count": 4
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
    "file": "98-valid-on-and-off.html",
    "title": "@Valid On and Off"
   },
   "count": 4
  },
  {
   "n": 6,
   "name": "Security and documentation",
   "day": "Mon Dec 21",
   "week": 11,
   "first": {
    "file": "02-the-login-flow.html",
    "title": "The Login Flow"
   },
   "last": {
    "file": "10-one-rule-per-endpoint.html",
    "title": "One Rule per Endpoint"
   },
   "count": 5
  },
  {
   "n": 7,
   "name": "Testing",
   "day": "Tue Dec 22",
   "week": 11,
   "first": {
    "file": "17-the-kinds-of-test.html",
    "title": "The Kinds of Test"
   },
   "last": {
    "file": "28-a-database-just-for-the-test.html",
    "title": "A Database Just for the Test"
   },
   "count": 5
  }
 ]
};

/* What is published. Only the modules up to REST_RUN.published are shown on the public site: the pages of a later
 * module, and the mini project stay out until that module is published. A reference page shows with its first module.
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
  /* the last module a page needs: "Module 4 ..." needs 4, "Reference · Modules 1 to 5" needs 1, the mini project needs 8 */
  function needs(group) {
    var g = String(group || ""), nums = g.match(/\d+/g);
    if (/^Mini project/.test(g)) return 8;
    if (!/^(Module|Reference)/.test(g) || !nums) return 0;
    if (/^Reference/.test(g)) return Math.min.apply(null, nums.map(Number));   /* a reference page shows with its first module */
    return Math.max.apply(null, nums.map(Number));
  }
  run.needs = needs;
  var held = {};   /* "visuals/88-build-a-finder.html": a page that is not published yet */
  run.filter = function (man) {
    if (all || !man) return man;
    ["visuals", "reference", "exercises", "games"].forEach(function (k) {
      if (man[k]) man[k] = man[k].filter(function (p) {
        var show = needs(p.group) <= last;
        if (!show) held[k + "/" + p.file] = true;
        return show;
      });
    });
    return man;
  };
  /* a link to a page that is not published yet becomes plain text, so nobody lands on a missing page */
  function unlink() {
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var m = /(visuals|reference|exercises|games)\/([^\/?#]+\.html)/.exec(a.getAttribute("href") || "");
      if (!m || !held[m[1] + "/" + m[2]]) return;
      if (a.classList.contains("see")) { a.parentNode.removeChild(a); return; }   /* a bare "See it" button goes */
      var span = document.createElement("span");
      span.className = a.className; span.innerHTML = a.innerHTML;
      a.parentNode.replaceChild(span, a);
    });
  }
  if (!all && typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", unlink); else unlink();
    window.addEventListener("load", unlink);
    /* pages that draw their links again later (the glossary search): a press on such a link does nothing */
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      var m = a && /(visuals|reference|exercises|games)\/([^\/?#]+\.html)/.exec(a.getAttribute("href") || "");
      if (m && held[m[1] + "/" + m[2]]) e.preventDefault();
    }, true);
  }
  if (!all) run.modules = run.modules.filter(function (m) { return m.n <= last; });
  run.filter(window.HUB_MANIFEST);
})();
