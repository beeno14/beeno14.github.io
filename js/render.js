(function () {
  "use strict";

  var site = window.SITE;
  var app = document.getElementById("app");

  if (!app) return;
  if (!site || typeof site !== "object") {
    console.error("Personal site: content/site.js did not set window.SITE.");
    return;
  }

  var sections = [
    { key: "experience", id: "experience", label: "Experience" },
    { key: "research", id: "research", label: "Research" },
    { key: "projects", id: "projects", label: "Projects" },
    { key: "tutoring", id: "tutoring", label: "Tutoring" },
    { key: "activities", id: "activities", label: "Activities" },
  ];

  var reservedIds = [
    "about",
    "education",
    "now",
    "experience",
    "research",
    "projects",
    "tutoring",
    "activities",
    "skills",
    "awards",
    "contact",
  ];
  var usedIds = new Set(reservedIds);

  try {
    app.replaceChildren(buildPage());
    var description = text(site.blurb);
    if (description) {
      setMeta("description", description);
      setMeta("og:description", description, true);
    }
    var title = site.preferredName
      ? text(site.name) + " (" + text(site.preferredName) + ")"
      : text(site.name);
    if (title) {
      document.title = title;
      setMeta("og:title", title, true);
    }
    spy(Array.prototype.map.call(document.querySelectorAll("[data-spy]"), function (node) {
      return node.id;
    }));
  } catch (error) {
    console.error(error);
  }

  function buildPage() {
    var page = el("div", "page");
    page.append(buildHeader(), buildLayout(), buildFooter());
    return page;
  }

  function buildHeader() {
    var header = el("header", "top");
    var inner = el("div", "shell top-inner");
    var identity = el("div", "title-block");
    var name = textEl("h1", "name", site.name);
    var preferred = textEl("p", "preferred", site.preferredName);
    var subtitle = [site.role, site.affiliation].map(text).filter(Boolean).join(" · ");
    var affiliation = textEl("p", "affiliation", subtitle);
    var location = textEl("p", "location", site.location);
    [name, preferred, affiliation, location].forEach(function (node) {
      if (node) identity.append(node);
    });
    inner.append(identity);
    if (isLocalAsset(site.portrait)) {
      var photo = document.createElement("img");
      photo.className = "portrait";
      photo.src = text(site.portrait) + "?v=" + Date.now();
      photo.alt = text(site.name) ? "Portrait of " + text(site.name) : "Profile photo";
      inner.append(photo);
    }
    header.append(inner);
    return header;
  }

  function buildLayout() {
    var layout = el("div", "shell layout");
    var navItems = [];
    var featured = [];
    var main = el("main", "content");
    main.id = "content";

    if (text(site.blurb) || cleanList(site.focus).length) main.append(buildLede());
    var contactSection = buildContactSection();
    if (contactSection) main.append(contactSection);

    var education = visibleItems(site.education);
    var educationBlock = education.length
      ? buildEntrySection("education", "Education", education, featured, null)
      : null;

    var built = [];
    sections.forEach(function (section) {
      var items = visibleItems(site[section.key]);
      if (!items.length) return;
      built.push(buildEntrySection(section.id, section.label, items, featured, section.label));
    });

    if (featured.length) main.append(buildNow(featured));
    if (educationBlock) main.append(educationBlock);
    built.forEach(function (block) {
      main.append(block);
    });

    var skillGroups = visibleSkillGroups(site.skills);
    if (skillGroups.length) main.append(buildSkills(skillGroups));
    var awards = visibleAwards(site.awards);
    if (awards.length) main.append(buildAwards(awards));

    main.querySelectorAll("[data-spy]").forEach(function (node) {
      navItems.push({ id: node.id, label: node.getAttribute("data-label") });
    });

    layout.append(buildSide(navItems), main);
    return layout;
  }

  function buildSide(navItems) {
    var side = el("aside", "side");
    var nav = el("nav", "nav");
    nav.setAttribute("aria-label", "Sections");
    navItems.forEach(function (item) {
      var link = el("a", null, item.label);
      link.href = "#" + item.id;
      nav.append(link);
    });
    side.append(nav);

    var updated = text(site.updated);
    if (updated) {
      var meta = el("div", "side-contact");
      meta.append(el("p", "updated", "Updated " + updated));
      side.append(meta);
    }
    return side;
  }

  function buildLede() {
    var lede = el("div", "lede");
    lede.id = "about";
    lede.setAttribute("data-spy", "");
    lede.setAttribute("data-label", "About");
    lede.append(el("h2", "section-title", "About"));
    var blurb = textEl("p", "blurb", site.blurb);
    if (blurb) lede.append(blurb);
    var focus = cleanList(site.focus);
    if (focus.length) {
      var list = el("ul", "focus");
      focus.forEach(function (item) {
        list.append(el("li", null, item));
      });
      lede.append(list);
    }
    return lede;
  }

  function buildNow(featured) {
    var section = el("section", "block");
    section.id = "now";
    section.setAttribute("data-spy", "");
    section.setAttribute("data-label", "Now");
    section.append(el("h2", "section-title", "Now"));
    var list = el("div", "now-list");
    featured.forEach(function (item) {
      var link = el("a", "now-item");
      link.href = "#" + item.slug;
      var go = el("span", "now-go", "View");
      go.setAttribute("aria-hidden", "true");
      link.append(el("span", "now-kicker", item.label), el("span", "now-text", item.text), go);
      list.append(link);
    });
    section.append(list);
    return section;
  }

  function buildEntrySection(id, label, items, featured, featureLabel) {
    var section = el("section", "block");
    section.id = id;
    section.setAttribute("data-spy", "");
    section.setAttribute("data-label", label);
    section.append(el("h2", "section-title", label));
    var list = el("div", "entries");
    items.forEach(function (item) {
      var rendered = renderEntry(item);
      list.append(rendered.article);
      if (featureLabel && rendered.summary) {
        featured.push({
          label: featureLabel,
          text: rendered.summary,
          slug: rendered.slug,
        });
      }
    });
    section.append(list);
    return section;
  }

  function renderEntry(item) {
    var slug = uniqueSlug(item.slug || item.title);
    var article = el("article", "entry");
    article.id = slug;

    var meta = el("div", "entry-meta");
    var dates = textEl("p", "dates", item.dates);
    if (dates) meta.append(dates);
    if (item.current) meta.append(el("p", "current", "Current"));
    article.append(meta);

    var body = el("div", "entry-body");
    body.append(el("h3", "entry-title", text(item.title)));
    var byline = [item.role, item.org].map(text).filter(Boolean).join(" · ");
    appendIf(body, textEl("p", "byline", byline));
    appendIf(body, textEl("p", "org-detail", item.orgDetail));

    var bullets = cleanList(item.bullets);
    if (bullets.length) {
      var list = el("ul", "bullets");
      bullets.forEach(function (bullet) {
        list.append(el("li", null, bullet));
      });
      body.append(list);
    }

    var links = renderLinks(item.links);
    if (links) body.append(links);

    var tags = cleanList(item.tags);
    if (tags.length) {
      var tagList = el("ul", "tags");
      tags.forEach(function (tag) {
        tagList.append(el("li", null, tag));
      });
      body.append(tagList);
    }

    article.append(body);
    return { article: article, slug: slug, summary: text(item.summary) };
  }

  function buildSkills(groups) {
    var section = el("section", "block");
    section.id = "skills";
    section.setAttribute("data-spy", "");
    section.setAttribute("data-label", "Skills");
    section.append(el("h2", "section-title", "Skills"));
    groups.forEach(function (group) {
      var block = el("div", "skill-group");
      block.append(el("h3", null, group.group));
      block.append(el("p", null, group.items.join(", ")));
      section.append(block);
    });
    return section;
  }

  function buildAwards(awards) {
    var section = el("section", "block");
    section.id = "awards";
    section.setAttribute("data-spy", "");
    section.setAttribute("data-label", "Awards");
    section.append(el("h2", "section-title", "Awards"));
    var list = el("div", "awards");
    awards.forEach(function (award) {
      var row = el("article", "award");
      var copy = el("div", null);
      copy.append(el("h3", null, text(award.title)));
      appendIf(copy, textEl("p", null, award.detail));
      row.append(copy);
      appendIf(row, textEl("p", "dates", award.dates));
      list.append(row);
    });
    section.append(list);
    return section;
  }

  function buildFooter() {
    var footer = el("footer", "colophon");
    var inner = el("div", "shell");
    var parts = [site.name, site.affiliation].map(text).filter(Boolean);
    inner.append(el("p", null, parts.join(" · ")));
    footer.append(inner);
    return footer;
  }

  function buildContactSection() {
    var lines = buildContact("contact-list");
    if (!lines.childNodes.length) return null;
    var section = el("section", "block");
    section.id = "contact";
    section.setAttribute("data-spy", "");
    section.setAttribute("data-label", "Contact");
    section.append(el("h2", "section-title", "Contact"));
    section.append(lines);
    return section;
  }

  function buildContact(className) {
    var contact = el("div", className);
    if (isEmail(site.email)) {
      var mail = el("a", null, text(site.email));
      mail.href = "mailto:" + text(site.email);
      contact.append(contactLine("Email", mail));
    }
    if (isHttp(site.linkedin)) contact.append(contactLine("LinkedIn", externalLink(text(site.linkedin), site.linkedin)));
    if (isHttp(site.github)) contact.append(contactLine("GitHub", externalLink(text(site.github), site.github)));
    return contact;
  }

  function renderLinks(links) {
    if (!Array.isArray(links)) return null;
    var row = el("p", "entry-links");
    links.forEach(function (link) {
      if (!link || !isHttp(link.url) || !text(link.label)) return;
      row.append(externalLink(text(link.label), text(link.url)));
    });
    return row.childNodes.length ? row : null;
  }

  function contactLine(label, link) {
    var row = el("div", "contact-line");
    row.append(el("span", "contact-label", label + ": "));
    row.append(link);
    return row;
  }

  function externalLink(label, url) {
    var link = el("a", "text-link", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", label + " (opens in a new tab)");
    return link;
  }

  function visibleItems(items) {
    if (!Array.isArray(items)) return [];
    return items.filter(function (item) {
      return item && !item.hidden && text(item.title);
    });
  }

  function visibleSkillGroups(groups) {
    if (!Array.isArray(groups)) return [];
    return groups
      .map(function (group) {
        return {
          group: text(group && group.group),
          items: cleanList(group && group.items),
        };
      })
      .filter(function (group) {
        return group.group && group.items.length;
      });
  }

  function visibleAwards(awards) {
    if (!Array.isArray(awards)) return [];
    return awards.filter(function (award) {
      return award && !award.hidden && text(award.title);
    });
  }

  function uniqueSlug(value) {
    var base = slugify(value);
    var slug = base;
    var n = 2;
    while (usedIds.has(slug)) {
      slug = base + "-" + n;
      n += 1;
    }
    usedIds.add(slug);
    return slug;
  }

  function slugify(value) {
    var slug = text(value)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return slug || "item";
  }

  function spy(ids) {
    var links = new Map();
    ids.forEach(function (id) {
      var link = document.querySelector('nav a[href="#' + id + '"]');
      if (link) links.set(id, link);
    });
    if (!links.size) return;

    function update() {
      var line = Math.max(96, window.innerHeight * 0.28);
      var atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      var current = atBottom ? ids[ids.length - 1] : ids[0];
      if (!atBottom) {
        ids.forEach(function (id) {
          var node = document.getElementById(id);
          if (!node) return;
          if (node.getBoundingClientRect().top <= line) current = id;
        });
      }
      links.forEach(function (link) {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
      var active = links.get(current);
      if (!active) return;
      active.classList.add("is-active");
      active.setAttribute("aria-current", "true");
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
  }

  function setMeta(name, content, property) {
    var selector = property ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]';
    var node = document.querySelector(selector);
    if (node) node.setAttribute("content", content);
  }

  function appendIf(parent, node) {
    if (node) parent.append(node);
  }

  function textEl(tag, className, value) {
    var content = text(value);
    if (!content) return null;
    return el(tag, className, content);
  }

  function cleanList(value) {
    if (!Array.isArray(value)) return [];
    return value.map(text).filter(Boolean);
  }

  function text(value) {
    return String(value == null ? "" : value).trim();
  }

  function isHttp(value) {
    return /^https:\/\/\S+$/i.test(text(value));
  }

  function isLocalAsset(value) {
    var path = text(value);
    return /^(?!\/\/)[\w./-]+$/.test(path);
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(value));
  }

  function el(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }
})();
