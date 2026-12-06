"use strict";

var REQUIRED_FIELDS = [
  "id",
  "title",
  "category",
  "summary",
  "description",
  "tools",
  "problem",
  "approach",
  "built",
  "outcome",
  "demonstrates",
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function paragraphs(text) {
  return String(text)
    .split(/\n\s*\n/)
    .map(function (part) {
      return part.trim();
    })
    .filter(Boolean)
    .map(function (part) {
      return "<p>" + escapeHtml(part) + "</p>";
    })
    .join("");
}

function initials(name) {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(function (part) {
      return part.charAt(0).toUpperCase();
    })
    .join("");
}

function fillTemplate(template) {
  return String(template).split("{name}").join(SITE.name);
}

function applySite() {
  document.querySelectorAll("[data-field='name']").forEach(function (el) {
    el.textContent = SITE.name;
  });
  document.querySelectorAll("[data-field='initials']").forEach(function (el) {
    el.textContent = initials(SITE.name);
  });
  document.querySelectorAll("[data-field='tagline']").forEach(function (el) {
    el.textContent = SITE.tagline;
  });
  document.querySelectorAll("[data-field='email']").forEach(function (el) {
    el.textContent = SITE.email;
  });
  document.querySelectorAll("[data-field='linkedin-label']").forEach(function (el) {
    el.textContent = SITE.linkedinLabel;
  });
  document.querySelectorAll("[data-email-link]").forEach(function (el) {
    el.setAttribute("href", "mailto:" + SITE.email);
  });
  document.querySelectorAll("[data-linkedin-link]").forEach(function (el) {
    el.setAttribute("href", SITE.linkedinUrl);
  });

  var titleEl = document.querySelector("title");
  if (titleEl && titleEl.dataset.titleTemplate) {
    document.title = fillTemplate(titleEl.dataset.titleTemplate);
  }

  var description = document.querySelector('meta[name="description"]');
  if (description && description.dataset.template) {
    description.setAttribute("content", fillTemplate(description.dataset.template));
  }

  var form = document.querySelector("#contact-form");
  if (form) {
    form.setAttribute("action", "mailto:" + SITE.email);
  }
}

function syncSocialMeta() {
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDescription = document.querySelector('meta[property="og:description"]');
  var description = document.querySelector('meta[name="description"]');
  if (ogTitle) ogTitle.setAttribute("content", document.title);
  if (ogDescription && description) {
    ogDescription.setAttribute("content", description.getAttribute("content"));
  }
}

function initNav() {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav-links");
  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    nav.classList.toggle("is-open", !open);
    toggle.setAttribute("aria-expanded", open ? "false" : "true");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  var mobileQuery = window.matchMedia("(max-width: 760px)");
  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", function (event) {
      if (!event.matches) closeMenu();
    });
  }
}

function initYear() {
  var year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function projectUrl(id) {
  return "project.html?id=" + encodeURIComponent(id);
}

function validProjects() {
  if (typeof PROJECTS === "undefined" || typeof CATEGORIES === "undefined") {
    return [];
  }

  var seen = Object.create(null);
  return PROJECTS.filter(function (project) {
    if (!project || typeof project !== "object") {
      console.warn("Skipping a project entry that is not an object.");
      return false;
    }
    var missing = REQUIRED_FIELDS.filter(function (field) {
      if (field === "tools") return !Array.isArray(project.tools) || !project.tools.length;
      return !project[field];
    });
    if (missing.length) {
      console.warn("Skipping a project. Missing: " + missing.join(", "));
      return false;
    }
    if (!/^[a-z0-9-]+$/.test(project.id)) {
      console.warn('Project id "' + project.id + '" should use lowercase letters, numbers, and hyphens.');
    }
    if (CATEGORIES.indexOf(project.category) === -1) {
      console.warn(
        'Project "' + project.id + '" has category "' + project.category + '". Use one of: ' + CATEGORIES.join(", ")
      );
    }
    if (seen[project.id]) {
      console.warn('Duplicate project id: "' + project.id + '"');
    }
    seen[project.id] = true;
    return true;
  });
}

function chipsHtml(tools) {
  if (!tools || !tools.length) return "";
  return (
    '<ul class="chips">' +
    tools
      .map(function (tool) {
        return '<li class="chip">' + escapeHtml(tool) + "</li>";
      })
      .join("") +
    "</ul>"
  );
}

function cardHtml(project) {
  return (
    '<article class="card">' +
    '<p class="card-kicker">' +
    escapeHtml(project.category) +
    "</p>" +
    "<h3>" +
    escapeHtml(project.title) +
    "</h3>" +
    '<p class="card-copy">' +
    escapeHtml(project.description) +
    "</p>" +
    chipsHtml(project.tools) +
    '<a class="text-link" href="' +
    projectUrl(project.id) +
    '">Case study <span aria-hidden="true">→</span></a>' +
    "</article>"
  );
}

function initProjects() {
  var grid = document.querySelector("#project-grid");
  var filters = document.querySelector("#filters");
  if (!grid || !filters) return;

  var projects = validProjects();
  var status = document.querySelector("#filter-status");
  var usedCategories = {};
  projects.forEach(function (project) {
    usedCategories[project.category] = true;
  });
  var categoryCount = 0;
  filters.querySelectorAll("button[data-filter]").forEach(function (button) {
    var name = button.getAttribute("data-filter");
    if (name === "All") return;
    if (!usedCategories[name]) {
      button.hidden = true;
      return;
    }
    categoryCount += 1;
  });
  if (categoryCount < 2) filters.hidden = true;

  function render(filter, announce) {
    var list =
      filter === "All"
        ? projects
        : projects.filter(function (project) {
            return project.category === filter;
          });

    grid.innerHTML = list.length
      ? list.map(cardHtml).join("")
      : '<p class="empty-note">Nothing in this category yet.</p>';

    if (announce && status) {
      var noun = list.length === 1 ? "project" : "projects";
      status.textContent =
        filter === "All"
          ? "Showing " + list.length + " " + noun + "."
          : "Showing " + list.length + " " + filter + " " + noun + ".";
    }
  }

  filters.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-filter]");
    if (!button || !filters.contains(button)) return;

    filters.querySelectorAll("button[data-filter]").forEach(function (item) {
      var active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", active ? "true" : "false");
    });
    render(button.getAttribute("data-filter"), true);
  });

  render("All", false);
}

function pagerLink(project, label, className) {
  if (!project) return "";
  return (
    '<a class="' +
    className +
    '" href="' +
    projectUrl(project.id) +
    '"><span>' +
    label +
    "</span>" +
    escapeHtml(project.title) +
    "</a>"
  );
}

function renderCaseStudy(root, projects) {
  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");

  if (!id) {
    document.title = "Case studies — " + SITE.name;
    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", "Case studies by " + SITE.name + ".");
    }
    root.innerHTML =
      '<div class="case">' +
      '<p><a class="back-link" href="index.html#projects">← All projects</a></p>' +
      "<h1>Case studies</h1>" +
      '<ul class="study-index">' +
      projects
        .map(function (project) {
          return (
            "<li><a href=\"" +
            projectUrl(project.id) +
            '"><span class="card-kicker">' +
            escapeHtml(project.category) +
            "</span><strong>" +
            escapeHtml(project.title) +
            "</strong></a></li>"
          );
        })
        .join("") +
      "</ul></div>";
    return;
  }

  var index = projects.findIndex(function (project) {
    return project.id === id;
  });
  var project = projects[index];

  if (!project) {
    document.title = "Project not found — " + SITE.name;
    root.innerHTML =
      '<div class="case">' +
      '<p><a class="back-link" href="index.html#projects">← All projects</a></p>' +
      "<h1>Project not found</h1>" +
      '<p class="lede">That case study is not in the list. The link may be old, or the id may have changed.</p>' +
      '<p class="case-actions"><a class="btn btn-primary" href="index.html#projects">View projects</a></p>' +
      "</div>";
    return;
  }

  document.title = project.title + " — " + SITE.name;
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", project.summary);

  var number = String(index + 1).padStart(2, "0");
  var total = String(projects.length).padStart(2, "0");
  var points = Array.isArray(project.builtPoints)
    ? '<ul class="built-list">' +
      project.builtPoints
        .map(function (point) {
          return "<li>" + escapeHtml(point) + "</li>";
        })
        .join("") +
      "</ul>"
    : "";

  var previous = projects[index - 1];
  var following = projects[index + 1];
  var pager = "";
  if (previous || following) {
    pager =
      '<nav class="case-pager" aria-label="More projects">' +
      pagerLink(previous, "Previous", "prev") +
      pagerLink(following, "Next", "next") +
      "</nav>";
  }

  root.innerHTML =
    '<article class="case">' +
    '<p><a class="back-link" href="index.html#projects">← All projects</a></p>' +
    '<p class="kicker">' +
    escapeHtml(project.category) +
    " · " +
    number +
    " / " +
    total +
    "</p>" +
    "<h1>" +
    escapeHtml(project.title) +
    "</h1>" +
    '<p class="lede">' +
    escapeHtml(project.summary) +
    "</p>" +
    chipsHtml(project.tools) +
    '<section class="case-block"><h2><span class="num">01</span> Problem</h2><div class="body">' +
    paragraphs(project.problem) +
    "</div></section>" +
    '<section class="case-block"><h2><span class="num">02</span> Approach</h2><div class="body">' +
    paragraphs(project.approach) +
    "</div></section>" +
    '<section class="case-block"><h2><span class="num">03</span> What I Did</h2><div class="body">' +
    paragraphs(project.built) +
    points +
    "</div></section>" +
    '<section class="case-block"><h2><span class="num">04</span> Outcome</h2><div class="body">' +
    paragraphs(project.outcome) +
    '<div class="demonstrate"><h3>What it demonstrates</h3>' +
    paragraphs(project.demonstrates) +
    "</div></div></section>" +
    pager +
    "</article>";
}

function initCaseStudy() {
  var root = document.querySelector("#case-study");
  if (!root) return;
  if (typeof SITE === "undefined" || typeof PROJECTS === "undefined") {
    root.innerHTML =
      '<div class="case"><h1>Project data did not load</h1><p class="lede">Check that js/site.js and js/projects.js are available.</p></div>';
    return;
  }
  renderCaseStudy(root, validProjects());
}

function initContactForm() {
  var form = document.querySelector("#contact-form");
  if (!form || typeof SITE === "undefined") return;
  var status = document.querySelector("#form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var email = String(data.get("email") || "").trim();
    var message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      if (status) status.textContent = "Add your name, email, and a short message.";
      return;
    }

    var subject = encodeURIComponent("Project inquiry from " + name);
    var body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
    window.location.href = "mailto:" + SITE.email + "?subject=" + subject + "&body=" + body;

    if (status) {
      status.textContent =
        "Your email app should open with this message addressed to " +
        SITE.email +
        ". If it does not, copy that address and send it directly.";
    }
  });
}

if (typeof SITE === "undefined") {
  console.error("js/site.js did not load. The portfolio name and contact details stay on their HTML fallbacks.");
} else {
  applySite();
}

initNav();
initYear();
initProjects();
initCaseStudy();
initContactForm();
syncSocialMeta();
