(function () {
  document.documentElement.classList.add("js");
  var cfg = window.ROXY_CONFIG || {};
  var NOTES_KEY = "roxy-bc-notes-v1";
  var MOD_KEY = "roxy-bc-moderation";

  var COUNTRIES = [
    "Burkina Faso", "Burundi", "Benin", "Botswana", "DR Congo",
    "Central African Republic", "Congo", "Cote d'Ivoire", "Cameroon", "Cape Verde",
    "Western Sahara", "Eritrea", "Ethiopia", "Gabon", "Ghana", "Gambia", "Guinea",
    "Equatorial Guinea", "Guinea-Bissau", "Kenya", "Liberia", "Lesotho", "Madagascar",
    "Mali", "Mauritius", "Malawi", "Mozambique", "Namibia", "Niger", "Nigeria",
    "Reunion", "Rwanda", "Seychelles", "Saint Helena", "Sierra Leone", "Senegal",
    "Sao Tome and Principe", "Eswatini", "Chad", "French Southern Territories",
    "Togo", "Tanzania", "Uganda", "Mayotte", "South Africa", "Zambia", "Zimbabwe"
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function applyLinks() {
    $all("[data-invite]").forEach(function (el) {
      el.setAttribute("href", cfg.inviteUrl);
    });
    $all("[data-wa-group]").forEach(function (el) {
      el.setAttribute("href", cfg.whatsappGroup);
    });
    $all("[data-wa-chat]").forEach(function (el) {
      el.setAttribute("href", cfg.whatsappChat);
    });
    $all("[data-telegram]").forEach(function (el) {
      el.setAttribute("href", cfg.telegramGroup);
    });
    $all("[data-email]").forEach(function (el) {
      el.setAttribute("href", "mailto:" + cfg.email);
      if (el.hasAttribute("data-email-text")) el.textContent = cfg.email;
    });
    $all("[data-invite-text]").forEach(function (el) {
      el.textContent = cfg.inviteUrl;
    });
    applyAdminForm();
  }

  function applyAdminForm() {
    var url = String(cfg.adminFormUrl || "").trim();
    var ready = /^https?:\/\//i.test(url);
    $all("[data-admin-form]").forEach(function (el) {
      if (ready) {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-soon");
        el.textContent = "Apply to become an admin";
      } else {
        el.setAttribute("href", "#admin");
        el.removeAttribute("target");
        el.setAttribute("aria-disabled", "true");
        el.classList.add("is-soon");
        el.textContent = "Applications opening soon";
      }
    });
    var note = $("#adminFormNote");
    if (note) {
      note.textContent = ready
        ? "The application form opens in a new tab. Hosts and applicants must be 18 or older, per BIGO's rules. Recruiter rewards are not guaranteed."
        : "The Google Form for admin and recruiter applications will open here. Until the form link is added, use the WhatsApp group and tell an admin you want to recruit.";
    }
  }

  function setupMenu() {
    var btn = $("#menuBtn");
    var drawer = $("#drawer");
    if (!btn || !drawer) return;
    btn.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupHostVideos() {
    $all(".host-card").forEach(function (card) {
      var video = card.querySelector("video");
      var playBtn = card.querySelector(".play-btn");
      if (!video || !playBtn) return;
      playBtn.addEventListener("click", function () {
        $all(".host-card video").forEach(function (other) {
          if (other !== video) {
            other.pause();
            var otherCard = other.closest(".host-card");
            if (otherCard) otherCard.classList.remove("is-playing");
          }
        });
        var keepMuted = card.getAttribute("data-muted") === "true";
        video.muted = keepMuted;
        video.controls = true;
        video.play().catch(function () {
          video.muted = true;
          video.play();
        });
        card.classList.add("is-playing");
      });
      video.addEventListener("ended", function () {
        card.classList.remove("is-playing");
        video.controls = false;
      });
    });
  }

  function setupGallery() {
    var items = $all(".proof-card");
    var filters = $all("[data-filter]");
    var box = $("#lightbox");
    var boxImg = $("#lightboxImg");
    var boxCap = $("#lightboxCap");
    var closeBtn = $("#lightboxClose");
    if (!box) return;

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-filter");
        filters.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
        items.forEach(function (item) {
          var show = key === "all" || item.getAttribute("data-kind") === key;
          item.hidden = !show;
        });
      });
    });

    function openBox(src, alt, cap) {
      boxImg.src = src;
      boxImg.alt = alt || "";
      boxCap.textContent = cap || alt || "";
      box.hidden = false;
      document.body.classList.add("lock");
      closeBtn.focus();
    }
    function closeBox() {
      box.hidden = true;
      document.body.classList.remove("lock");
      boxImg.removeAttribute("src");
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        var img = item.querySelector("img");
        openBox(img.src, img.alt, item.getAttribute("data-caption") || img.alt);
      });
    });
    closeBtn.addEventListener("click", closeBox);
    box.addEventListener("click", function (e) {
      if (e.target === box) closeBox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !box.hidden) closeBox();
    });
  }

  function setupCountries() {
    var mount = $("#countryList");
    var search = $("#countrySearch");
    var empty = $("#countryEmpty");
    if (!mount) return;
    function render(q) {
      var query = String(q || "").trim().toLowerCase();
      var shown = 0;
      mount.innerHTML = COUNTRIES.map(function (name) {
        var match = !query || name.toLowerCase().indexOf(query) !== -1;
        if (match) shown += 1;
        return '<li' + (match ? "" : " hidden") + ">" + name + "</li>";
      }).join("");
      if (empty) empty.hidden = shown !== 0;
    }
    render("");
    if (search) search.addEventListener("input", function () { render(search.value); });
    var select = $("#noteCountry");
    if (select) {
      COUNTRIES.forEach(function (name) {
        var opt = document.createElement("option");
        opt.value = name;
        opt.textContent = name;
        select.appendChild(opt);
      });
    }
  }

  function loadNotes() {
    try {
      var raw = localStorage.getItem(NOTES_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  function saveNotes(notes) {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }

  function stars(n) {
    var out = "";
    for (var i = 1; i <= 5; i++) out += i <= n ? "★" : "☆";
    return out;
  }

  function setupNotes() {
    var wall = $("#notesWall");
    var form = $("#noteForm");
    var shareBox = $("#shareNote");
    var shareBtn = $("#shareNoteBtn");
    var modPanel = $("#modPanel");
    var pinForm = $("#pinForm");
    var ownerBtn = $("#ownerBtn");
    if (!wall || !form) return;

    var lastShare = "";

    function isMod() {
      return sessionStorage.getItem(MOD_KEY) === "1";
    }

    function render() {
      var notes = loadNotes();
      var html = notes.map(function (note) {
        return (
          '<article class="note-card" data-id="' + note.id + '">' +
            '<header><b>' + escapeHtml(note.name) + "</b>" +
            '<span class="stars" aria-label="' + note.rating + ' star rating">' + stars(note.rating) + "</span></header>" +
            '<p class="note-meta">' + escapeHtml(note.country) + " · " + escapeHtml(note.type) + "</p>" +
            "<p>" + escapeHtml(note.text) + "</p>" +
            (isMod() ? '<button type="button" class="btn btn-line btn-sm" data-del="' + note.id + '">Delete note</button>' : "") +
          "</article>"
        );
      }).join("");
      var existing = wall.querySelectorAll(".note-card.member");
      existing.forEach(function (n) { n.remove(); });
      wall.insertAdjacentHTML("beforeend", html.replace(/class="note-card"/g, 'class="note-card member"'));
      if (modPanel) modPanel.hidden = !isMod();
    }

    function escapeHtml(s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var note = {
        id: "n" + Date.now(),
        name: String(data.get("name") || "").trim(),
        country: String(data.get("country") || "").trim(),
        type: String(data.get("type") || "").trim(),
        rating: Math.max(1, Math.min(5, parseInt(data.get("rating"), 10) || 5)),
        text: String(data.get("text") || "").trim()
      };
      if (!note.name || !note.country || !note.text) return;
      var notes = loadNotes();
      notes.unshift(note);
      saveNotes(notes);
      form.reset();
      render();
      lastShare = note.name + " (" + note.country + ", " + note.type + ") left a note for Roxy BC: " + note.text;
      if (shareBox) shareBox.hidden = false;
    });

    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        var text = lastShare || "Join Roxy BC Agency on BIGO Live. Search presido.";
        window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
      });
    }

    wall.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-del]");
      if (!btn || !isMod()) return;
      var id = btn.getAttribute("data-del");
      saveNotes(loadNotes().filter(function (n) { return n.id !== id; }));
      render();
    });

    if (ownerBtn && pinForm) {
      ownerBtn.addEventListener("click", function () {
        pinForm.hidden = !pinForm.hidden;
        if (!pinForm.hidden) $("#ownerPin").focus();
      });
      pinForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var pin = String($("#ownerPin").value || "");
        if (pin === String(cfg.ownerPin || "2026")) {
          sessionStorage.setItem(MOD_KEY, "1");
          pinForm.hidden = true;
          $("#ownerPin").value = "";
          render();
        } else {
          $("#pinError").hidden = false;
        }
      });
    }

    var resetBtn = $("#resetNotes");
    var exportBtn = $("#exportNotes");
    var lockBtn = $("#lockMod");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!isMod()) return;
        saveNotes([]);
        render();
      });
    }
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        if (!isMod()) return;
        var blob = new Blob([JSON.stringify(loadNotes(), null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "roxy-bc-notes.json";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
    if (lockBtn) {
      lockBtn.addEventListener("click", function () {
        sessionStorage.removeItem(MOD_KEY);
        render();
      });
    }

    render();
  }

  function setupSalarySearch() {
    var input = $("#salarySearch");
    var table = $("#salaryTable");
    var empty = $("#salaryEmpty");
    if (!input || !table) return;
    var rows = $all("tbody tr", table);
    input.addEventListener("input", function () {
      var q = String(input.value || "").trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var match = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  function setupReveal() {
    var items = $all(".reveal");
    if (!items.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  applyLinks();
  setupMenu();
  setupHostVideos();
  setupGallery();
  setupCountries();
  setupNotes();
  setupSalarySearch();
  setupReveal();
})();
