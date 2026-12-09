/* Reader shell: the theme toggle, then day switching, section switching, freshness,
   keyboard and reading progress. One file, shared by the three briefs. */
(function () {
  var iframe = document.getElementById("brief");
  var themeButtons = document.querySelectorAll("[data-theme-choice]");

  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function daysBetween(a, b) {
    return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
  }
  function briefUrl(date) { return "../briefs/" + data.kind + "/" + date + ".html"; }

  /* ---------- theme: shell and brief always switch together ---------- */
  function paintThemeButtons(mode) {
    Array.prototype.forEach.call(themeButtons, function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === mode));
    });
  }

  function applyThemeToBrief(mode) {
    if (!iframe) return;                  // empty section: no brief on the page
    try {
      if (iframe.contentWindow && iframe.contentWindow.briefTheme) iframe.contentWindow.briefTheme.apply(mode);
    } catch (err) { /* cross-origin (file://) — the brief reads storage itself on load */ }
  }

  Array.prototype.forEach.call(themeButtons, function (button) {
    button.addEventListener("click", function () {
      var mode = button.dataset.themeChoice;
      window.briefTheme.save(mode);
      paintThemeButtons(mode);
      applyThemeToBrief(mode);
    });
  });

  window.addEventListener("storage", function (event) {
    if (event.key === "brief:theme" || event.key === null) paintThemeButtons(window.briefTheme.read());
  });
  paintThemeButtons(window.briefTheme.read());

  // a section with no briefs yet has the toggle but no archive
  var dataNode = document.getElementById("shell-data");
  if (!dataNode) return;

  var data = JSON.parse(dataNode.textContent);
  var dates = data.dates;                 // newest first
  var latest = dates[0];

  var stage = document.querySelector(".stage");
  var daysNav = document.getElementById("days");
  var toast = document.getElementById("toast");
  var toTop = document.getElementById("to-top");
  var progress = document.getElementById("progress");
  var copyBtn = document.getElementById("copy-link");
  var topbar = document.querySelector(".topbar");
  var rawLink = document.getElementById("open-raw");

  /* ---------- day chip labels: Today / Yesterday / 9 Nov ---------- */
  function labelFor(date) {
    var age = daysBetween(date, todayISO());
    if (age === 0) return { main: "Today", dow: "" };
    if (age === 1) return { main: "Yesterday", dow: "" };
    var d = new Date(date + "T00:00:00Z");
    return { main: d.getUTCDate() + " " + MONTHS[d.getUTCMonth()], dow: DOW[d.getUTCDay()] };
  }

  function paintChipLabels() {
    Array.prototype.forEach.call(daysNav.querySelectorAll(".day-chip"), function (chip) {
      var label = labelFor(chip.dataset.date);
      chip.textContent = label.main;
      if (label.dow) {
        var dow = document.createElement("span");
        dow.className = "dow";
        dow.textContent = label.dow;
        chip.appendChild(dow);
      }
    });
  }

  /* ---------- freshness pill: is the routine still running? ---------- */
  function paintFreshness() {
    var pill = document.getElementById("freshness");
    var age = daysBetween(latest, todayISO());
    var text = age <= 0 ? "Live · today" : age === 1 ? "Latest · yesterday" : age + " days behind";
    pill.className = "freshness" + (age <= 0 ? " tone s-live is-live" : age === 1 ? "" : " tone s-pending is-stale");
    pill.querySelector(".label").textContent = text;
    pill.title = age <= 0
      ? "Today's brief is in — the 06:00 CET run landed."
      : "No brief generated since " + latest + ". The scheduled run may have failed.";
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  /* ---------- the actual switch ---------- */
  var current = null;

  function setActive(date, options) {
    var opts = options || {};
    if (date === current) return;
    current = date;

    Array.prototype.forEach.call(daysNav.querySelectorAll(".day-chip"), function (chip) {
      var on = chip.dataset.date === date;
      chip.classList.toggle("active", on);
      if (on) {
        chip.setAttribute("aria-current", "page");
        if (!opts.skipScroll) chip.scrollIntoView({ block: "nearest", inline: "center" });
      } else {
        chip.removeAttribute("aria-current");
      }
    });

    var src = briefUrl(date);
    if (iframe.getAttribute("src") !== src) {
      stage.classList.add("is-loading");
      iframe.src = src;
    }
    document.title = data.pageTitle + " · " + date;
    rawLink.href = src;
    setProgress(0);
    toTop.classList.remove("show");
    topbar.classList.remove("is-condensed");
  }

  function requestedDate() {
    var raw = new URLSearchParams(location.search).get("d");
    if (!raw) return { date: latest, fallback: false };
    if (dates.indexOf(raw) > -1) return { date: raw, fallback: false };
    return { date: latest, fallback: true };
  }

  function go(date) {
    if (dates.indexOf(date) < 0) return;
    history.pushState({ d: date }, "", date === latest ? "./" : "?d=" + date);
    setActive(date);
  }

  /* ---------- reading progress + back to top (same-origin iframe) ---------- */
  function setProgress(ratio) {
    progress.style.width = Math.max(0, Math.min(1, ratio)) * 100 + "%";
  }

  function wireIframe() {
    try {
      var win = iframe.contentWindow;
      var doc = iframe.contentDocument;
      if (!win || !doc) return;
      var lastY = 0;
      var onScroll = function () {
        var y = win.scrollY;
        var max = doc.documentElement.scrollHeight - win.innerHeight;
        setProgress(max > 0 ? y / max : 0);
        toTop.classList.toggle("show", y > 400);
        if (y > 240 && y > lastY + 8) topbar.classList.add("is-condensed");
        else if (y < 120 || y < lastY - 8) topbar.classList.remove("is-condensed");
        lastY = y;
      };
      win.addEventListener("scroll", onScroll, { passive: true });
      // shortcuts must keep working while the brief holds focus
      doc.addEventListener("keydown", onKeydown);
      onScroll();
    } catch (err) { /* cross-origin (file://) — progress bar just stays put */ }
  }

  function scrollBriefToTop() {
    try { iframe.contentWindow.scrollTo({ top: 0, behavior: "smooth" }); } catch (err) {}
  }

  /* ---------- keyboard ---------- */
  function onKeydown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    var target = event.target;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

    var index = dates.indexOf(current);
    if (event.key === "ArrowLeft" && index < dates.length - 1) { go(dates[index + 1]); event.preventDefault(); return; }
    if (event.key === "ArrowRight" && index > 0) { go(dates[index - 1]); event.preventDefault(); return; }
    if (event.key === "t") { go(latest); return; }
    if (event.key === "o" || event.key === "O") { window.open(briefUrl(current), "_blank", "noopener"); return; }

    var slot = /^[1-9]$/.test(event.key) ? Number(event.key) - 1 : undefined;
    if (slot !== undefined) {
      var chip = document.querySelectorAll(".sec-chip")[slot];
      if (chip) location.href = chip.href;
    }
  }

  /* ---------- wiring ---------- */
  paintChipLabels();
  var activeSection = document.querySelector(".sec-chip.active");
  if (activeSection) activeSection.scrollIntoView({ block: "nearest", inline: "center" });
  paintFreshness();
  try { localStorage.setItem("brief:lastSection", data.kind); } catch (err) { /* private mode */ }

  daysNav.addEventListener("click", function (event) {
    var chip = event.target.closest(".day-chip");
    if (!chip) return;
    event.preventDefault();
    go(chip.dataset.date);
  });

  function onBriefLoaded() {
    stage.classList.remove("is-loading");
    applyThemeToBrief(window.briefTheme.read());
    wireIframe();
  }

  iframe.addEventListener("load", onBriefLoaded);
  window.addEventListener("popstate", function () { setActive(requestedDate().date); });
  document.addEventListener("keydown", onKeydown);
  toTop.addEventListener("click", scrollBriefToTop);

  copyBtn.addEventListener("click", function () {
    var url = location.origin + location.pathname + (current === latest ? "" : "?d=" + current);
    navigator.clipboard.writeText(url).then(function () {
      copyBtn.classList.add("is-done");
      copyBtn.querySelector(".label").textContent = "Copied";
      showToast("Link copied — shareable straight into Slack.");
      setTimeout(function () {
        copyBtn.classList.remove("is-done");
        copyBtn.querySelector(".label").textContent = "Copy link";
      }, 1800);
    }, function () { showToast("Could not copy the link."); });
  });

  var requested = requestedDate();
  setActive(requested.date, { skipScroll: true });
  if (requested.fallback) {
    history.replaceState({ d: latest }, "", "./");
    showToast("That day isn't in the archive — showing the latest brief.");
  }
  // the server-rendered brief can finish loading before this script runs,
  // in which case the load event above never fires for it
  try {
    if (iframe.contentDocument && iframe.contentDocument.readyState === "complete") onBriefLoaded();
  } catch (err) {
    stage.classList.remove("is-loading");
  }
})();
