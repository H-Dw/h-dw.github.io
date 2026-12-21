/* ===========================================================================
   site.js
   Renders the page from contents/site.<lang>.yml. Nothing here needs editing
   to change what the site says — edit the YAML.
   =========================================================================== */

(function () {
  "use strict";

  var LANGS = ["en", "zh"];
  var state = { lang: "zh" };

  /* ── helpers ───────────────────────────────────────────────────────── */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* inline markdown only: **bold**, *em*, `code`, [text](url) */
  if (window.marked && window.marked.use) {
    window.marked.use({ mangle: false, headerIds: false });
  }

  function md(s) {
    if (s == null) return "";
    if (window.marked && window.marked.parseInline) {
      return window.marked.parseInline(String(s).trim());
    }
    return esc(s);
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content;
  }

  var ICONS = {
    mail: '<path d="M2 5h20v14H2z"/><path d="m2.6 6 9.4 6.6L21.4 6"/>',
    doc: '<path d="M6 2.5h8l4.5 4.5v14.5H6z"/><path d="M14 2.5V7h4.5"/><path d="M9 12.5h6M9 16h6"/>',
    github:
      '<path fill="currentColor" stroke="none" d="M12 .5C5.73.5.9 5.33.9 11.6c0 4.9 3.18 9.06 7.6 10.53.56.1.76-.24.76-.53 0-.26-.01-1.13-.02-2.05-3.09.67-3.74-1.31-3.74-1.31-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.67.08-.67 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.24.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.43-2.21 1.14-2.99-.11-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.5 10.5 0 0 1 5.56 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.22 2.66.11 2.94.71.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.03.76 2.08 0 1.5-.01 2.71-.01 3.08 0 .29.2.64.77.53 4.41-1.48 7.59-5.63 7.59-10.53C23.1 5.33 18.27.5 12 .5Z"/>',
  };

  function icon(name) {
    var d = ICONS[name] || ICONS.link;
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + d + "</svg>"
    );
  }

  /* ── renderers ─────────────────────────────────────────────────────── */

  function bindSimple(data) {
    document.querySelectorAll("[data-bind]").forEach(function (node) {
      var v = get(data, node.getAttribute("data-bind"));
      node.textContent = v == null ? "" : String(v).trim();
    });
    document.querySelectorAll("[data-bind-md]").forEach(function (node) {
      node.innerHTML = md(get(data, node.getAttribute("data-bind-md")));
    });
    document.querySelectorAll("[data-bind-aria-label]").forEach(function (node) {
      var v = get(data, node.getAttribute("data-bind-aria-label"));
      node.setAttribute("aria-label", v == null ? "" : String(v).trim());
    });
  }

  function renderActions(actions) {
    var host = document.getElementById("hero-actions");
    host.innerHTML = "";
    (actions || []).forEach(function (a) {
      if (!a.href) return; // an empty url means "not set up yet" — stay hidden
      var cls = "act" + (a.primary ? " act-primary" : "");
      var ext = /^https?:/.test(a.href) ? ' target="_blank" rel="noopener"' : "";
      host.appendChild(
        el('<a class="' + cls + '" href="' + esc(a.href) + '"' + ext + ">" +
          icon(a.icon) + "<span>" + esc(a.text) + "</span></a>")
      );
    });
  }

  function renderTracks(research) {
    document.getElementById("tracks").innerHTML = research.tracks.map(function (track) {
      var items = track.stages.map(function (work) {
        return '<article class="work" id="p-' + esc(work.id) + '">' +
          '<h5>' + esc(work.name) + '</h5>' +
          '<p>' + esc(work.goal) + '</p></article>';
      }).join("");
      return '<section class="track track--' + esc(track.id) + '" id="track-' + esc(track.id) + '">' +
        '<h4><span aria-hidden="true">' + esc(track.numeral) + '</span>' + esc(track.label) +
        '</h4>' + items + '</section>';
    }).join("");
  }

  function renderProjects(projects) {
    document.getElementById("project-cases").innerHTML = projects.items.map(function (project) {
      var img = project.image;
      return '<article class="product" id="project-' + esc(project.id) + '">' +
        '<header class="product-title"><h3>' + esc(project.name) + '</h3>' +
          (project.award ? '<span>' + esc(project.award) + '</span>' : '') +
        '</header><span>' + esc(project.badge) + '</span>' +
        '<p>' + esc(project.summary) + '</p>' +
        '<a class="preview" href="' + esc(img.src) + '" target="_blank" rel="noopener" aria-haspopup="dialog" aria-label="' +
          esc(projects.expand + " · " + project.name) + '">' +
          '<img src="' + esc(img.src) + '" width="' + esc(img.width) + '" height="' +
          esc(img.height) + '" loading="lazy" alt="' + esc(img.alt) + '">' +
          '<span class="preview-action">' + esc(projects.expand) +
          ' <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
          '<circle cx="8" cy="8" r="6"/><path d="M12.5 12.5 18 18M5 8h6M8 5v6"/></svg></span></a></article>';
    }).join("");
  }

  function renderPubs(pubs) {
    function list(items) {
      return '<ol class="publist">' + items.map(function (paper) {
        var href = paper.doi ? "https://doi.org/" + paper.doi : paper.url;
        var label = paper.doi ? "DOI" : paper.link_label || pubs.link_label;
        var title = md(paper.title);
        if (href) {
          title = '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + title +
            ' <span class="paper-link">' + esc(label) + ' ↗</span></a>';
        }
        return '<li><div><h3>' + title + '</h3><p>' + esc(paper.venue) +
          ' <span class="separator">·</span> ' + md(paper.authors) + '</p></div></li>';
      }).join("") + '</ol>';
    }
    document.getElementById("submissions").innerHTML = pubs.submissions.map(function (item) {
      return '<li><strong>' + esc(item.topic) + '</strong><span>' + esc(item.venue) +
        ' <span class="submission-status">· ' + esc(item.status) + '</span></span></li>';
    }).join("");
    document.getElementById("pubs").innerHTML = list(pubs.items);
  }

  function renderPositions(list) {
    document.getElementById("positions").innerHTML = list.map(function (p) {
      var tag = p.designation ? '<span class="school-tag">' + esc(p.designation) + '</span>' : '';
      var ranking = p.ranking ? ' <span class="qs-rank">' + esc(p.ranking) + '</span>' : '';
      return '<article class="pos"><div class="pos-period">' + esc(p.period) + '</div>' +
        '<div class="pos-logo"><img src="' + esc(p.logo_image) + '" alt=""></div>' +
        '<div class="pos-identity"><h3 class="pos-org">' + esc(p.org) + tag + '</h3>' +
        '<p class="pos-unit">' + esc(p.unit) + '</p></div>' +
        '<div class="pos-details"><p class="pos-role">' + esc(p.role) + ranking + '</p>' +
        (p.focus ? '<p class="pos-focus">' + esc(p.focus) + '</p>' : '') +
        '</div></article>';
    }).join("");
  }

  function renderAwards(awards) {
    document.getElementById("awards").innerHTML = awards.items.map(function (award) {
      return '<li><strong>' + esc(award.text) + '</strong><span>' + esc(award.org) + '</span></li>';
    }).join("");
  }

  function renderMisc(data) {
    document.title = data.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", String(data.meta.description).trim());

    var portrait = document.getElementById("portrait");
    if (portrait) portrait.alt = String(data.hero.portrait_alt || data.hero.name).trim();

    var mail = document.getElementById("contact-mail");
    mail.href = "mailto:" + data.contact.email;
    mail.innerHTML = '<span class="contact-mail-icon">' + icon("mail") +
      '</span><span class="contact-mail-label">' +
      esc(data.contact.email_label || "Email") + '</span><span class="contact-mail-address">' +
      esc(data.contact.email) + "</span>";

    document.getElementById("footer-copy").textContent =
      "© " + data.hero.name + " " + new Date().getFullYear();

    var toggle = document.getElementById("lang-toggle");
    toggle.setAttribute("aria-label", String(data.meta.switch_hint).trim());
    toggle.setAttribute("title", String(data.meta.switch_hint).trim());

    var navLabel = state.lang === "zh" ? "页面导航" : "Page navigation";
    document.querySelectorAll(".topnav, .mobile-nav").forEach(function (nav) {
      nav.setAttribute("aria-label", navLabel);
    });

    var menuToggle = document.getElementById("nav-toggle");
    var menuText = state.lang === "zh" ? "目录" : "Menu";
    menuToggle.querySelector(".nav-toggle-label").textContent = menuText;
    menuToggle.setAttribute("aria-label", menuText);
    menuToggle.setAttribute("title", menuText);
  }

  /* ── boot ──────────────────────────────────────────────────────────── */

  function render(data) {
    data.brand = data.hero.name;
    bindSimple(data);
    renderActions(data.hero.actions);
    renderTracks(data.research);
    renderProjects(data.projects);
    document.getElementById("demo-zoom").dataset.zoom = data.projects.zoom;
    document.getElementById("demo-zoom").dataset.fit = data.projects.fit;
    renderPubs(data.publications);
    renderPositions(data.background.positions);
    renderAwards(data.awards);
    renderMisc(data);
    highlightSection();
  }

  function load(lang) {
    return fetch("contents/site." + lang + ".yml?v=20261221-7", { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then(function (text) {
        return window.jsyaml.load(text);
      });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "zh";
    return load(lang).then(function (data) {
      state.lang = lang;
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
      document.documentElement.setAttribute("data-lang", lang);
      render(data);
    }).catch(function (err) {
      console.error("Could not load contents/site." + lang + ".yml", err);
    });
  }

  // Update both menus from the same scroll position, including the start
  // of the page (no active section) and the short contact section at the end.
  var links = Array.from(document.querySelectorAll(".topnav a, .mobile-nav a"));
  var sections = Array.from(document.querySelectorAll(".topnav a"), function (link) {
    return document.querySelector(link.hash);
  });
  var activeId = "";

  function highlightSection() {
    var id = "";
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      id = "contact";
    } else {
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) id = section.id;
      });
    }
    if (id === activeId) return;
    activeId = id;
    links.forEach(function (link) {
      var current = link.hash === "#" + id;
      link.classList.toggle("is-active", current);
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function setMenu(open, restoreFocus) {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-nav");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    menu.hidden = !open;
    document.getElementById("topbar").classList.toggle("menu-open", open);
    if (!open && restoreFocus) toggle.focus();
  }

  function init() {
    setLang(new URLSearchParams(location.search).get("lang"));

    var lightbox = document.getElementById("demo-lightbox");
    var viewport = lightbox.querySelector(".demo-viewport");
    var full = document.getElementById("demo-lightbox-image");
    var zoom = document.getElementById("demo-zoom");
    var opener;

    function setZoom(active, x, y) {
      viewport.classList.toggle("actual-size", active);
      zoom.textContent = active ? zoom.dataset.fit : zoom.dataset.zoom;
      zoom.setAttribute("aria-pressed", String(active));
      viewport.scrollLeft = active ? x * full.clientWidth - viewport.clientWidth / 2 : 0;
      viewport.scrollTop = active ? y * full.clientHeight - viewport.clientHeight / 2 : 0;
    }

    document.getElementById("project-cases").addEventListener("click", function (event) {
      var link = event.target.closest(".preview");
      // Keep the image link functional for older browsers and new tabs.
      if (!link || !lightbox.showModal || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      full.src = link.href;
      full.alt = link.querySelector("img").alt;
      document.getElementById("demo-lightbox-caption").textContent =
        link.closest("article").querySelector("h3").textContent;
      lightbox.showModal();
      setZoom(false);
    });
    zoom.addEventListener("click", function () {
      setZoom(!viewport.classList.contains("actual-size"), 0.5, 0.5);
    });
    full.addEventListener("click", function (event) {
      var bounds = full.getBoundingClientRect();
      setZoom(!viewport.classList.contains("actual-size"),
        (event.clientX - bounds.left) / bounds.width,
        (event.clientY - bounds.top) / bounds.height);
    });
    document.getElementById("demo-lightbox-close").addEventListener("click", function () {
      lightbox.close();
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", function () {
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });

    document.getElementById("lang-toggle").addEventListener("click", function () {
      setMenu(false, false);
      var lang = state.lang === "en" ? "zh" : "en";
      var url = new URL(location.href);
      if (lang === "en") url.searchParams.set("lang", lang);
      else url.searchParams.delete("lang");
      history.replaceState(null, "", url);
      setLang(lang);
    });

    document.getElementById("nav-toggle").addEventListener("click", function () {
      var open = this.getAttribute("aria-expanded") !== "true";
      setMenu(open, false);
      if (open) {
        var firstLink = document.querySelector("#mobile-nav a");
        if (firstLink) firstLink.focus();
      }
    });

    document.querySelectorAll("#mobile-nav a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false, false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" &&
          document.getElementById("nav-toggle").getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setMenu(false, false);
      highlightSection();
    }, { passive: true });

    var bar = document.getElementById("topbar");
    var onScroll = function () {
      bar.classList.toggle("is-scrolled", window.scrollY > 8);
      highlightSection();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (window.initProteinDenoise) {
      window.initProteinDenoise(document.getElementById("protein-denoise-canvas"));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
