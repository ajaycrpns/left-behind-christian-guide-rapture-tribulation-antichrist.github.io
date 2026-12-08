/*
 * 12-features.js — the feature layer that sits on top of the tracker:
 *
 *   1. Prophecy of the Day (deterministic, zero-storage)
 *   2. Saved filter views (save / load / delete presets)
 *   3. Command palette (Ctrl/Cmd+K)
 *   4. Export current view as Markdown
 *   5. Verse-panel share button (Web Share API + clipboard fallback)
 *   6. Web Share Target boot (reads ?text=/?url= from manifest share_target)
 *
 * Cross-cutting state and helpers come from the earlier scripts through
 * their shared classic-script globals (data, currentRows, showReference,
 * referencesIn, parsePassage, resetButton, exportButton …) and through
 * the window.__ hooks that 11-app.js exposes at the end of its IIFE.
 */
(function () {
  "use strict";

  const $ = id => document.getElementById(id);

  /* ============================================================
     1. Prophecy of the Day
     ============================================================ */
  function daySeed(dateStr) {
    // FNV-1a over the YYYY-MM-DD string → stable across sessions,
    // changes once per calendar day, needs no storage.
    let h = 0x811c9dc5;
    for (let i = 0; i < dateStr.length; i++) {
      h ^= dateStr.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  function renderDailyProphecy() {
    const card = $("dailyProphecy");
    const body = $("dailyProphecyBody");
    const dateEl = $("dailyProphecyDate");
    if (!card || !body) return;
    const pool = data.filter(r =>
      r.category !== "No explicit prophecy" && r.passage !== "\u2014");
    if (!pool.length) {
      card.hidden = true;
      return;
    }
    const now = new Date();
    const iso = now.getFullYear() + "-" +
      String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0");
    const pick = pool[daySeed(iso) % pool.length];
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString(undefined, {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      });
    }
    body.textContent = "";

    const refBtn = document.createElement("button");
    refBtn.type = "button";
    refBtn.className = "daily-prophecy-ref";
    refBtn.textContent = `${pick.book} ${pick.passage} \u2014 ${pick.category}`;
    refBtn.addEventListener("click", () => {
      const spans = parsePassage(pick.book, pick.chapter, pick.passage);
      if (spans.length) {
        showReference({
          book: spans[0].book,
          chapter: spans[0].chapter,
          from: spans[0].from,
          to: spans[spans.length - 1].to,
          label: `${pick.book} ${pick.passage}`
        });
      }
    });
    body.appendChild(refBtn);

    const text = document.createElement("p");
    text.textContent = pick.prophecy.length > 320
      ? pick.prophecy.slice(0, 317) + "\u2026"
      : pick.prophecy;
    body.appendChild(text);

    const actions = document.createElement("div");
    actions.className = "daily-prophecy-actions";

    const findBtn = document.createElement("button");
    findBtn.type = "button";
    findBtn.className = "preset-btn";
    findBtn.textContent = "🔍 Find in table";
    findBtn.addEventListener("click", () => {
      if (window.__jumpToTrackerForRow) {
        window.__jumpToTrackerForRow(pick, false);
      }
    });
    actions.appendChild(findBtn);

    const bibleBtn = document.createElement("button");
    bibleBtn.type = "button";
    bibleBtn.className = "preset-btn";
    bibleBtn.textContent = "📖 Open in Bible";
    bibleBtn.addEventListener("click", () => {
      if (typeof window.__openInBibleMode === "function") {
        window.__openInBibleMode(pick.book, pick.chapter, 1, true);
      }
    });
    actions.appendChild(bibleBtn);
    body.appendChild(actions);

    card.hidden = false;
  }

  const dailyClose = $("dailyProphecyClose");
  if (dailyClose) {
    dailyClose.addEventListener("click", () => {
      const card = $("dailyProphecy");
      if (card) card.hidden = true;
    });
  }

  /* ============================================================
     2. Saved filter views (presets)
     ============================================================ */
  const VIEWS_KEY = "kjvFilterViews";

  function loadViews() {
    try {
      const raw = localStorage.getItem(VIEWS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveViews(views) {
    try {
      localStorage.setItem(VIEWS_KEY, JSON.stringify(views));
    } catch (_) {}
  }

  const presetNameInput = $("presetNameInput");
  const presetSaveBtn = $("presetSaveBtn");
  const savedViewsSelect = $("savedViewsSelect");
  const presetLoadBtn = $("presetLoadBtn");
  const presetDeleteBtn = $("presetDeleteBtn");

  function refreshViewsSelect(keepValue) {
    if (!savedViewsSelect) return;
    const views = loadViews();
    const keep = keepValue !== undefined
      ? keepValue
      : savedViewsSelect.value;
    savedViewsSelect.textContent = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = views.length
      ? `Saved views (${views.length})\u2026`
      : "No saved views yet";
    savedViewsSelect.appendChild(placeholder);
    for (const v of views) {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = v.name;
      savedViewsSelect.appendChild(opt);
    }
    savedViewsSelect.value = "";
    if (keep && views.some(v => v.name === keep)) {
      savedViewsSelect.value = keep;
    }
    const hasSelection = !!savedViewsSelect.value;
    if (presetLoadBtn) presetLoadBtn.disabled = !hasSelection;
    if (presetDeleteBtn) presetDeleteBtn.disabled = !hasSelection;
  }

  if (presetSaveBtn) {
    presetSaveBtn.addEventListener("click", () => {
      if (!window.__captureFilterState) return;
      const views = loadViews();
      const name = (presetNameInput && presetNameInput.value.trim()) ||
        (savedViewsSelect && savedViewsSelect.value) ||
        `View ${views.length + 1}`;
      const state = window.__captureFilterState();
      const idx = views.findIndex(v => v.name === name);
      const entry = { name: name, state: state };
      if (idx >= 0) views[idx] = entry;
      else views.push(entry);
      saveViews(views);
      refreshViewsSelect(name);
      if (presetNameInput) presetNameInput.value = "";
      if (window.__showToast) {
        window.__showToast(`💾 Saved view \u201c${name}\u201d`);
      }
    });
  }

  if (presetLoadBtn) {
    presetLoadBtn.addEventListener("click", () => {
      const name = savedViewsSelect && savedViewsSelect.value;
      if (!name || !window.__restoreFilterState) return;
      const view = loadViews().find(v => v.name === name);
      if (!view) return;
      window.__restoreFilterState(view.state);
      if (window.__showToast) {
        window.__showToast(`💾 Loaded view \u201c${name}\u201d`);
      }
    });
  }

  if (presetDeleteBtn) {
    presetDeleteBtn.addEventListener("click", () => {
      const name = savedViewsSelect && savedViewsSelect.value;
      if (!name) return;
      saveViews(loadViews().filter(v => v.name !== name));
      refreshViewsSelect("");
      if (window.__showToast) {
        window.__showToast(`Deleted view \u201c${name}\u201d`);
      }
    });
  }

  if (savedViewsSelect) {
    savedViewsSelect.addEventListener("change", () => {
      const has = !!savedViewsSelect.value;
      if (presetLoadBtn) presetLoadBtn.disabled = !has;
      if (presetDeleteBtn) presetDeleteBtn.disabled = !has;
    });
  }

  /* ============================================================
     3. Command palette
     ============================================================ */
  const palette = $("commandPalette");
  const paletteInput = $("commandPaletteInput");
  const paletteList = $("commandPaletteList");
  let paletteItems = [];
  let paletteActive = 0;
  let palettePrevFocus = null;

  const RECENTS_KEY = "kjvRecentRefs";

  function loadRecents() {
    try {
      const raw = localStorage.getItem(RECENTS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  document.addEventListener("verse-panel:opened", ev => {
    const d = ev.detail;
    if (!d || !d.label) return;
    try {
      const recents = loadRecents().filter(r => r.label !== d.label);
      recents.unshift({
        book: d.book, chapter: d.chapter, from: d.from,
        to: d.to, endChapter: d.endChapter, label: d.label
      });
      localStorage.setItem(RECENTS_KEY, JSON.stringify(recents.slice(0, 8)));
    } catch (_) {}
  });

  function paletteActions() {
    const items = [];

    document.querySelectorAll(".view-mode-btn").forEach(btn => {
      const label = (btn.textContent || "").replace(/\s+/g, " ").trim();
      if (!label) return;
      items.push({
        group: "Jump to",
        label: label,
        keywords: "view mode " + (btn.dataset.viewMode || ""),
        run: () => btn.click()
      });
    });

    const seenBooks = new Set();
    for (const r of data) {
      if (seenBooks.has(r.book)) continue;
      seenBooks.add(r.book);
      items.push({
        group: "Book",
        label: `Open ${r.book} in Bible Mode`,
        keywords: "book bible " + r.book,
        run: () => {
          if (typeof window.__openInBibleMode === "function") {
            window.__openInBibleMode(r.book, 1, 1, 1);
          }
        }
      });
    }

    for (const v of loadViews()) {
      items.push({
        group: "Saved view",
        label: `Load view: ${v.name}`,
        keywords: "preset filter view " + v.name,
        run: () => {
          if (window.__restoreFilterState) {
            window.__restoreFilterState(v.state);
          }
          if (window.__showToast) {
            window.__showToast(`💾 Loaded view \u201c${v.name}\u201d`);
          }
        }
      });
    }

    for (const rec of loadRecents()) {
      items.push({
        group: "Recent verse",
        label: rec.label,
        keywords: "verse recent " + rec.label,
        run: () => showReference(rec)
      });
    }

    items.push(
      {
        group: "Action",
        label: "Reset all filters",
        keywords: "clear reset filters",
        run: () => resetButton.click()
      },
      {
        group: "Action",
        label: "Export current view as CSV",
        keywords: "export csv download",
        run: () => exportButton.click()
      },
      {
        group: "Action",
        label: "Export current view as Markdown",
        keywords: "export md markdown download",
        run: () => {
          const btn = $("exportMdButton");
          if (btn) btn.click();
        }
      },
      {
        group: "Action",
        label: "Print / Save as PDF",
        keywords: "print pdf",
        run: () => {
          const btn = $("printViewBtn");
          if (btn) btn.click();
        }
      },
      {
        group: "Action",
        label: "Copy shareable link",
        keywords: "share link url copy",
        run: () => {
          const btn = $("copyShareLinkBtn");
          if (btn) btn.click();
        }
      },
      {
        group: "Action",
        label: "Toggle dark mode",
        keywords: "theme dark light toggle",
        run: () => {
          const btn = $("themeToggleBtn");
          if (btn) btn.click();
        }
      },
      {
        group: "Action",
        label: "Jump to a random prophecy",
        keywords: "random prophecy surprise",
        run: () => {
          const btn = $("randomProphecyBtn");
          if (btn) btn.click();
        }
      },
      {
        group: "Action",
        label: "Toggle filter panel",
        keywords: "filters panel show hide",
        run: () => {
          const btn = $("toggleFiltersBtn");
          if (btn) btn.click();
        }
      },
      {
        group: "Action",
        label: "Prophecy of the Day",
        keywords: "daily prophecy today",
        run: () => {
          const card = $("dailyProphecy");
          if (card) {
            card.hidden = false;
            card.scrollIntoView({ block: "start" });
          }
        }
      },
      {
        group: "Action",
        label: "Quiz & Flashcards",
        keywords: "quiz flashcards study",
        run: () => {
          const btn = document.querySelector(".view-mode-btn[data-view-mode='studyhub']");
          if (btn) btn.click();
          const hub = document.querySelector("[data-hub-tab='quiz']");
          if (hub) hub.click();
        }
      },
      {
        group: "Action",
        label: "Fulfillment Statistics",
        keywords: "stats dashboard charts",
        run: () => {
          const btn = document.querySelector(".view-mode-btn[data-view-mode='studyhub']");
          if (btn) btn.click();
          const hub = document.querySelector("[data-hub-tab='stats']");
          if (hub) hub.click();
        }
      }
    );
    return items;
  }

  function paletteScore(q, item) {
    if (!q) {
      // Empty query: surface commands first — with every item scoring 1 the
      // stable sort kept insertion order, so the 40-item cap buried all
      // Actions behind 8 view modes + 66 book entries.
      if (item.group === "Action") return 5;
      if (item.group === "Jump to") return 4;
      if (item.group === "Saved view") return 3;
      if (item.group === "Recent verse") return 2;
      return 1;
    }
    const hay = (item.label + " " + item.group + " " + (item.keywords || ""))
      .toLowerCase();
    const needle = q.toLowerCase();
    const idx = hay.indexOf(needle);
    if (idx === 0) return 100;
    if (idx > 0) return 60 - Math.min(idx, 40);
    // subsequence fallback
    let j = 0;
    for (let i = 0; i < hay.length && j < needle.length; i++) {
      if (hay[i] === needle[j]) j++;
    }
    return j === needle.length ? 20 : -1;
  }

  function renderPaletteList() {
    if (!paletteList) return;
    const q = paletteInput ? paletteInput.value.trim() : "";
    const scored = [];
    for (const item of paletteActions()) {
      const s = paletteScore(q, item);
      if (s >= 0) scored.push([s, item]);
    }
    scored.sort((a, b) => b[0] - a[0]);
    paletteItems = scored.slice(0, 40).map(x => x[1]);
    if (paletteActive >= paletteItems.length) paletteActive = 0;
    paletteList.textContent = "";
    let lastGroup = null;
    paletteItems.forEach((item, i) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        const g = document.createElement("div");
        g.className = "command-palette-group";
        g.textContent = item.group;
        g.setAttribute("role", "presentation");
        paletteList.appendChild(g);
      }
      const row = document.createElement("div");
      row.className = "command-palette-item" + (i === paletteActive ? " active" : "");
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", i === paletteActive ? "true" : "false");
      row.id = "palette-opt-" + i;
      row.textContent = item.label;
      row.addEventListener("mouseenter", () => {
        // The re-render swaps the row under a stationary cursor (browsers
        // re-fire mouseenter on the replacement); skip when already active
        // so hover cannot loop.
        if (paletteActive === i) return;
        paletteActive = i;
        renderPaletteList();
      });
      row.addEventListener("click", () => runPaletteItem(i));
      paletteList.appendChild(row);
    });
    if (!paletteItems.length) {
      const none = document.createElement("div");
      none.className = "command-palette-empty";
      none.textContent = "No matches";
      none.setAttribute("role", "presentation");
      paletteList.appendChild(none);
    }
    if (paletteInput) {
      paletteInput.setAttribute("aria-activedescendant",
        paletteItems.length ? "palette-opt-" + paletteActive : "");
    }
  }

  function runPaletteItem(i) {
    const item = paletteItems[i];
    closePalette();
    if (item && typeof item.run === "function") {
      try {
        item.run();
      } catch (_) {}
    }
  }

  function openPalette() {
    if (!palette) return;
    palettePrevFocus = document.activeElement;
    palette.hidden = false;
    if (paletteInput) {
      paletteInput.value = "";
      paletteInput.focus();
    }
    paletteActive = 0;
    renderPaletteList();
  }

  function closePalette() {
    if (!palette || palette.hidden) return;
    palette.hidden = true;
    if (palettePrevFocus && typeof palettePrevFocus.focus === "function") {
      try {
        palettePrevFocus.focus();
      } catch (_) {}
    }
    palettePrevFocus = null;
  }

  window.__openCommandPalette = function () {
    if (!palette) return;
    if (palette.hidden) openPalette();
    else closePalette();
  };

  if (paletteInput) {
    paletteInput.addEventListener("input", () => {
      paletteActive = 0;
      renderPaletteList();
    });
    paletteInput.addEventListener("keydown", ev => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        closePalette();
        return;
      }
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        if (paletteItems.length) {
          paletteActive = (paletteActive + 1) % paletteItems.length;
          renderPaletteList();
        }
        return;
      }
      if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (paletteItems.length) {
          paletteActive = (paletteActive - 1 + paletteItems.length) %
            paletteItems.length;
          renderPaletteList();
        }
        return;
      }
      if (ev.key === "Enter") {
        ev.preventDefault();
        runPaletteItem(paletteActive);
        return;
      }
      if (ev.key === "Tab") {
        // simple focus trap: keep cycling inside the palette
        ev.preventDefault();
      }
    });
  }
  if (palette) {
    palette.addEventListener("click", ev => {
      if (ev.target === palette) closePalette();
    });
  }

  /* ============================================================
     4. Export current view as Markdown
     ============================================================ */
  const exportMdButton = $("exportMdButton");
  if (exportMdButton) {
    exportMdButton.addEventListener("click", () => {
      const rows = typeof currentRows !== "undefined" ? currentRows : [];
      const chips = window.__collectActiveFilters
        ? window.__collectActiveFilters()
        : [];
      const labels = chips.map(c => c.label);

      const counts = {
        Fulfilled: 0, Future: 0, Ongoing: 0, "Partial / ongoing": 0,
        Conditional: 0, Disputed: 0, Restatement: 0, other: 0
      };
      for (const r of rows) {
        if (Object.prototype.hasOwnProperty.call(counts, r.category)) {
          counts[r.category] += 1;
        } else {
          counts.other += 1;
        }
      }
      const mdCell = v => String(v == null ? "" : v)
        .replace(/\|/g, "\\|")
        .replace(/\r?\n/g, " ");

      const lines = [];
      lines.push("# KJV Prophecy Tracker \u2014 Current View");
      lines.push("");
      lines.push("*Exported " + new Date().toISOString() + "*");
      lines.push("");
      lines.push("**Filters:** " +
        (labels.length ? labels.join(" \u00b7 ") : "None"));
      lines.push("");
      lines.push("**Rows:** " + rows.length +
        " \u00b7 Fulfilled " + counts.Fulfilled +
        " \u00b7 Future " + counts.Future +
        " \u00b7 Ongoing " + (counts.Ongoing + counts["Partial / ongoing"]) +
        " \u00b7 Conditional " + counts.Conditional +
        " \u00b7 Disputed " + counts.Disputed +
        " \u00b7 Restatement " + counts.Restatement);
      lines.push("");
      lines.push("| Book | Chapter | Passage | Prophecy or promise | Category | Status | How fulfilled or interpreted |");
      lines.push("| --- | --- | --- | --- | --- | --- | --- |");
      for (const r of rows) {
        lines.push("| " + [
          mdCell(r.book), mdCell(r.chapter), mdCell(r.passage),
          mdCell(r.prophecy), mdCell(r.category), mdCell(r.status),
          mdCell(r.fulfillment)
        ].join(" | ") + " |");
      }
      const stamp = new Date().toISOString().slice(0, 10);
      if (window.__triggerTextDownload) {
        window.__triggerTextDownload(
          `kjv-prophecy-view-${stamp}.md`,
          lines.join("\n"),
          "text/markdown;charset=utf-8;");
      }
      if (window.__showToast) {
        window.__showToast(
          `📄 Exported ${rows.length} rows as Markdown`);
      }
    });
  }

  /* ============================================================
     5. Verse-panel share button
     ============================================================ */
  const verseShareBtn = $("versePanelShareBtn");
  if (verseShareBtn) {
    verseShareBtn.addEventListener("click", () => {
      const refLabel = ($("versePanelRef") || {}).textContent || "";
      const url = typeof location !== "undefined" ? location.href : "";
      const payload = {
        title: "KJV Prophecy Tracker",
        text: refLabel
          ? `${refLabel} \u2014 KJV Prophecy Tracker`
          : "KJV Prophecy Tracker",
        url: url
      };
      if (typeof navigator !== "undefined" && navigator.share) {
        navigator.share(payload).catch(() => {});
        return;
      }
      const fallback = `${payload.text}\n${url}`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fallback)
            .then(() => {
              if (window.__showToast) {
                window.__showToast("📋 Share text copied to clipboard");
              }
            })
            .catch(() => {
              if (window.__showToast) {
                window.__showToast("🔗 Copy this page's URL to share");
              }
            });
          return;
        }
      } catch (_) {}
      if (window.__showToast) {
        window.__showToast("🔗 Copy this page's URL to share");
      }
    });
  }

  /* ============================================================
     6. Web Share Target boot (?text= / ?url= from the OS)
     ============================================================ */
  function bootFromShareTarget() {
    let params;
    try {
      params = new URLSearchParams(location.search);
    } catch (_) {
      return;
    }
    const text = params.get("text") || "";
    const url = params.get("url") || "";
    const shared = text || url;
    if (!shared) return;

    // Prefer an embedded Scripture reference, else fall back to search.
    const refs = referencesIn(shared, 1);
    if (refs.length) {
      showReference(refs[0]);
      if (window.__showToast) {
        window.__showToast(`📥 Opened shared reference: ${refs[0].label}`);
      }
    } else if (text) {
      const si = $("searchInput");
      if (si) {
        si.value = text;
        currentPage = 1;
        renderTable();
        if (window.__setViewMode) window.__setViewMode("tracker");
      }
      if (window.__showToast) {
        window.__showToast("📥 Loaded shared text into search");
      }
    }

    // Ask the service worker which shell we are running from so the
    // offline toast can name the cache; harmless when no SW controls us.
    try {
      if (typeof navigator !== "undefined" && navigator.serviceWorker &&
          navigator.serviceWorker.controller && !navigator.onLine) {
        navigator.serviceWorker.controller.postMessage({ type: "CACHE_INFO" });
        window.addEventListener("message", ev => {
          const m = ev.data || {};
          if (m.type === "CACHE_INFO" && window.__showToast) {
            window.__showToast(`Opened from offline cache (${m.cache})`);
          }
        });
      }
    } catch (_) {}

    // Clean the query string so a reload does not re-trigger.
    try {
      history.replaceState(null, "", location.pathname + location.hash);
    } catch (_) {}
  }

  /* ============================================================
     Boot
     ============================================================ */
  renderDailyProphecy();
  refreshViewsSelect("");
  bootFromShareTarget();
})();
