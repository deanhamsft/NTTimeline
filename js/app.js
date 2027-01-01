/* Landscape gospel timeline.
   Story position comes from event order. Tier 0 landmarks set the gaps.
   Child scenes are spaced inside those gaps and fade in as zoom crosses
   their threshold. Add scenes in js/data.js; keep year strictly increasing. */
(function () {
  "use strict";

  var GAP_BASE = 240;
  var GAP_PER = 26;
  // Two landmarks with nothing between them need only a card's width of path.
  // The full landmark gap would be an empty wheel once the page is zoomed in.
  var GAP_EMPTY = 80;
  // A gap of more than a year is a pause. The cap is the longest extra
  // stretch, so a quiet of many years stays a short wheel when zoomed in.
  var QUIET_PER_YEAR = 22;
  var QUIET_CAP = 80;
  var CARD_W = { 0: 176, 1: 160, 2: 148 };
  var NARROW_W = { 0: 158, 1: 146, 2: 134 };
  var narrowQuery = window.matchMedia("(max-width: 720px)");

  function cardWidth(tier) {
    return (narrowQuery.matches ? NARROW_W : CARD_W)[tier];
  }
  var NODE_S = { 0: 14, 1: 8, 2: 5 };
  var MAX_ZOOM = 6;
  // Tier-2 cards finish fading in at 2.78. Open here so every card is on the path.
  var OPEN_ZOOM = 2.8;

  var GOSPELS = [
    { id: "matthew", short: "Mt", name: "Matthew", color: "#d07a45" },
    { id: "mark", short: "Mk", name: "Mark", color: "#d25b68" },
    { id: "luke", short: "Lk", name: "Luke", color: "#6ea37a" },
    { id: "john", short: "Jn", name: "John", color: "#7ea0d6" },
    { id: "acts", short: "Ac", name: "Acts", color: "#5eb0b8" }
  ];
  var GOSPEL_ORDER = { matthew: 0, mark: 1, luke: 2, john: 3, acts: 4 };
  var KIND = ["Landmark", "Scene", "Detail"];

  var data = window.GOSPEL_TIMELINE;
  var eras = data.eras;
  var events = data.events;
  var eraById = {};
  eras.forEach(function (era) { eraById[era.id] = era; });
  var byId = new Map();
  events.forEach(function (ev) { byId.set(ev.id, ev); });

  var stage = document.getElementById("stage");
  var world = document.getElementById("world");
  var bandsEl = document.getElementById("bands");
  var spine = document.getElementById("spine");
  var stemsEl = document.getElementById("stems");
  var nodesEl = document.getElementById("nodes");
  var cardsEl = document.getElementById("cards");
  var whispersEl = document.getElementById("whispers");
  var eraTrack = document.getElementById("era-track");
  var tooltip = document.getElementById("tooltip");
  var msPop = document.getElementById("ms-pop");
  var msHover = null;
  var coach = document.getElementById("coach");
  var minimap = document.getElementById("minimap");
  var minimapEras = document.getElementById("minimap-eras");
  var minimapTicks = document.getElementById("minimap-ticks");
  var minimapView = document.getElementById("minimap-view");
  var drawer = document.getElementById("drawer");
  var drawerBody = document.getElementById("drawer-body");
  var drawerExpand = document.getElementById("drawer-expand");
  var drawerClose = document.getElementById("drawer-close");
  var photoFull = document.getElementById("photo-full");
  var photoFullImg = document.getElementById("photo-full-img");
  var photoFullClose = document.getElementById("photo-full-close");
  var earlierBtn = document.getElementById("earlier");
  var laterBtn = document.getElementById("later");
  var zoomSlider = document.getElementById("zoom");
  var densityEl = document.getElementById("density");
  var moreEl = document.getElementById("more");
  var hereEl = document.getElementById("here");
  var bgA = document.getElementById("bg-a");
  var bgB = document.getElementById("bg-b");
  var bgCredit = document.getElementById("bg-credit");
  var bgAnchors = null;
  var searchInput = document.getElementById("search");
  var searchCount = document.getElementById("search-count");
  var filtersEl = document.getElementById("filters");
  var statusEl = document.getElementById("status");
  var about = document.getElementById("about");
  var splash = document.getElementById("splash");
  var app = document.getElementById("app");
  var mast = document.querySelector(".mast");
  var menuToggle = document.getElementById("menu-toggle");

  var scale = buildScale(events);
  var heights = new Map();
  var cards = new Map();
  var nodes = new Map();
  var stems = new Map();
  var eraBtns = new Map();
  var whisperEls = new Map();
  var eraSpans = [];

  var state = {
    zoom: OPEN_ZOOM,
    panX: 28,
    panY: 0,
    worldH: 600,
    spineY: 300,
    gospel: "all",
    query: "",
    matches: [],
    matchCursor: 0,
    selected: null,
    lockPanY: false
  };

  var anim = 0;
  var booted = false;
  var drag = null;
  var suppressClick = false;
  var pointers = new Map();
  var pinch = null;
  var liveTimer = 0;
  var lastTap = null;

  function buildScale(list) {
    var anchors = [];
    list.forEach(function (ev, index) {
      ev.index = index;
      if (ev.tier === 0) anchors.push(ev);
    });
    var raw = [{ index: anchors[0].index, x: 0 }];
    var x = 0;
    for (var i = 0; i < anchors.length - 1; i++) {
      var a = anchors[i];
      var b = anchors[i + 1];
      var kids = b.index - a.index - 1;
      x += kids === 0 ? GAP_EMPTY : GAP_BASE + kids * GAP_PER;
      raw.push({ index: b.index, x: x });
    }
    function rawX(index) {
      if (index <= raw[0].index) return raw[0].x - (raw[0].index - index) * 40;
      var last = raw[raw.length - 1];
      if (index >= last.index) return last.x + (index - last.index) * 40;
      for (var k = 0; k < raw.length - 1; k++) {
        var p = raw[k];
        var q = raw[k + 1];
        if (index >= p.index && index <= q.index) {
          var t = (index - p.index) / (q.index - p.index);
          return p.x + t * (q.x - p.x);
        }
      }
      return 0;
    }
    var shift = 110 - rawX(0);
    list.forEach(function (ev) { ev.baseX = rawX(ev.index) + shift; });
    var quiet = 0;
    list.forEach(function (ev, n) {
      ev.baseX += quiet;
      if (n < list.length - 1) {
        var jump = list[n + 1].year - ev.year;
        if (jump > 1) quiet += Math.min(QUIET_CAP, (jump - 1) * QUIET_PER_YEAR);
      }
    });
    return { worldBase: list[list.length - 1].baseX + 140 };
  }

  function assignSides() {
    var anchors = events.filter(function (e) { return e.tier === 0; });
    anchors.forEach(function (e, i) { e.side = i % 2 === 0 ? "above" : "below"; });
    var groups = new Map();
    events.forEach(function (ev) {
      if (ev.tier === 0) return;
      var left = null;
      for (var i = anchors.length - 1; i >= 0; i--) {
        if (anchors[i].year < ev.year) { left = anchors[i]; break; }
      }
      var key = left ? left.id : "_";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(ev);
    });
    groups.forEach(function (list, key) {
      list.sort(function (a, b) { return a.year - b.year; });
      var leftSide = key === "_" ? "above" : byId.get(key).side;
      var first = leftSide === "above" ? "below" : "above";
      list.forEach(function (ev, i) {
        ev.side = i % 2 === 0 ? first : (first === "above" ? "below" : "above");
      });
    });
  }

  function smooth(edge0, edge1, x) {
    var t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function cardReveal(tier, z) {
    if (tier === 0) return smooth(0.7, 0.92, z);
    if (tier === 1) return smooth(1.45, 1.82, z);
    return smooth(2.32, 2.78, z);
  }

  function densityOf(z) {
    if (z < 0.78) return "atlas";
    if (z < 1.5) return "landmarks";
    if (z < 2.4) return "scenes";
    return "detail";
  }

  function densityLabel(z) {
    var d = densityOf(z);
    if (d === "atlas") return "Atlas";
    if (d === "landmarks") return "Landmarks";
    if (d === "scenes") return "Scenes";
    return "Detail";
  }

  function drawerWidth() {
    if (drawer.hidden) return 0;
    // Full screen covers the stage. Keep the side-panel width so the path does not jump.
    if (drawer.classList.contains("is-full")) return restingDrawerWidth();
    var r = drawer.getBoundingClientRect();
    var s = stage.getBoundingClientRect();
    if (r.width > s.width * 0.85 && r.left <= s.left + 8) return 0;
    var overlap = Math.min(r.right, s.right) - Math.max(r.left, s.left);
    return Math.max(0, overlap);
  }

  function restingDrawerWidth() {
    if (narrowQuery.matches) return 0;
    var panel = Math.min(420, window.innerWidth);
    var s = stage.getBoundingClientRect();
    var left = window.innerWidth - panel;
    var overlap = Math.min(window.innerWidth, s.right) - Math.max(left, s.left);
    return Math.max(0, overlap);
  }

  function setDrawerFull(on) {
    drawer.classList.toggle("is-full", on);
    if (!drawerExpand) return;
    drawerExpand.setAttribute("aria-pressed", on ? "true" : "false");
    drawerExpand.textContent = on ? "Exit full screen" : "Full screen";
    drawerExpand.setAttribute("aria-label", on ? "Exit full screen" : "Expand the summary to full screen");
  }

  function usableWidth() {
    return Math.max(320, (stage.clientWidth || 1200) - drawerWidth());
  }

  function minZoom() {
    var fit = (usableWidth() - 8) / scale.worldBase;
    return Math.max(0.02, Math.min(0.5, fit));
  }

  function clampZoom(z) {
    return Math.max(minZoom(), Math.min(MAX_ZOOM, z));
  }

  function isFind(ev) {
    return !!(ev.figure && ev.figure.src);
  }

  function passesGospel(ev) {
    if (state.gospel === "all") return true;
    if (state.gospel === "finds") return isFind(ev);
    return ev.passages.some(function (p) { return p.gospel === state.gospel; });
  }

  function hitQuery(ev) {
    if (!state.query) return true;
    var cites = [];
    ev.passages.forEach(function (p) {
      cites.push(p.ref);
      (p.cross || []).forEach(function (cite) { cites.push(cite); });
    });
    var blob = [ev.title, ev.summary, ev.when, ev.note || ""].concat(cites).join("\n").toLowerCase();
    return blob.indexOf(state.query) !== -1;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function bandFor(ev) {
    var figure = ev.figure;
    if (figure && figure.src) {
      return {
        src: figure.src,
        alt: figure.alt || "",
        credit: figure.credit || "",
        href: figure.href || "",
        license: figure.license || "",
        licenseHref: figure.licenseHref || ""
      };
    }
    var leaf = leafFor(ev);
    if (!leaf) return null;
    return { src: leaf.src, alt: "", leaf: leaf, manuscript: true };
  }

  function leafFor(ev) {
    var leaves = window.MANUSCRIPT_LEAVES;
    if (!leaves || !ev.passages || !ev.passages[0]) return null;
    var passage = ev.passages[0];
    var match = String(passage.ref).match(/(\d+)(?::(\d+))?/);
    if (!match) return null;
    var chapter = +match[1];
    var verse = match[2] ? +match[2] : 1;
    var nearest = null;
    var nearestDist = Infinity;
    for (var i = 0; i < leaves.length; i++) {
      var leaf = leaves[i];
      if (leaf.book !== passage.gospel) continue;
      if (leaf.chapter === chapter && verse >= leaf.verse && verse <= leaf.endVerse) return leaf;
      var dist = Math.abs(leaf.chapter - chapter);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = leaf;
      }
    }
    return nearest;
  }

  function alpha(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  function pipsHtml(ev) {
    var have = {};
    ev.passages.forEach(function (p) { have[p.gospel] = true; });
    return GOSPELS.map(function (g) {
      return '<i class="pip' + (have[g.id] ? " on" : "") + '" style="--pip:' + g.color + '">' + g.short + "</i>";
    }).join("");
  }

  /* Blue Letter Bible verse id: book base + (chapter - 1) * 1000 + verse.
     Genesis 1:1 is s_1001. John 1:1 is /nkjv/jhn/1/1/s_998001.
     A range opens on its first verse. */
  var BLB_CANON = [
    ["Genesis", "gen", 50], ["Exodus", "exo", 40], ["Leviticus", "lev", 27],
    ["Numbers", "num", 36], ["Deuteronomy", "deu", 34], ["Joshua", "jos", 24],
    ["Judges", "jdg", 21], ["Ruth", "rut", 4], ["1 Samuel", "1sa", 31],
    ["2 Samuel", "2sa", 24], ["1 Kings", "1ki", 22], ["2 Kings", "2ki", 25],
    ["1 Chronicles", "1ch", 29], ["2 Chronicles", "2ch", 36], ["Ezra", "ezr", 10],
    ["Nehemiah", "neh", 13], ["Esther", "est", 10], ["Job", "job", 42],
    ["Psalms", "psa", 150], ["Proverbs", "pro", 31], ["Ecclesiastes", "ecc", 12],
    ["Song of Solomon", "sng", 8], ["Isaiah", "isa", 66], ["Jeremiah", "jer", 52],
    ["Lamentations", "lam", 5], ["Ezekiel", "eze", 48], ["Daniel", "dan", 12],
    ["Hosea", "hos", 14], ["Joel", "joe", 3], ["Amos", "amo", 9],
    ["Obadiah", "oba", 1], ["Jonah", "jon", 4], ["Micah", "mic", 7],
    ["Nahum", "nah", 3], ["Habakkuk", "hab", 3], ["Zephaniah", "zep", 3],
    ["Haggai", "hag", 2], ["Zechariah", "zec", 14], ["Malachi", "mal", 4],
    ["Matthew", "mat", 28], ["Mark", "mar", 16], ["Luke", "luk", 24],
    ["John", "jhn", 21], ["Acts", "act", 28], ["Romans", "rom", 16],
    ["1 Corinthians", "1co", 16], ["2 Corinthians", "2co", 13], ["Galatians", "gal", 6],
    ["Ephesians", "eph", 6], ["Philippians", "phl", 4], ["Colossians", "col", 4],
    ["1 Thessalonians", "1th", 5], ["2 Thessalonians", "2th", 3],
    ["1 Timothy", "1ti", 6], ["2 Timothy", "2ti", 4], ["Titus", "tit", 3],
    ["Philemon", "phm", 1], ["Hebrews", "heb", 13], ["James", "jas", 5],
    ["1 Peter", "1pe", 5], ["2 Peter", "2pe", 3], ["1 John", "1jn", 5],
    ["2 John", "2jn", 1], ["3 John", "3jn", 1], ["Jude", "jud", 1],
    ["Revelation", "rev", 22]
  ];
  var BLB_BOOKS = {};
  var BLB_NAMES = [];
  var BLB_BY_GOSPEL = {};
  (function () {
    var base = 1000;
    BLB_CANON.forEach(function (row) {
      BLB_BOOKS[row[0].toLowerCase()] = { name: row[0], code: row[1], chapters: row[2], base: base };
      base += row[2] * 1000;
    });
    BLB_BOOKS.psalm = BLB_BOOKS.psalms;
    BLB_BOOKS["song of songs"] = BLB_BOOKS["song of solomon"];
    BLB_NAMES = Object.keys(BLB_BOOKS).sort(function (a, b) { return b.length - a.length; });
    BLB_BY_GOSPEL = {
      matthew: BLB_BOOKS.matthew,
      mark: BLB_BOOKS.mark,
      luke: BLB_BOOKS.luke,
      john: BLB_BOOKS.john,
      acts: BLB_BOOKS.acts
    };
    if (BLB_BOOKS.matthew.base !== 930000 || BLB_BOOKS.john.base !== 998000 || BLB_BOOKS.acts.base !== 1019000) {
      throw new Error("Bible link index is out of date");
    }
  })();

  function blbUrl(book, chapter, verse) {
    var id = book.base + (chapter - 1) * 1000 + verse;
    return "https://www.blueletterbible.org/nkjv/" + book.code + "/" + chapter + "/" + verse + "/s_" + id;
  }

  function normalizeCite(ref) {
    return String(ref)
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(?:III|iii)\s+/, "3 ")
      .replace(/^(?:II|ii)\s+/, "2 ")
      .replace(/^(?:I|i)\s+(?=[A-Za-z])/, "1 ");
  }

  function parseScripture(ref) {
    var text = normalizeCite(ref);
    var lower = text.toLowerCase();
    var book = null;
    var name = "";
    for (var i = 0; i < BLB_NAMES.length; i++) {
      name = BLB_NAMES[i];
      if (lower.indexOf(name) !== 0) continue;
      var next = lower.charAt(name.length);
      if (next && next !== " " && next !== ".") continue;
      book = BLB_BOOKS[name];
      break;
    }
    if (!book) return null;
    var rest = text.slice(name.length).replace(/^[\s.]+/, "");
    var m = rest.match(/^(\d+)\s*(?::\s*(\d+))?/);
    if (!m) return null;
    var chapter;
    var verse;
    if (m[2]) {
      chapter = +m[1];
      verse = +m[2];
    } else if (book.chapters === 1) {
      chapter = 1;
      verse = +m[1];
    } else {
      chapter = +m[1];
      verse = 1;
    }
    if (chapter < 1 || chapter > book.chapters || verse < 1) return null;
    return { book: book, chapter: chapter, verse: verse };
  }

  function scriptureUrl(ref) {
    var parsed = parseScripture(ref);
    if (!parsed) return "";
    return blbUrl(parsed.book, parsed.chapter, parsed.verse);
  }

  function refStart(ref) {
    var m = String(ref).match(/(\d+)\s*:\s*(\d+)/);
    if (!m) return null;
    return { chapter: +m[1], verse: +m[2] };
  }

  function passageUrl(gospel, ref) {
    var url = scriptureUrl(ref);
    if (url) return url;
    var book = BLB_BY_GOSPEL[gospel];
    var start = refStart(ref);
    if (!book || !start) return "";
    return blbUrl(book, start.chapter, start.verse);
  }

  function safeHttpUrl(url) {
    try {
      var parsed = new URL(url);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
      return parsed.href;
    } catch (err) {
      return "";
    }
  }

  function linkifyRefs(text) {
    var slots = [];
    var marked = String(text).replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, function (match, label, url) {
      var href = safeHttpUrl(url);
      if (!href) return match;
      slots.push('<a class="cite" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>");
      return "\u0000L" + (slots.length - 1) + "\u0000";
    });
    var html = esc(marked).replace(
      /\b((?:(?:[1-3]|I{1,3})\s+)?(?:Song of Songs|Song of Solomon|[A-Za-z][a-z]+))(?:\s+at)?\s+\d+(?::\d+)?(?:\s*[-\u2013\u2014]\s*(?:\d+:)?\d+)?/g,
      function (match) {
        var url = scriptureUrl(match.replace(/\s+at(?=\s+\d)/i, ""));
        if (!url) return match;
        return '<a class="cite" href="' + url + '" target="_blank" rel="noopener noreferrer">' + match + "</a>";
      }
    );
    return html.replace(/\u0000L(\d+)\u0000/g, function (match, index) {
      return slots[+index] || match;
    });
  }

  function renderChrome() {
    var all = document.createElement("button");
    all.type = "button";
    all.className = "chip is-on";
    all.dataset.gospel = "all";
    all.textContent = "All";
    all.setAttribute("aria-pressed", "true");
    filtersEl.appendChild(all);
    GOSPELS.forEach(function (g) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.gospel = g.id;
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = '<i class="dot" style="--dot:' + g.color + '"></i>' + g.name;
      filtersEl.appendChild(btn);
    });
    var finds = document.createElement("button");
    finds.type = "button";
    finds.className = "chip";
    finds.dataset.gospel = "finds";
    finds.textContent = "External Evidences";
    finds.setAttribute("aria-pressed", "false");
    filtersEl.appendChild(finds);

    eras.forEach(function (era) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "era-btn";
      btn.style.setProperty("--era", era.color);
      btn.style.color = era.color;
      btn.innerHTML = '<span class="era-name">' + esc(era.title) + '</span><span class="era-years">' + esc(era.years) + "</span>";
      btn.addEventListener("click", function () { goToEra(era.id); });
      eraTrack.appendChild(btn);
      eraBtns.set(era.id, btn);

      var band = document.createElement("div");
      band.className = "band";
      band.dataset.era = era.id;
      band.style.background = "linear-gradient(to bottom, transparent, " + alpha(era.color, 0.16) + " 42%, " + alpha(era.color, 0.2) + " 50%, " + alpha(era.color, 0.16) + " 58%, transparent)";
      bandsEl.appendChild(band);

      var block = document.createElement("div");
      block.className = "minimap-era";
      block.style.background = era.color;
      block.dataset.era = era.id;
      minimapEras.appendChild(block);

      if (era.whisper) {
        var w = document.createElement("p");
        w.className = "whisper";
        w.textContent = era.whisper;
        whispersEl.appendChild(w);
        whisperEls.set(era.id, w);
      }
    });

    events.forEach(function (ev) {
      var era = eraById[ev.era];
      var card = document.createElement("button");
      card.type = "button";
      card.className = "event";
      card.dataset.id = ev.id;
      card.dataset.tier = String(ev.tier);
      card.dataset.era = ev.era;
      card.style.setProperty("--era", era.color);
      var band = bandFor(ev);
      if (band) {
        var img = document.createElement("img");
        img.className = "event-ms";
        img.alt = band.alt || "";
        img.width = 560;
        img.height = 220;
        img.decoding = "async";
        img.src = band.src;
        img.addEventListener("pointerenter", function (e) {
          if (e.pointerType === "touch") return;
          showMsPop(img);
        });
        img.addEventListener("pointerleave", function () {
          if (msHover === img) hideMsPop();
        });
        card.appendChild(img);
      }
      var body = document.createElement("span");
      body.className = "event-body";
      body.innerHTML =
        '<span class="event-kicker">' + esc(ev.when) + "</span>" +
        '<span class="event-title">' + esc(ev.title) + "</span>" +
        '<span class="event-ref">' + esc(ev.passages[0].ref) + "</span>" +
        '<span class="pips">' + pipsHtml(ev) + "</span>";
      card.appendChild(body);
      card.addEventListener("click", function () {
        if (suppressClick) return;
        onPick(ev.id, false);
      });
      cardsEl.appendChild(card);
      cards.set(ev.id, card);

      var node = document.createElement("button");
      node.type = "button";
      node.className = "node";
      node.dataset.id = ev.id;
      node.dataset.tier = String(ev.tier);
      node.style.setProperty("--era", era.color);
      node.style.width = NODE_S[ev.tier] + "px";
      node.style.height = NODE_S[ev.tier] + "px";
      node.tabIndex = -1;
      node.addEventListener("click", function () {
        if (suppressClick) return;
        onPick(ev.id, ev.tier > 0);
      });
      node.addEventListener("pointerenter", function (e) { showTip(ev, e); });
      node.addEventListener("pointerleave", hideTip);
      nodesEl.appendChild(node);
      nodes.set(ev.id, node);

      var stem = document.createElement("div");
      stem.className = "stem";
      stem.style.setProperty("--era", era.color);
      stemsEl.appendChild(stem);
      stems.set(ev.id, stem);

      if (ev.tier === 0) {
        var tick = document.createElement("div");
        tick.className = "minimap-tick";
        tick.style.left = (ev.baseX / scale.worldBase * 100) + "%";
        minimapTicks.appendChild(tick);
      }
    });

    computeEraSpans();
    eras.forEach(function (era) {
      var span = eraSpans.filter(function (s) { return s.id === era.id; })[0];
      var block = minimapEras.querySelector('[data-era="' + era.id + '"]');
      var band = bandsEl.querySelector('[data-era="' + era.id + '"]');
      if (!span || !block || !band) return;
      var left = span.min / scale.worldBase * 100;
      var width = (span.max - span.min) / scale.worldBase * 100;
      block.style.left = left + "%";
      block.style.width = width + "%";
    });
  }

  function xAtYear(year) {
    if (year <= events[0].year) return events[0].baseX;
    var last = events[events.length - 1];
    if (year >= last.year) return last.baseX;
    for (var i = 0; i < events.length - 1; i++) {
      var a = events[i];
      var b = events[i + 1];
      if (year >= a.year && year <= b.year) {
        var t = b.year === a.year ? 0 : (year - a.year) / (b.year - a.year);
        return a.baseX + t * (b.baseX - a.baseX);
      }
    }
    return last.baseX;
  }

  function computeEraSpans() {
    eraSpans = eras.map(function (era, i) {
      var left = i === 0 ? 0 : xAtYear(era.start);
      var right = i === eras.length - 1 ? scale.worldBase : xAtYear(era.end);
      if (right < left) right = left;
      return { id: era.id, min: left, max: right, left: left, right: right };
    });
  }

  function measure() {
    events.forEach(function (ev) {
      heights.set(ev.id, cards.get(ev.id).offsetHeight || 76);
    });
    eraBtns.forEach(function (btn) {
      btn.classList.remove("is-compact");
      btn._w = btn.offsetWidth;
      btn.classList.add("is-compact");
      btn._nameW = btn.offsetWidth;
      btn.classList.remove("is-compact");
    });
  }

  function pack(list) {
    ["above", "below"].forEach(function (side) {
      var items = list.filter(function (e) { return e.side === side; });
      var lanes = [];
      function place(ev) {
        var w = cardWidth(ev.tier);
        var L = ev.x - w / 2;
        var R = ev.x + w / 2;
        for (var i = 0; i < lanes.length; i++) {
          var blocked = lanes[i].some(function (seg) { return L < seg[1] + 16 && R > seg[0] - 16; });
          if (!blocked) {
            lanes[i].push([L, R]);
            ev.sublane = i;
            return;
          }
        }
        lanes.push([[L, R]]);
        ev.sublane = lanes.length - 1;
      }
      items.filter(function (e) { return e.tier === 0; }).sort(function (a, b) { return a.x - b.x; }).forEach(place);
      items.filter(function (e) { return e.tier !== 0; }).sort(function (a, b) { return a.tier - b.tier || a.x - b.x; }).forEach(place);
    });
  }

  function clampPan() {
    var worldW = scale.worldBase * state.zoom;
    var stageW = stage.clientWidth;
    var stageH = stage.clientHeight;
    if (worldW <= stageW) state.panX = (stageW - worldW) / 2;
    else state.panX = Math.max(stageW - worldW - 40, Math.min(40, state.panX));
    var worldH = state.worldH || stageH;
    if (worldH <= stageH) state.panY = (stageH - worldH) / 2;
    else state.panY = Math.max(stageH - worldH - 16, Math.min(16, state.panY));
  }

  function layout() {
    var z = state.zoom;
    document.documentElement.dataset.density = densityOf(z);
    var stageH = stage.clientHeight || 600;

    var shown = [];
    events.forEach(function (ev) {
      ev.x = ev.baseX * z;
      ev.onPath = passesGospel(ev);
      ev.hit = hitQuery(ev);
      var reveal = ev.onPath ? cardReveal(ev.tier, z) : 0;
      ev.reveal = reveal;
      if (ev.onPath && reveal >= 0.22) shown.push(ev);
    });

    pack(shown);

    var maxH = { above: 84, below: 84 };
    shown.forEach(function (ev) {
      var h = heights.get(ev.id) || 84;
      if (h > maxH[ev.side]) maxH[ev.side] = h;
    });

    var minTop = 0;
    var maxBottom = 0;
    shown.forEach(function (ev) {
      var h = heights.get(ev.id) || 84;
      var step = maxH[ev.side] + 16;
      var dist = 34 + ev.sublane * step;
      ev.top = ev.side === "above" ? -dist - h : dist;
      ev.h = h;
      if (ev.top < minTop) minTop = ev.top;
      if (ev.top + h > maxBottom) maxBottom = ev.top + h;
    });

    var narrow = narrowQuery.matches;
    var shortStage = stageH < 520;
    var topGutter = shortStage ? 30 : (narrow ? 40 : 52);
    var bottomGutter = shortStage ? 10 : 24;
    var offset;
    var contentBottom;
    var fits = true;
    if (!shown.length) {
      offset = Math.round(stageH / 2);
      contentBottom = offset;
    } else {
      offset = topGutter - minTop;
      contentBottom = maxBottom + offset;
      var slack = stageH - bottomGutter - contentBottom;
      if (slack > 0) {
        offset += slack / 2;
        contentBottom += slack / 2;
      } else {
        fits = false;
      }
    }
    var worldH = fits ? stageH : Math.max(stageH, contentBottom + 16);
    var spineY = offset;
    state.worldH = worldH;
    state.spineY = spineY;
    if (!state.lockPanY && (narrow || shortStage) && worldH > stageH + 1 && shown.length) {
      var topWorld = offset + minTop;
      var contentH = contentBottom - topWorld;
      state.panY = (stageH - contentH) / 2 - topWorld;
    }

    world.style.width = (scale.worldBase * z) + "px";
    world.style.height = worldH + "px";
    spine.style.top = spineY + "px";

    eraSpans.forEach(function (spanEra) {
      var band = bandsEl.querySelector('[data-era="' + spanEra.id + '"]');
      if (!band) return;
      band.style.left = (spanEra.left * z) + "px";
      band.style.width = ((spanEra.right - spanEra.left) * z) + "px";
    });

    events.forEach(function (ev) {
      var card = cards.get(ev.id);
      var node = nodes.get(ev.id);
      var stem = stems.get(ev.id);
      var cardOp = ev.reveal;
      if (state.query && ev.onPath && !ev.hit) cardOp *= 0.14;
      var nodeOp = !ev.onPath ? 0 : (ev.tier === 0 ? (state.query && !ev.hit ? 0.3 : 1) : cardOp);
      var placed = shown.indexOf(ev) !== -1;

      card.style.opacity = String(cardOp);
      card.style.pointerEvents = cardOp > 0.4 ? "auto" : "none";
      card.setAttribute("aria-hidden", cardOp > 0.45 ? "false" : "true");
      card.tabIndex = cardOp > 0.45 ? 0 : -1;
      card.classList.toggle("is-selected", state.selected === ev.id);

      if (placed) {
        var left = ev.x - cardWidth(ev.tier) / 2;
        var top = offset + ev.top;
        card.style.transform = "translate3d(" + left + "px," + top + "px,0)";
        var y1 = spineY;
        var y2 = ev.side === "above" ? top + ev.h : top;
        var stemTop = Math.min(y1, y2);
        var stemH = Math.max(0, Math.abs(y2 - y1));
        stem.style.transform = "translate3d(" + ev.x + "px," + stemTop + "px,0)";
        stem.style.height = stemH + "px";
        stem.style.opacity = String(Math.min(cardOp, 0.7));
      } else {
        card.style.transform = "translate3d(" + ev.x + "px,-9999px,0)";
        stem.style.opacity = "0";
        stem.style.height = "0px";
      }

      var s = NODE_S[ev.tier];
      node.style.transform = "translate3d(" + (ev.x - s / 2) + "px," + (spineY - s / 2) + "px,0)";
      node.style.opacity = String(nodeOp);
      node.style.pointerEvents = nodeOp > 0.35 ? "auto" : "none";
      var nodeFocusable = ev.tier === 0 && cardOp < 0.45 && ev.onPath;
      node.tabIndex = nodeFocusable ? 0 : -1;
      node.setAttribute("aria-hidden", nodeFocusable ? "false" : "true");
      if (nodeFocusable) node.setAttribute("aria-label", ev.title + ", " + ev.when);
      else node.removeAttribute("aria-label");
      node.classList.toggle("is-selected", state.selected === ev.id);
    });

    clampPan();
    placeWhispers(z, spineY);
    applyTransform();
    updateHud();
  }

  function placeWhispers(z, spineY) {
    var stageW = stage.clientWidth || 0;
    whisperEls.forEach(function (whisper, id) {
      var spanEra = eraSpans.filter(function (s) { return s.id === id; })[0];
      if (!spanEra) return;
      whisper.hidden = false;
      whisper.style.display = "block";
      whisper.style.width = "auto";
      var textW = whisper.offsetWidth || 160;
      var screenL = state.panX + spanEra.left * z;
      var screenR = state.panX + spanEra.right * z;
      var visL = Math.max(screenL, 16);
      var visR = Math.min(screenR, stageW - 16);
      var room = visR - visL;
      // Captions sit in screen pixels on the zoomed path. A long quiet can be a little narrower than its sentence.
      var show = densityOf(z) === "atlas" && room > textW * 0.8;
      whisper.hidden = !show;
      whisper.style.display = show ? "block" : "none";
      whisper.style.left = ((visL + visR) / 2 - state.panX) + "px";
      whisper.style.top = spineY + "px";
    });
  }

  function hideMsPop() {
    msHover = null;
    if (msPop) msPop.hidden = true;
  }

  function showMsPop(img) {
    if (!img || !msPop || stage.classList.contains("is-drag")) return;
    msHover = img;
    placeMsPop();
  }

  function placeMsPop() {
    if (!msHover || !msPop) return;
    var card = msHover.closest(".event");
    if (!card || card.style.pointerEvents === "none" || stage.classList.contains("is-drag")) {
      hideMsPop();
      return;
    }
    var rect = msHover.getBoundingClientRect();
    var host = stage.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2 || rect.bottom < host.top || rect.top > host.bottom || rect.right < host.left || rect.left > host.right) {
      msPop.hidden = true;
      return;
    }
    var w = rect.width * 4;
    var h = rect.height * 4;
    if (msPop.src !== msHover.src) msPop.src = msHover.src;
    msPop.hidden = false;
    msPop.style.width = w + "px";
    msPop.style.height = h + "px";
    var left = (rect.left - host.left) + (rect.width - w) / 2;
    var top = (rect.top - host.top) + (rect.height - h) / 2;
    if (w + 16 < host.width) left = Math.max(8, Math.min(left, host.width - w - 8));
    if (h + 16 < host.height) top = Math.max(8, Math.min(top, host.height - h - 8));
    msPop.style.left = left + "px";
    msPop.style.top = top + "px";
  }

  function applyTransform() {
    world.style.transform = "translate3d(" + state.panX + "px," + state.panY + "px,0)";
    positionEraTrack();
    positionMinimap();
    if (msHover) placeMsPop();
  }

  function positionEraTrack() {
    var z = state.zoom;
    var viewL = 10;
    var viewR = Math.max(viewL + 40, usableWidth() - 8);
    var placed = [];
    eraSpans.forEach(function (span) {
      var btn = eraBtns.get(span.id);
      if (!btn) return;
      var bandL = state.panX + span.left * z;
      var bandR = state.panX + span.right * z;
      var visR = Math.min(bandR, viewR);
      var full = btn._w || btn.offsetWidth;
      var nameW = btn._nameW || full;
      var centerStory = (usableWidth() / 2 - state.panX) / z;
      btn.classList.toggle("is-current", centerStory >= span.left && centerStory < span.right);
      var left = bandL >= viewL ? bandL : viewL;
      var room = visR - left;
      var width = full;
      btn.classList.remove("is-compact");
      if (room < full + 6) {
        if (room >= nameW + 4) {
          btn.classList.add("is-compact");
          width = nameW;
        } else {
          btn.style.visibility = "hidden";
          return;
        }
      }
      var hit = placed.some(function (p) { return left < p.right + 2 && left + width > p.left - 2; });
      if (hit) {
        btn.style.visibility = "hidden";
        return;
      }
      btn.style.visibility = "visible";
      btn.style.transform = "translate3d(" + left + "px,0,0)";
      placed.push({ left: left, right: left + width });
    });
  }

  function positionMinimap() {
    var viewBase = -state.panX / state.zoom;
    var viewW = stage.clientWidth / state.zoom;
    var left = viewBase / scale.worldBase * 100;
    var width = viewW / scale.worldBase * 100;
    minimapView.style.left = left + "%";
    minimapView.style.width = Math.max(1.5, width) + "%";
    var clamped = Math.max(0, Math.min(100, left + width / 2));
    minimap.setAttribute("aria-valuenow", String(Math.round(clamped)));
  }

  function backgroundAnchors() {
    if (bgAnchors) return bgAnchors;
    bgAnchors = [];
    (window.TIMELINE_BACKGROUNDS || []).forEach(function (item) {
      var ev = byId.get(item.event);
      if (!ev || ev.baseX == null || !item.src) return;
      bgAnchors.push({
        event: item.event,
        src: item.src,
        credit: item.credit,
        href: item.href || "",
        x: ev.baseX
      });
      var img = new Image();
      img.src = item.src;
    });
    bgAnchors.sort(function (p, q) { return p.x - q.x; });
    return bgAnchors;
  }

  function paintBgLayer(el, item, opacity) {
    var img = el.querySelector("img");
    if (!img) {
      img = document.createElement("img");
      img.alt = "";
      el.appendChild(img);
    }
    if (el.dataset.src !== item.src) {
      el.dataset.src = item.src;
      img.src = item.src;
    }
    el.style.opacity = opacity.toFixed(3);
  }

  function syncBackground() {
    if (!bgA || !bgB) return;
    var anchors = backgroundAnchors();
    if (!anchors.length) return;
    var center = (usableWidth() / 2 - state.panX) / state.zoom;
    var i = 0;
    var k;
    for (k = 0; k < anchors.length - 1; k++) {
      if (center >= anchors[k].x) i = k;
    }
    var from = anchors[i];
    var to = anchors[Math.min(i + 1, anchors.length - 1)];
    var t = 0;
    if (to !== from && to.x > from.x) {
      var span = (center - from.x) / (to.x - from.x);
      var u = (span - 0.62) / 0.38;
      if (u > 0) {
        u = Math.min(1, u);
        t = u * u * (3 - 2 * u);
      }
    }
    paintBgLayer(bgA, from, 1 - t);
    paintBgLayer(bgB, to, t);
    if (!bgCredit) return;
    var dominant = t < 0.5 ? from : to;
    if (bgCredit.dataset.credit === dominant.credit) return;
    bgCredit.dataset.credit = dominant.credit;
    bgCredit.replaceChildren();
    if (dominant.href) {
      var link = document.createElement("a");
      link.href = dominant.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = dominant.credit;
      bgCredit.appendChild(link);
    } else {
      bgCredit.textContent = dominant.credit;
    }
  }

  function updateHud() {
    zoomSlider.min = String(minZoom());
    zoomSlider.max = String(MAX_ZOOM);
    zoomSlider.value = String(state.zoom);
    zoomSlider.setAttribute("aria-valuenow", state.zoom.toFixed(2));
    zoomSlider.setAttribute("aria-valuetext", densityLabel(state.zoom));
    densityEl.textContent = densityLabel(state.zoom);
    var waiting = events.filter(function (e) {
      return e.tier > 0 && passesGospel(e) && cardReveal(e.tier, state.zoom) < 0.5;
    }).length;
    var noun = state.gospel === "finds" ? "find" : "scene";
    moreEl.textContent = waiting
      ? "Zoom in — " + waiting + " " + noun + (waiting === 1 ? " is" : "s are") + " waiting in the gaps"
      : (state.gospel === "finds" ? "Every find is on the path" : "Every scene is on the path");
    var center = (usableWidth() / 2 - state.panX) / state.zoom;
    var current = null;
    for (var i = 0; i < eraSpans.length; i++) {
      if (center >= eraSpans[i].left && center < eraSpans[i].right) current = eraSpans[i];
    }
    if (!current && eraSpans.length) current = center < eraSpans[0].left ? eraSpans[0] : eraSpans[eraSpans.length - 1];
    if (current) {
      var era = eraById[current.id];
      hereEl.textContent = era.title + " · " + era.years;
    }
    if (state.query) {
      searchCount.textContent = state.matches.length
        ? (state.matchCursor + 1) + " of " + state.matches.length
        : "None";
    } else {
      searchCount.textContent = "";
    }
    syncBackground();
  }

  function markLive() {
    app.classList.add("is-live");
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () { app.classList.remove("is-live"); }, 140);
  }

  function cancelAnim() {
    if (anim) cancelAnimationFrame(anim);
    anim = 0;
  }

  function setZoom(next, clientX) {
    cancelAnim();
    markLive();
    var prev = state.zoom;
    next = clampZoom(next);
    var rect = stage.getBoundingClientRect();
    var sx = clientX - rect.left;
    var base = (sx - state.panX) / prev;
    state.zoom = next;
    state.panX = sx - base * next;
    layout();
  }

  function revealCardY(ev) {
    if (!ev || ev.reveal < 0.22 || ev.top == null) return;
    var stageH = stage.clientHeight || 0;
    if (!stageH) return;
    var gutter = stageH < 520 ? 30 : (narrowQuery.matches ? 40 : 48);
    var top = state.panY + state.spineY + ev.top;
    var bottom = top + (ev.h || 0);
    var limit = stageH - 8;
    if (top < gutter) state.panY += gutter - top;
    else if (bottom > limit && ev.h < limit - gutter) state.panY -= bottom - limit;
    state.lockPanY = true;
    clampPan();
    applyTransform();
  }

  function animateTo(nextZoom, baseX, opts) {
    cancelAnim();
    var target = clampZoom(nextZoom);
    var revealId = opts && opts.revealId;
    function settle() {
      if (revealId) revealCardY(byId.get(revealId));
    }
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      state.zoom = target;
      state.panX = usableWidth() / 2 - baseX * target;
      layout();
      settle();
      return;
    }
    var fromZ = state.zoom;
    var fromX = state.panX;
    var toX = usableWidth() / 2 - baseX * target;
    var t0 = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - t0) / 460);
      var e = 1 - Math.pow(1 - t, 3);
      state.zoom = fromZ + (target - fromZ) * e;
      state.panX = fromX + (toX - fromX) * e;
      layout();
      settle();
      if (t < 1) anim = requestAnimationFrame(frame);
      else anim = 0;
    }
    anim = requestAnimationFrame(frame);
  }

  function neighbor(id, dir) {
    var i = events.findIndex(function (e) { return e.id === id; });
    while (true) {
      i += dir;
      if (i < 0 || i >= events.length) return null;
      if (passesGospel(events[i])) return events[i];
    }
  }

  function onPick(id, zoomToReveal) {
    var ev = byId.get(id);
    if (!ev) return;
    var z = state.zoom;
    if (zoomToReveal) {
      var need = ev.tier === 0 ? 1 : ev.tier === 1 ? 1.75 : 2.72;
      z = Math.max(z, need);
    }
    var keepSearch = document.activeElement === searchInput;
    select(id, { keepFocus: keepSearch });
    var screenX = state.panX + ev.baseX * state.zoom;
    var edge = narrowQuery.matches ? 64 : 150;
    var inView = screenX > edge && screenX < usableWidth() - edge;
    if (Math.abs(z - state.zoom) > 0.04 || !inView) animateTo(z, ev.baseX, { revealId: ev.id });
    else revealCardY(ev);
  }

  function select(id, opts) {
    var ev = byId.get(id);
    if (!ev) return;
    state.selected = id;
    if (history.replaceState) history.replaceState(null, "", "#" + encodeURIComponent(id));
    cards.forEach(function (el, key) { el.classList.toggle("is-selected", key === id); });
    nodes.forEach(function (el, key) { el.classList.toggle("is-selected", key === id); });
    var wasOpen = !drawer.hidden;
    renderDrawer(ev);
    drawer.hidden = false;
    earlierBtn.disabled = !neighbor(id, -1);
    laterBtn.disabled = !neighbor(id, 1);
    if (!wasOpen && !(opts && opts.keepFocus) && !(splash && splash.open)) drawerClose.focus();
  }

  function closeDrawer() {
    closePhotoFull();
    setDrawerFull(false);
    drawer.hidden = true;
    var back = cards.get(state.selected);
    if (back && back.tabIndex === 0) back.focus();
  }

  function crossHtml(cross) {
    if (!cross || !cross.length) return "";
    var items = cross.map(function (ref) {
      var url = scriptureUrl(ref);
      var label = esc(ref);
      if (!url) return "<li>" + label + "</li>";
      return '<li><a class="cross-ref" href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + "</a></li>";
    }).join("");
    return '<p class="cross-kicker">Cross-reference</p><ul class="cross-refs">' + items + "</ul>";
  }

  function drawerFigure(band) {
    if (!band) return "";
    var alt = band.alt || "";
    var caption = "";
    if (band.manuscript) {
      var credit = band.leaf.credit || window.MANUSCRIPT_CREDIT;
      if (!credit) return "";
      alt = band.leaf.label;
      caption = esc(credit.name) + ", " + esc(band.leaf.label) + ". " + esc(credit.detail);
      if (credit.href) {
        caption += '. <a class="cite" href="' + esc(credit.href) +
          '" target="_blank" rel="noopener noreferrer">' +
          (band.leaf.credit ? "Source" : "Facsimile") + "</a>";
      }
      if (credit.license && credit.licenseHref) {
        caption += ' <a class="cite" href="' + esc(credit.licenseHref) +
          '" target="_blank" rel="noopener noreferrer">' + esc(credit.license) + "</a>";
      }
    } else {
      var source = band.href
        ? ' <a class="cite" href="' + esc(band.href) + '" target="_blank" rel="noopener noreferrer">Source</a>'
        : "";
      var license = band.licenseHref
        ? ' <a class="cite" href="' + esc(band.licenseHref) + '" target="_blank" rel="noopener noreferrer">' + esc(band.license) + "</a>"
        : "";
      caption = esc(band.credit) + source + license;
    }
    var name = alt || "this image";
    return '<figure class="drawer-figure">' +
      '<button type="button" class="drawer-zoom" data-action="zoom-photo" data-alt="' + esc(alt) + '" aria-label="Enlarge ' + esc(name) + '">' +
      '<img class="drawer-photo" src="' + esc(band.src) + '" alt="">' +
      "</button>" +
      '<figcaption class="ms-note">' + caption + "</figcaption></figure>";
  }

  function photoIsOpen() {
    return !!(photoFull && !photoFull.hidden);
  }

  function openPhotoFull(btn) {
    var img = btn && btn.querySelector("img");
    if (!img || !photoFull || !photoFullImg) return;
    photoFullImg.src = img.currentSrc || img.src;
    photoFullImg.alt = btn.getAttribute("data-alt") || "";
    photoFull.hidden = false;
    if (photoFullClose) photoFullClose.focus();
  }

  function closePhotoFull() {
    if (!photoIsOpen()) return;
    photoFull.hidden = true;
    photoFullImg.removeAttribute("src");
    photoFullImg.alt = "";
  }

  function dismissPhotoFull() {
    closePhotoFull();
    var back = drawerBody.querySelector("[data-action='zoom-photo']");
    if (back && !drawer.hidden) back.focus();
  }

  function renderDrawer(ev) {
    var era = eraById[ev.era];
    var passages = ev.passages.slice().sort(function (a, b) {
      return GOSPEL_ORDER[a.gospel] - GOSPEL_ORDER[b.gospel];
    });
    var links = passages.map(function (p) {
      var g = GOSPELS.filter(function (item) { return item.id === p.gospel; })[0];
      return '<div class="passage-block">' +
        '<a class="passage" href="' + passageUrl(p.gospel, p.ref) + '" target="_blank" rel="noopener noreferrer">' +
        '<i class="pip on" style="--pip:' + g.color + '">' + g.short + "</i>" +
        '<span class="ref">' + esc(p.ref) + '</span><span class="ext">NKJV</span></a>' +
        crossHtml(p.cross) +
        "</div>";
    }).join("");
    closePhotoFull();
    drawerBody.style.setProperty("--era", era.color);
    drawerBody.innerHTML =
      '<p class="drawer-kicker">' + esc(era.title) + " · " + esc(ev.when) + "</p>" +
      '<h2 id="drawer-title">' + esc(ev.title) + "</h2>" +
      '<p class="kind">' + KIND[ev.tier] + "</p>" +
      '<div class="pips">' + pipsHtml(ev) + "</div>" +
      '<p class="drawer-summary">' + linkifyRefs(ev.summary) + "</p>" +
      (ev.note ? '<p class="note">' + linkifyRefs(ev.note) + "</p>" : "") +
      "<h3>Passages in the NKJV</h3>" +
      links +
      '<button type="button" class="center-btn" data-action="center">Center on the timeline</button>' +
      drawerFigure(bandFor(ev));
  }

  function goToEra(id) {
    var span = eraSpans.filter(function (s) { return s.id === id; })[0];
    if (!span) return;
    var mid = (span.left + span.right) / 2;
    var z = Math.max(state.zoom, 0.98);
    animateTo(z, mid);
  }

  function showTip(ev, e) {
    if (ev.reveal > 0.55) { hideTip(); return; }
    tooltip.hidden = false;
    tooltip.innerHTML = "<strong>" + esc(ev.title) + "</strong><span>" + esc(ev.when) + " · " + esc(ev.passages[0].ref) + "</span>";
    moveTip(e);
  }

  function moveTip(e) {
    if (tooltip.hidden) return;
    var rect = stage.getBoundingClientRect();
    var x = e.clientX - rect.left + 14;
    var y = e.clientY - rect.top + 16;
    if (x + 240 > rect.width) x = e.clientX - rect.left - 230;
    tooltip.style.left = x + "px";
    tooltip.style.top = y + "px";
  }

  function hideTip() { tooltip.hidden = true; }

  function setGospel(id) {
    state.gospel = id;
    filtersEl.querySelectorAll(".chip").forEach(function (btn) {
      var on = btn.dataset.gospel === id;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    refreshMatches(false);
    if (booted) {
      var name = "the gospels and Acts";
      if (id === "finds") name = "the external evidences";
      else if (id !== "all") {
        var book = GOSPELS.filter(function (g) { return g.id === id; })[0];
        name = id === "acts" ? "the book of Acts" : "the Gospel of " + book.name;
      }
      statusEl.textContent = "Showing " + name;
    }
    layout();
  }

  function refreshMatches(jump) {
    var q = state.query;
    state.matches = q ? events.filter(function (e) { return passesGospel(e) && hitQuery(e); }) : [];
    if (state.matchCursor >= state.matches.length) state.matchCursor = 0;
    if (jump && state.matches.length) {
      state.matchCursor = 0;
      onPick(state.matches[0].id, true);
    }
  }

  function cycleMatch(dir) {
    if (!state.matches.length) return;
    state.matchCursor = (state.matchCursor + dir + state.matches.length) % state.matches.length;
    onPick(state.matches[state.matchCursor].id, true);
    updateHud();
  }

  function scrubTo(clientX) {
    cancelAnim();
    var rect = minimap.getBoundingClientRect();
    var t = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    state.panX = stage.clientWidth / 2 - t * scale.worldBase * state.zoom;
    clampPan();
    applyTransform();
    updateHud();
  }

  function setMenu(open) {
    if (!mast || !menuToggle) return;
    mast.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }

  function bind() {
    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        setMenu(!mast.classList.contains("is-open"));
      });
    }

    filtersEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-gospel]");
      if (!btn) return;
      setGospel(btn.dataset.gospel);
      setMenu(false);
    });

    document.getElementById("zoom-in").addEventListener("click", function () {
      var rect = stage.getBoundingClientRect();
      setZoom(state.zoom * 1.25, rect.left + rect.width / 2);
    });
    document.getElementById("zoom-out").addEventListener("click", function () {
      var rect = stage.getBoundingClientRect();
      setZoom(state.zoom / 1.25, rect.left + rect.width / 2);
    });
    zoomSlider.addEventListener("input", function () {
      var rect = stage.getBoundingClientRect();
      setZoom(Number(zoomSlider.value), rect.left + rect.width / 2);
    });
    document.getElementById("fit").addEventListener("click", function () {
      state.lockPanY = false;
      animateTo(minZoom(), scale.worldBase / 2);
    });

    searchInput.addEventListener("input", function () {
      state.query = searchInput.value.trim().toLowerCase();
      state.matchCursor = 0;
      refreshMatches(false);
      layout();
    });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (!state.matches.length) return;
        var current = state.matches[state.matchCursor];
        if (current && state.selected === current.id) cycleMatch(e.shiftKey ? -1 : 1);
        else if (current) onPick(current.id, true);
      } else if (e.key === "Escape") {
        searchInput.value = "";
        state.query = "";
        refreshMatches(false);
        layout();
        searchInput.blur();
      }
    });

    drawerClose.addEventListener("click", closeDrawer);
    if (drawerExpand) {
      drawerExpand.addEventListener("click", function () {
        setDrawerFull(!drawer.classList.contains("is-full"));
      });
    }
    earlierBtn.addEventListener("click", function () {
      var n = neighbor(state.selected, -1);
      if (n) onPick(n.id, true);
    });
    laterBtn.addEventListener("click", function () {
      var n = neighbor(state.selected, 1);
      if (n) onPick(n.id, true);
    });
    drawerBody.addEventListener("click", function (e) {
      var zoom = e.target.closest("[data-action='zoom-photo']");
      if (zoom) {
        openPhotoFull(zoom);
        return;
      }
      var btn = e.target.closest("[data-action='center']");
      if (!btn || !state.selected) return;
      onPick(state.selected, true);
    });
    if (photoFull) {
      photoFull.addEventListener("click", function (e) {
        if (e.target === photoFull || e.target === photoFullImg) dismissPhotoFull();
      });
      if (photoFullClose) photoFullClose.addEventListener("click", dismissPhotoFull);
    }

    document.getElementById("about-open").addEventListener("click", function () {
      setMenu(false);
      about.showModal();
    });
    if (splash) {
      var splashEnter = document.getElementById("splash-enter");
      if (splashEnter) splashEnter.addEventListener("click", function () { splash.close(); });
      splash.addEventListener("click", function (e) { if (e.target === splash) splash.close(); });
      splash.addEventListener("close", function () {
        try { localStorage.setItem("gospel-timeline-splash", "1"); } catch (err) { /* private mode */ }
        showCoachIfNeeded();
      });
    }
    document.getElementById("about-close").addEventListener("click", function () { about.close(); });
    about.addEventListener("click", function (e) { if (e.target === about) about.close(); });

    document.getElementById("coach-dismiss").addEventListener("click", dismissCoach);

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("wheel", onWheel, { passive: false });

    minimap.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      scrubTo(e.clientX);
      function move(ev) { scrubTo(ev.clientX); }
      function up() {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      }
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });

    window.addEventListener("keydown", onKey);

    function onResize() { measure(); layout(); }
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(onResize);
      ro.observe(stage);
    } else {
      window.addEventListener("resize", onResize);
    }
    if (narrowQuery.addEventListener) {
      narrowQuery.addEventListener("change", onResize);
    }
  }

  function onPointerDown(e) {
    if (e.button !== 0) return;
    if (mast.classList.contains("is-open")) setMenu(false);
    if (e.target.closest(".era-btn, .coach, .bg-credit")) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    cancelAnim();
    if (pointers.size === 2) {
      drag = null;
      var pts = Array.from(pointers.values());
      pinch = {
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
        zoom: state.zoom,
        mid: (pts[0].x + pts[1].x) / 2
      };
      return;
    }
    drag = { x: e.clientX, y: e.clientY, panX: state.panX, panY: state.panY, moved: false };
  }

  function onPointerMove(e) {
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moveTip(e);
    if (pointers.size >= 2 && pinch) {
      var pts = Array.from(pointers.values());
      var dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      var mid = (pts[0].x + pts[1].x) / 2;
      setZoom(pinch.zoom * (dist / pinch.dist), mid);
      return;
    }
    if (!drag) return;
    var dx = e.clientX - drag.x;
    var dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
      stage.classList.add("is-drag");
      hideMsPop();
      markLive();
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* already captured */ }
    }
    if (!drag.moved) return;
    if (Math.abs(dy) > 12) state.lockPanY = true;
    state.panX = drag.panX + dx;
    state.panY = drag.panY + dy;
    clampPan();
    applyTransform();
    updateHud();
  }

  function onPointerUp(e) {
    var tapped = drag && !drag.moved;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (drag && drag.moved) {
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 0);
      lastTap = null;
    } else if (tapped && !e.target.closest(".event, .node, .era-btn, .coach")) {
      var now = performance.now();
      if (lastTap && now - lastTap.t < 450 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 14) {
        setZoom(state.zoom * (e.shiftKey ? 1 / 1.6 : 1.6), e.clientX);
        lastTap = null;
      } else {
        lastTap = { t: now, x: e.clientX, y: e.clientY };
      }
    } else if (tapped) {
      lastTap = null;
    }
    drag = null;
    stage.classList.remove("is-drag");
    if (e.pointerType !== "touch") {
      var under = document.elementFromPoint(e.clientX, e.clientY);
      if (under && under.classList && under.classList.contains("event-ms")) showMsPop(under);
    }
    if (stage.hasPointerCapture && stage.hasPointerCapture(e.pointerId)) {
      try { stage.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ }
    }
  }

  function onWheel(e) {
    e.preventDefault();
    cancelAnim();
    var unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1;
    var dx = e.deltaX * unit;
    var dy = e.deltaY * unit;
    if (e.ctrlKey || e.metaKey || e.shiftKey) {
      var delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      setZoom(state.zoom * Math.exp(-delta * 0.0016), e.clientX);
      return;
    }
    markLive();
    if (Math.abs(dx) > Math.abs(dy)) state.panX -= dx;
    else state.panX -= dy;
    clampPan();
    applyTransform();
    updateHud();
  }

  function onKey(e) {
    if (about.open || (splash && splash.open)) return;
    if (photoIsOpen()) {
      if (e.key === "Escape") { dismissPhotoFull(); e.preventDefault(); }
      return;
    }
    var tag = document.activeElement && document.activeElement.tagName;
    var typing = tag === "INPUT" || tag === "TEXTAREA";
    if (e.key === "/" && !typing) {
      e.preventDefault();
      if (menuToggle && getComputedStyle(menuToggle).display !== "none") setMenu(true);
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (typing) return;
    var rect = stage.getBoundingClientRect();
    var mid = rect.left + rect.width / 2;
    if (e.key === "Escape") {
      if (mast.classList.contains("is-open") && drawer.hidden) {
        setMenu(false);
        e.preventDefault();
        return;
      }
      if (!drawer.hidden && drawer.classList.contains("is-full")) {
        setDrawerFull(false);
        e.preventDefault();
        return;
      }
      if (!drawer.hidden) { closeDrawer(); e.preventDefault(); }
      return;
    }
    if (e.key === "+" || e.key === "=") { setZoom(state.zoom * 1.2, mid); e.preventDefault(); }
    else if (e.key === "-" || e.key === "_") { setZoom(state.zoom / 1.2, mid); e.preventDefault(); }
    else if (e.key === "0") { animateTo(1, (rect.width / 2 - state.panX) / state.zoom); e.preventDefault(); }
    else if (e.key === "f" || e.key === "F") { state.lockPanY = false; animateTo(minZoom(), scale.worldBase / 2); e.preventDefault(); }
    else if (e.key === "Home") { animateTo(Math.max(state.zoom, 1), events[0].baseX); e.preventDefault(); }
    else if (e.key === "End") { animateTo(Math.max(state.zoom, 1), events[events.length - 1].baseX); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { state.panX += 140; clampPan(); applyTransform(); updateHud(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { state.panX -= 140; clampPan(); applyTransform(); updateHud(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { state.lockPanY = true; state.panY += 80; clampPan(); applyTransform(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { state.lockPanY = true; state.panY -= 80; clampPan(); applyTransform(); e.preventDefault(); }
    else if (e.key === "[" || e.key === "]") {
      var dir = e.key === "[" ? -1 : 1;
      if (!state.selected) {
        var first = events.filter(passesGospel)[0];
        if (first) onPick(first.id, true);
      } else {
        var n = neighbor(state.selected, dir);
        if (n) onPick(n.id, true);
      }
      e.preventDefault();
    }
  }

  function dismissCoach() {
    coach.hidden = true;
    try { localStorage.setItem("gospel-timeline-coach", "1"); } catch (err) { /* private mode */ }
  }

  function showCoachIfNeeded() {
    var stored = false;
    try { stored = localStorage.getItem("gospel-timeline-coach") === "1"; } catch (err) { stored = false; }
    coach.hidden = stored;
    if (!stored && window.matchMedia("(pointer: coarse)").matches) {
      var coachP = coach.querySelector("p");
      if (coachP) coachP.textContent = "Drag to travel. Pinch to zoom. Every scene is on the path. Zoom out to see the landmarks, or the whole story.";
    }
  }

  function init() {
    assignSides();
    renderChrome();
    measure();
    bind();
    var seenSplash = false;
    try { seenSplash = localStorage.getItem("gospel-timeline-splash") === "1"; } catch (err) { seenSplash = false; }
    if (!seenSplash && splash) {
      coach.hidden = true;
      splash.showModal();
    } else {
      showCoachIfNeeded();
    }
    layout();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { measure(); layout(); });
    }
    var hash = "";
    try { hash = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (err) { hash = ""; }
    if (byId.has(hash)) onPick(hash, true);
    window.addEventListener("hashchange", function () {
      var next = "";
      try { next = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (err) { next = ""; }
      if (byId.has(next) && next !== state.selected) onPick(next, true);
    });
    booted = true;

    window.__timeline = {
      events: events,
      setZoom: function (z) {
        var rect = stage.getBoundingClientRect();
        setZoom(z, rect.left + rect.width / 2);
      },
      select: function (id) { onPick(id, true); },
      filter: function (g) { setGospel(g); },
      snapshot: function () {
        var visible = events.filter(function (e) { return e.reveal > 0.5 && e.onPath; });
        return {
          zoom: state.zoom,
          total: events.length,
          tier0: events.filter(function (e) { return e.tier === 0; }).length,
          visible: visible.length,
          visibleTier2: visible.filter(function (e) { return e.tier === 2; }).length,
          density: densityOf(state.zoom),
          drawer: !drawer.hidden,
          selected: state.selected
        };
      }
    };
  }

  try {
    init();
  } catch (err) {
    console.error(err);
    stage.innerHTML = '<p class="boot-error">The timeline could not start. ' + esc(err.message) + "</p>";
  }
})();
