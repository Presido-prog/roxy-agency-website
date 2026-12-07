(function () {
  var data = window.PRESIDO_ACADEMY;
  if (!data || !data.courses) return;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(u) {
    if (!u) return "";
    u = String(u).trim();
    if (/^(https?:|mailto:|#)/i.test(u)) return u;
    return "";
  }

  function isCheckout(u) {
    return /^https?:\/\//i.test(String(u || ""));
  }

  function assetUrl(p) {
    if (!p) return "";
    p = String(p).trim();
    if (/^https?:\/\//i.test(p)) return p;
    return p.replace(/^\//, "");
  }

  function digits(num) {
    return String(num || "").replace(/\D/g, "");
  }

  function toWa(num) {
    var d = digits(num);
    if (!d) return "";
    if (d.indexOf("234") === 0) return d;
    if (d.charAt(0) === "0") return "234" + d.slice(1);
    if (d.length === 10) return "234" + d;
    return d;
  }

  var links = data.links || {};
  var priceLabel = links.price || "Coming soon";
  var effort = data.effortNote || "Results depend on your effort and practice.";

  function waHref(title) {
    var base = safeUrl(links.whatsapp) || "https://wa.me/2347065046266";
    var text = (links.whatsappText || "Hello Pride, I want to ask about this Presido Academy course: ") + (title || "Presido Academy");
    return base + (base.indexOf("?") === -1 ? "?" : "&") + "text=" + encodeURIComponent(text);
  }

  function mailHref(title) {
    var email = links.email || "bigosalary@gmail.com";
    return "mailto:" + email + "?subject=" + encodeURIComponent("Presido Academy — " + (title || "a course"));
  }

  function enrollHref(id) {
    var raw = links.checkout && links.checkout[id];
    var href = safeUrl(raw);
    if (isCheckout(href)) return href;
    return "#coming-soon";
  }

  function askBlock(title) {
    var tg = safeUrl(links.telegram) || "https://t.me/bigolivestreamers";
    return (
      '<a class="btn btn-wa" href="' +
      esc(waHref(title)) +
      '">Ask about this course</a>' +
      '<p class="pa-ask-links"><a href="' +
      esc(tg) +
      '" target="_blank" rel="noopener">Telegram</a>' +
      ' · <a href="' +
      esc(mailHref(title)) +
      '">Email</a></p>'
    );
  }

  function renderCourses() {
    return data.courses
      .map(function (c, i) {
        var n = String(i + 1).padStart ? String(i + 1) : String(i + 1);
        if (n.length < 2) n = "0" + n;
        var href = enrollHref(c.id);
        var live = isCheckout(href);
        var modules = (c.modules || [])
          .map(function (m) {
            return "<li><strong>" + esc(m.title || "") + "</strong><span>" + esc(m.text || "") + "</span></li>";
          })
          .join("");
        var shownPrice = c.price || priceLabel;
        return (
          '<article class="pa-course" id="course-' +
          esc(c.id) +
          '">' +
          "<div>" +
          '<p class="pa-num">' +
          esc(c.icon || "") +
          " " +
          esc(n) +
          "</p>" +
          "<h3>" +
          esc(c.title || "") +
          "</h3>" +
          (c.blurb ? "<p>" + esc(c.blurb) + "</p>" : "") +
          (modules ? "<ol class=\"pa-modules\">" + modules + "</ol>" : "") +
          (c.caution ? '<p class="shop-caution">' + esc(c.caution) + "</p>" : "") +
          "</div>" +
          '<aside class="pa-buy">' +
          '<p class="pa-price">' +
          esc(shownPrice) +
          "</p>" +
          '<a class="btn btn-gold" href="' +
          esc(href) +
          '"' +
          (live ? ' target="_blank" rel="noopener"' : "") +
          ">" +
          (live ? "Enroll" : "Enroll — coming soon") +
          "</a>" +
          askBlock(c.title) +
          "</aside></article>"
        );
      })
      .join("");
  }

  function renderLearn() {
    return data.courses
      .map(function (c) {
        return (
          '<a class="pa-learn-card" href="#course-' +
          esc(c.id) +
          '"><span aria-hidden="true">' +
          esc(c.icon || "•") +
          "</span><b>" +
          esc(c.title || "") +
          "</b><small>" +
          esc(c.learn || "") +
          "</small></a>"
        );
      })
      .join("");
  }

  function renderPriceList() {
    return data.courses
      .map(function (c) {
        var href = enrollHref(c.id);
        var live = isCheckout(href);
        return (
          "<li><span>" +
          esc(c.title || "") +
          "</span><b>" +
          esc(c.price || priceLabel) +
          '</b><a href="' +
          esc(href) +
          '"' +
          (live ? ' target="_blank" rel="noopener"' : "") +
          ">" +
          (live ? "Enroll" : "Enroll") +
          "</a></li>"
        );
      })
      .join("");
  }

  var tg = safeUrl(links.telegram) || "https://t.me/bigolivestreamers";
  var tgLabel = links.telegramLabel || "t.me/bigolivestreamers";
  var email = links.email || "bigosalary@gmail.com";

  var mount = document.getElementById("academyMount");
  mount.innerHTML =
    '<section class="pa-hero" id="top">' +
    '<div class="wrap">' +
    '<p class="eyebrow">Presido Academy</p>' +
    "<h1>Learn the work <em>behind the name.</em></h1>" +
    '<p class="lead">Pride teaches what he actually does. Eight practical tracks, one teacher: BIGO hosting, AI story videos, editing, websites, books, wiring, laptop repair, and Fiverr.</p>' +
    '<div class="cta-row">' +
    '<a class="btn btn-gold" href="#courses">See the courses</a>' +
    '<a class="btn btn-wa" href="' +
    esc(waHref("Presido Academy")) +
    '">Ask on WhatsApp</a>' +
    "</div>" +
    '<p class="fine">18+ only. ' +
    esc(effort) +
    " Checkout for these courses is not open yet.</p>" +
    "</div></section>" +

    '<section id="learn">' +
    '<div class="wrap">' +
    '<p class="sec-kicker">What you will learn</p>' +
    '<h2 class="sec-h">Eight tracks, taught by the person who does the work</h2>' +
    '<p class="sec-sub">Tap a track to jump to the lessons. Each one is practice, not a promise of clients or a ranking.</p>' +
    '<div class="pa-learn">' +
    renderLearn() +
    "</div></div></section>" +

    '<section class="alt" id="courses">' +
    '<div class="wrap">' +
    '<p class="sec-kicker">Courses</p>' +
    '<h2 class="sec-h">What is inside each track</h2>' +
    '<p class="sec-sub">Prices stay on Coming soon until Pride sets them. Ask on WhatsApp, Telegram, or email and we will tell you when a checkout opens.</p>' +
    '<div class="pa-courses">' +
    renderCourses() +
    "</div></div></section>" +

    '<section class="pa-band">' +
    '<div class="wrap pa-band-inner">' +
    "<div><h2>Want a seat when checkout opens?</h2><p>Message Pride. Say which track you want. " +
    esc(effort) +
    "</p></div>" +
    '<div class="cta-row">' +
    '<a class="btn btn-gold" href="' +
    esc(waHref("Presido Academy")) +
    '">Ask on WhatsApp</a>' +
    '<a class="btn btn-ghost" href="' +
    esc(tg) +
    '" target="_blank" rel="noopener">Telegram community</a>' +
    "</div></div></section>" +

    '<section id="who">' +
    '<div class="wrap">' +
    '<p class="sec-kicker">Who it is for</p>' +
    '<h2 class="sec-h">Come if you want to practise</h2>' +
    '<div class="pa-who">' +
    '<article class="panel"><h3>A good fit</h3><ul>' +
    "<li>You are 18 or older.</li>" +
    "<li>You want lessons from someone who does this work.</li>" +
    "<li>You can practise between sessions.</li>" +
    "<li>You like a straight answer, including when a job needs a licensed pro.</li>" +
    "</ul></article>" +
    '<article class="panel"><h3>Not the right room</h3><ul>' +
    "<li>You want someone else to do the work for you.</li>" +
    "<li>You are looking for a promised payday, clients, or a rank.</li>" +
    "<li>You want to work on live mains wiring. That needs a licensed electrician.</li>" +
    "</ul></article>" +
    "</div></div></section>" +

    '<section class="alt" id="instructor">' +
    '<div class="wrap pa-teacher">' +
    '<div class="pa-mark" aria-hidden="true">P</div>' +
    "<div>" +
    '<p class="sec-kicker">Your instructor</p>' +
    '<h2 class="sec-h">Pride · Presido</h2>' +
    "<p>Pride is a creative tech entrepreneur and the owner of Roxy BC, an independent BIGO agency partner. He goes live as a BIGO host, makes AI story videos, and teaches from the same bench where he works.</p>" +
    "<p>His hands-on skills include electrical work and laptop repair. He holds an ND in Foundry Engineering Technology. The brand on the lessons is Presido.</p>" +
    '<ul class="pa-facts">' +
    "<li>Creative tech entrepreneur</li>" +
    "<li>Owner, Roxy BC agency</li>" +
    "<li>BIGO host</li>" +
    "<li>AI video creator</li>" +
    "<li>Electrical and laptop repair</li>" +
    "<li>ND, Foundry Engineering Technology</li>" +
    "</ul>" +
    '<a class="btn btn-navy" href="' +
    esc(waHref("meeting Pride")) +
    '">Talk to Pride on WhatsApp</a>' +
    "</div></div></section>" +

    '<section id="pricing">' +
    '<div class="wrap">' +
    '<p class="sec-kicker">Pricing</p>' +
    '<h2 class="sec-h">Checkout is not open yet</h2>' +
    '<p class="sec-sub" id="coming-soon">Every track is marked ' +
    esc(priceLabel) +
    ". That is a placeholder, not a fee we made up. When Pride has a checkout link, the Enroll button will go there. Until then, ask and we will reply.</p>" +
    '<ul class="pa-prices">' +
    renderPriceList() +
    "</ul>" +
    '<div class="cta-row">' +
    '<a class="btn btn-wa" href="' +
    esc(waHref("Presido Academy pricing")) +
    '">Ask about a course</a>' +
    '<a class="btn btn-navy" href="' +
    esc(tg) +
    '" target="_blank" rel="noopener">Telegram</a>' +
    '<a class="btn btn-line" href="' +
    esc(mailHref("pricing")) +
    '">' +
    esc(email) +
    "</a>" +
    "</div>" +
    '<p class="note">' +
    esc(effort) +
    " 18+ only.</p>" +
    "</div></section>" +

    '<section class="alt" id="recommended">' +
    '<div class="wrap">' +
    '<p class="sec-kicker">Recommended on Selar</p>' +
    '<h2 class="sec-h">Already on sale from the Roxy BC shop</h2>' +
    '<p class="sec-sub">These are separate from Presido Academy checkout. They are live Selar listings. Academy prices above stay on Coming soon.</p>' +
    '<div class="pa-rec" id="paRec"><p class="note">Loading shop picks…</p></div>' +
    '<p class="pa-rec-more"><a class="btn btn-navy" href="index.html#shop">See the full shop</a></p>' +
    "</div></section>" +

    '<section id="faq">' +
    '<div class="wrap">' +
    '<p class="sec-kicker">Questions</p>' +
    '<h2 class="sec-h">Before you write to us</h2>' +
    '<div class="acc">' +
    '<details class="card" open><summary>When can I enroll?</summary><div class="body"><p>Checkout links are not live yet. Use Ask about this course on WhatsApp, or the Telegram community, and say which track you want.</p></div></details>' +
    '<details class="card"><summary>Why does every price say Coming soon?</summary><div class="body"><p>Pride has not set public course fees. Coming soon means we are not showing a number we invented.</p></div></details>' +
    '<details class="card"><summary>Is this run by BIGO?</summary><div class="body"><p>No. Roxy BC is an independent agency partner. We are not BIGO. In the app, search presido if you want the agency.</p></div></details>' +
    '<details class="card"><summary>Will a course bring clients, gifts, or a rank?</summary><div class="body"><p>No. You get lessons and practice. ' +
    esc(effort) +
    " BIGO has its own rules on top of that.</p></div></details>" +
    '<details class="card"><summary>Can the wiring track replace an electrician?</summary><div class="body"><p>No. It is basics and how to read a plan. Not a substitute for a licensed electrician.</p></div></details>' +
    '<details class="card"><summary>Who is it for?</summary><div class="body"><p>Adults, 18 and over, who want to learn by doing.</p></div></details>' +
    "</div></div></section>" +

    '<section class="pa-band pa-final">' +
    '<div class="wrap pa-band-inner">' +
    "<div><p class=\"eyebrow\">Presido Academy</p><h2>Start with a question.</h2><p>Tell Pride which track you want. " +
    esc(effort) +
    "</p></div>" +
    '<div class="cta-row">' +
    '<a class="btn btn-gold" href="' +
    esc(waHref("Presido Academy")) +
    '">Ask on WhatsApp</a>' +
    '<a class="btn btn-ghost" href="' +
    esc(tg) +
    '" target="_blank" rel="noopener">' +
    esc(tgLabel) +
    "</a>" +
    "</div></div></section>";

  var load = document.getElementById("pageLoad");
  if (load) load.remove();

  var drawer = document.getElementById("drawer");
  var btn = document.getElementById("menuBtn");
  if (btn && drawer) {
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

  function applyContacts(s) {
    s = s || {};
    var d = toWa(s.whatsappNumber || s.whatsappDisplay);
    if (d) links.whatsapp = "https://wa.me/" + d;
    if (s.telegramUrl && safeUrl(s.telegramUrl)) {
      links.telegram = safeUrl(s.telegramUrl);
      links.telegramLabel = s.telegramLabel || links.telegram.replace(/^https?:\/\//i, "");
    }
    if (s.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)) links.email = s.email;
    mount.querySelectorAll('a[href*="wa.me"], a[href^="mailto:"], a[href*="t.me/"]').forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (href.indexOf("wa.me") !== -1) {
        var q = href.indexOf("text=");
        var text = q === -1 ? "" : decodeURIComponent(href.slice(q + 5));
        a.setAttribute("href", links.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""));
      } else if (href.indexOf("mailto:") === 0) {
        var subject = "";
        var sm = href.match(/subject=([^&]+)/);
        if (sm) subject = decodeURIComponent(sm[1]);
        a.setAttribute("href", "mailto:" + links.email + (subject ? "?subject=" + encodeURIComponent(subject) : ""));
        if (a.classList.contains("btn")) a.textContent = links.email;
      } else if (href.indexOf("t.me/") !== -1 && a.classList.contains("btn-ghost")) {
        a.setAttribute("href", links.telegram);
        if (a.textContent.indexOf("t.me/") === 0 || a.textContent.indexOf("Telegram community") === -1) {
          if (a.textContent.indexOf("t.me/") !== -1) a.textContent = links.telegramLabel;
        }
        a.setAttribute("href", links.telegram);
      } else if (href.indexOf("t.me/") !== -1) {
        a.setAttribute("href", links.telegram);
      }
    });
  }

  function renderRecommended(shop) {
    var box = document.getElementById("paRec");
    if (!box) return;
    var products = ((shop && shop.products) || []).filter(function (p) {
      return p && p.url && /^(Class|Bundle|Ebook|Guide)$/.test(p.kind || "");
    });
    if (!products.length) {
      box.innerHTML = '<p class="note">The shop list could not be loaded. <a href="index.html#shop">Open the shop</a>.</p>';
      return;
    }
    box.innerHTML = products
      .map(function (p) {
        var href = safeUrl(p.url);
        var webp = assetUrl(p.image);
        var fallback = assetUrl(p.imageFallback);
        var imgSrc = fallback || webp;
        var picture = "";
        if (imgSrc) {
          var img =
            '<img src="' +
            esc(imgSrc) +
            '" alt="' +
            esc(p.imageAlt || p.title || "") +
            '" width="600" height="600" loading="lazy" decoding="async">';
          picture =
            webp && fallback
              ? '<picture><source type="image/webp" srcset="' + esc(webp) + '">' + img + "</picture>"
              : img;
        }
        return (
          '<article class="shop-card">' +
          (href && picture
            ? '<a class="shop-cover" href="' + esc(href) + '" target="_blank" rel="noopener">' + picture + "</a>"
            : picture) +
          '<div class="shop-body">' +
          (p.kind ? '<p class="shop-kind">' + esc(p.kind) + "</p>" : "") +
          "<h3>" +
          esc(p.title || "") +
          "</h3>" +
          (p.price || p.usd
            ? '<p class="shop-price">' +
              (p.price ? "<strong>" + esc(p.price) + "</strong>" : "") +
              (p.usd ? '<span class="shop-usd">' + esc(p.usd) + "</span>" : "") +
              "</p>"
            : "") +
          (p.blurb ? '<p class="shop-blurb">' + esc(p.blurb) + "</p>" : "") +
          (p.caution ? '<p class="shop-caution">' + esc(p.caution) + "</p>" : "") +
          (href
            ? '<a class="btn btn-gold" href="' +
              esc(href) +
              '" target="_blank" rel="noopener">Buy on Selar</a>'
            : "") +
          "</div></article>"
        );
      })
      .join("");
  }

  fetch("content/settings.json", { cache: "no-cache" })
    .then(function (res) {
      return res.ok ? res.json() : {};
    })
    .then(applyContacts)
    .catch(function () {});

  fetch("content/shop.json", { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("shop");
      return res.json();
    })
    .then(renderRecommended)
    .catch(function () {
      renderRecommended(null);
    });
})();
