/* Rail - the numbered path at the bottom of every content page.
 *
 *   The page loads its week manifest first:  <script src="../manifest.js"></script>
 *   then:                                     <script src="../../assets/rail.js"></script>
 *   and calls: Rail.render(document.getElementById('rail'), { kind: 'visuals', current: '21-method-call-stack' });
 *
 *   The manifest (window.HUB_MANIFEST) lists every page of the week per kind, in order:
 *   { week: 1, title: "...", visuals: [{ file, title, group }], reference: [...], exercises: [...], games: [...] }
 *
 *   Renders: eyebrow ("Visuals · 21 of 25"), one dot per page of this kind (current marked, done before it,
 *   titles on hover), previous and next links. Also wires the keyboard: left/right = prev/next, Esc = index.
 *
 *   Sectioned weeks (weeks 10 and 11, one workbook): when the entries of this kind carry `section` ("1-4 REST") and
 *   assets/rest-run.js is loaded (window.REST_RUN), the rail shows instead: where you are (module, section, n of m),
 *   buttons for the pages of this section only, the previous and next section of the module, previous and next over
 *   the whole run (across modules and across the week-10 / week-11 folders), and a row of module buttons M1 to M7.
 *   Esc and the index links go to the joined page, week-10/index.html. Weeks without `section` render as before.
 */
(function () {
  "use strict";

  var CSS = [
    ".rail{position:relative;z-index:1;margin-top:38px;padding-top:20px;border-top:1px solid var(--line)}",
    ".rail-eyebrow{font-family:var(--mono);font-size:.64rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin:0 0 12px}",
    ".rail-eyebrow b{color:var(--accent);font-weight:500}",
    ".rail-dots{display:flex;align-items:center;gap:6px;list-style:none;margin:0;padding:0;flex-wrap:wrap}",
    ".rail-dots li{position:relative;display:flex}",
    ".rail-dots a{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px;",
    "  border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--muted);text-decoration:none;",
    "  font-family:var(--mono);font-size:.72rem;transition:.15s}",
    ".rail-dots a:hover{border-color:var(--accent);color:var(--accent)}",
    ".rail-dots a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
    ".rail-dots a.done{color:#9fb0d0}",
    ".rail-dots a.now{background:rgba(110,160,255,.18);border-color:rgba(110,160,255,.55);color:var(--accent);font-weight:500}",
    ".rail-dots li::after{content:attr(data-t);position:absolute;left:50%;bottom:calc(100% + 9px);transform:translateX(-50%);",
    "  white-space:nowrap;font-family:var(--mono);font-size:.68rem;color:var(--ink);background:rgba(8,12,23,.96);",
    "  border:1px solid var(--line);border-radius:8px;padding:5px 9px;opacity:0;pointer-events:none;transition:opacity .15s;z-index:5}",
    ".rail-dots li:hover::after{opacity:1}",
    ".rail-ends{display:flex;gap:14px;margin-top:16px}",
    ".rail-ends a{font-family:var(--mono);font-size:.82rem;color:var(--muted);text-decoration:none;transition:color .15s}",
    ".rail-ends a:hover{color:var(--accent)}",
    ".rail-ends .rail-next{margin-left:auto;text-align:right}",
    ".rail-keys{margin-top:12px;font-family:var(--mono);font-size:.62rem;letter-spacing:.08em;color:var(--muted);opacity:.7}"
  ].join("\n");

  var KIND_LABEL = { visuals: "Visuals", reference: "Reference", exercises: "Exercises", games: "Games" };

  function injectCss() {
    if (document.getElementById("rail-css")) return;
    var s = document.createElement("style");
    s.id = "rail-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function slug(file) { return String(file).replace(/\.html$/, ""); }

  function render(el, opts) {
    injectCss();
    var m = window.HUB_MANIFEST || {};
    var kind = (opts && opts.kind) || "visuals";
    var list = m[kind] || [];
    var cur = slug((opts && opts.current) || "");
    var at = -1;
    list.forEach(function (p, i) { if (slug(p.file) === cur) at = i; });
    var run = window.REST_RUN;
    if (run && at >= 0 && list[at].section) return renderRun(el, m, kind, list, at, run);

    var html = ['<nav class="rail" aria-label="' + esc(KIND_LABEL[kind] || kind) + ' of this week">'];
    html.push('<p class="rail-eyebrow">Week ' + esc(m.week || "") + " · " + esc(KIND_LABEL[kind] || kind)
      + (at >= 0 ? " · <b>" + (at + 1) + " of " + list.length + "</b>" : "") + "</p>");
    html.push('<ol class="rail-dots">');
    list.forEach(function (p, i) {
      var cls = i === at ? "now" : (at >= 0 && i < at ? "done" : "");
      var label = (i + 1) + ". " + p.title;
      html.push('<li data-t="' + esc(label) + '"><a class="' + cls + '" href="' + esc(p.file) + '" title="' + esc(label) + '"'
        + (i === at ? ' aria-current="page"' : "") + ">" + (i + 1) + "</a></li>");
    });
    html.push("</ol>");

    var prev = at > 0 ? list[at - 1] : null;
    var next = at >= 0 && at < list.length - 1 ? list[at + 1] : null;
    var indexHref = "../index.html" + (cur ? "#" + cur : "");
    if (run) indexHref = runIndex(run, m, cur);
    html.push('<div class="rail-ends">');
    html.push(prev ? '<a class="rail-prev" href="' + esc(prev.file) + '">← ' + esc(prev.title) + "</a>"
                   : '<a class="rail-prev" href="' + indexHref + '">← Week index</a>');
    if (next) html.push('<a class="rail-next" href="' + esc(next.file) + '">' + esc(next.title) + " →</a>");
    html.push("</div>");
    html.push('<p class="rail-keys">keys: ← → previous / next · esc index</p>');
    html.push("</nav>");
    el.innerHTML = html.join("");

    document.addEventListener("keydown", function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowLeft" && prev) location.href = prev.file;
      else if (e.key === "ArrowRight" && next) location.href = next.file;
      else if (e.key === "Escape") location.href = indexHref;
    });
  }

  /* ---------- the joined run (weeks 10 and 11) ---------- */
  var RUN_CSS = [
    ".rail-eyebrow .rail-sep{margin:0 8px;color:var(--muted)}",
    ".rail-secnav{display:flex;gap:14px;margin-top:10px;font-family:var(--mono);font-size:.66rem;letter-spacing:.04em}",
    ".rail-secnav a{color:var(--muted);text-decoration:none;transition:color .15s;overflow-wrap:anywhere}",
    ".rail-secnav a:hover{color:var(--accent)}",
    ".rail-secnav .rail-secnext{margin-left:auto;text-align:right}",
    ".rail-mods{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px}",
    ".rail-mods .rail-modlab{font-family:var(--mono);font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}",
    ".rail-mods .rail-dots a{width:34px;font-size:.66rem}",
    ".rail-mods .rail-dots li::after{white-space:normal;width:max-content;max-width:220px;text-align:center}"
  ].join("\n");

  function runRoot(m) { return "../../"; }
  function weekDir(n) { return "week-" + (n < 10 ? "0" + n : n); }

  function runIndex(run, m, cur) {
    var pre = (run.idPrefix && run.idPrefix[String(m.week)]) || "";
    return runRoot(m) + run.index + (cur ? "#" + pre + cur : "");
  }

  function renderRun(el, m, kind, list, at, run) {
    injectCss();
    if (!document.getElementById("rail-css-run")) {
      var st = document.createElement("style"); st.id = "rail-css-run"; st.textContent = RUN_CSS; document.head.appendChild(st);
    }
    var root = runRoot(m), here = weekDir(m.week);
    var p = list[at], code = String(p.section).split(" ")[0], secName = String(p.section).slice(code.length + 1);
    var modNo = parseInt(code, 10), mod = null;
    (run.modules || []).forEach(function (x) { if (x.n === modNo) mod = x; });
    function href(week, file) { return week === here ? file : root + week + "/visuals/" + file; }

    /* the pages of this section, and the sections of this module, in order */
    var inSec = [], secs = [];
    list.forEach(function (q, i) {
      var c = String(q.section || "").split(" ")[0];
      if (c === code) inSec.push(i);
      if (c && parseInt(c, 10) === modNo && secs.indexOf(q.section) < 0) secs.push(q.section);
    });
    var pos = inSec.indexOf(at);
    var si = secs.indexOf(p.section);
    function firstOf(section) { for (var i = 0; i < list.length; i++) if (list[i].section === section) return list[i]; return null; }

    /* previous and next over the whole run, across the folders */
    var prev = null, next = null;
    if (at > 0) prev = { href: list[at - 1].file, title: list[at - 1].title };
    else (run.modules || []).forEach(function (x, k) {
      var y = run.modules[k + 1];
      if (y && weekDir(y.week) === here && y.first.file === p.file && weekDir(x.week) !== here) prev = { href: href(weekDir(x.week), x.last.file), title: x.last.title };
    });
    if (at < list.length - 1) next = { href: list[at + 1].file, title: list[at + 1].title };
    else (run.modules || []).forEach(function (x, k) {
      var y = run.modules[k + 1];
      if (y && weekDir(x.week) === here && x.last.file === p.file && weekDir(y.week) !== here) next = { href: href(weekDir(y.week), y.first.file), title: y.first.title };
    });
    var indexHref = runIndex(run, m, slug(p.file));

    var html = ['<nav class="rail" aria-label="Visuals of this module">'];
    html.push('<p class="rail-eyebrow">' + esc(p.group || ("Module " + modNo))
      + '<span class="rail-sep">›</span><b>' + esc(code + " " + secName) + " · " + (pos + 1) + " of " + inSec.length + "</b></p>");
    html.push('<ol class="rail-dots">');
    inSec.forEach(function (i, k) {
      var cls = i === at ? "now" : (k < pos ? "done" : "");
      var label = code + " · " + (k + 1) + ". " + list[i].title;
      html.push('<li data-t="' + esc(label) + '"><a class="' + cls + '" href="' + esc(list[i].file) + '" title="' + esc(label) + '"'
        + (i === at ? ' aria-current="page"' : "") + ">" + (k + 1) + "</a></li>");
    });
    html.push("</ol>");
    if (secs.length > 1) {
      html.push('<div class="rail-secnav">');
      if (si > 0) { var a = firstOf(secs[si - 1]); html.push('<a class="rail-secprev" href="' + esc(a.file) + '">‹ ' + esc(secs[si - 1]) + "</a>"); }
      if (si < secs.length - 1) { var b = firstOf(secs[si + 1]); html.push('<a class="rail-secnext" href="' + esc(b.file) + '">' + esc(secs[si + 1]) + " ›</a>"); }
      html.push("</div>");
    }
    html.push('<div class="rail-ends">');
    html.push(prev ? '<a class="rail-prev" href="' + esc(prev.href) + '">← ' + esc(prev.title) + "</a>"
                   : '<a class="rail-prev" href="' + esc(indexHref) + '">← Index</a>');
    if (next) html.push('<a class="rail-next" href="' + esc(next.href) + '">' + esc(next.title) + " →</a>");
    html.push("</div>");
    html.push('<div class="rail-mods"><span class="rail-modlab">Modules</span><ol class="rail-dots">');
    (run.modules || []).forEach(function (x) {
      var on = x.n === modNo, label = "Module " + x.n + " · " + x.name;
      html.push('<li data-t="' + esc(label) + '"><a class="' + (on ? "now" : "") + '" href="' + esc(href(weekDir(x.week), x.first.file)) + '" title="' + esc(label) + '"'
        + ' aria-label="' + esc(label) + '"' + (on ? ' aria-current="true"' : "") + ">M" + x.n + "</a></li>");
    });
    html.push("</ol></div>");
    html.push('<p class="rail-keys">keys: ← → previous / next · esc index</p>');
    html.push("</nav>");
    el.innerHTML = html.join("");

    document.addEventListener("keydown", function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowLeft" && prev) location.href = prev.href;
      else if (e.key === "ArrowRight" && next) location.href = next.href;
      else if (e.key === "Escape") location.href = indexHref;
    });
  }

  window.Rail = { render: render };
})();
