(() => {
  "use strict";

  const data = window.HOMEPAGE;
  const profile = data.profile;
  const $ = (selector) => document.querySelector(selector);
  const text = (value, fallback = "") => value?.trim() || fallback;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function icon(name) {
    const node = element("i");
    node.dataset.lucide = name;
    node.setAttribute("aria-hidden", "true");
    return node;
  }

  function safeUrl(value, allowEmail = false) {
    if (!value?.trim()) return "";
    try {
      const url = new URL(value, window.location.href);
      if (["https:", "http:"].includes(url.protocol)) return url.href;
      if (allowEmail && url.protocol === "mailto:") return url.href;
      if (url.protocol === "file:" && window.location.protocol === "file:") return url.href;
    } catch {
      return "";
    }
    return "";
  }

  function link(label, href, className = "") {
    const url = safeUrl(href, true);
    const node = element(url ? "a" : "span", className, label);
    if (url) {
      node.href = url;
      if (!url.startsWith("mailto:")) {
        node.target = "_blank";
        node.rel = "noopener noreferrer";
      }
    }
    return node;
  }

  const defaults = { name: "Your Name", nativeName: "[中文姓名]", position: "[身份 / 单位，待填写]" };
  document.querySelectorAll("[data-profile]").forEach((node) => {
    node.textContent = text(profile[node.dataset.profile], defaults[node.dataset.profile]);
  });
  document.title = `${text(profile.name, "Your Name")} - Homepage`;
  $("meta[name='description']").content = text(profile.description, "Personal academic homepage.");
  $("#copyright-year").textContent = new Date().getFullYear();

  const avatarUrl = safeUrl(profile.avatar);
  if (avatarUrl) {
    $("#avatar").src = avatarUrl;
    $("#avatar").alt = `${text(profile.name, "Your Name")} profile photo`;
  }
  $("#avatar").addEventListener("error", () => {
    $("#avatar").src = "assets/avatar-placeholder.png";
    $("#avatar").alt = "Profile photo placeholder";
  }, { once: true });

  const contacts = [
    { label: "Email", icon: "mail", key: "email", url: profile.email ? `mailto:${profile.email}` : "" },
    { label: "X", icon: "twitter", key: "x", url: profile.x },
    { label: "GitHub", icon: "github", key: "github", url: profile.github },
    { label: "Google Scholar", icon: "graduation-cap", key: "scholar", url: profile.scholar },
    { label: "DBLP", icon: "code-xml", key: "dblp", url: profile.dblp },
    { label: "ORCID", icon: "contact", key: "orcid", url: profile.orcid },
    { label: "Xiaohongshu", icon: "book", key: "xiaohongshu", url: profile.xiaohongshu },
  ];
  if (profile.cv) contacts.push({ label: "Curriculum Vitae", icon: "file-text", key: "cv", url: profile.cv });
  contacts.forEach((contact) => {
    if (!safeUrl(contact.url, true)) return;
    const row = element("li");
    const node = link(contact.label, contact.url, `profile-link contact-${contact.key}`);
    node.prepend(icon(contact.icon));
    row.append(node);
    $("#profile-links").append(row);
  });
  if (profile.wechat?.trim()) {
    const wechatRow = element("li");
    const wechat = element("button", "profile-link", "WeChat");
    wechat.prepend(icon("messages-square"));
    wechat.type = "button";
    wechat.title = `WeChat: ${profile.wechat}`;
    wechat.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.wechat);
        wechat.lastChild.textContent = " Copied!";
        window.setTimeout(() => { wechat.lastChild.textContent = " WeChat"; }, 1800);
      } catch {
        wechat.lastChild.textContent = ` ${profile.wechat}`;
      }
    });
    wechatRow.append(wechat);
    $("#profile-links").append(wechatRow);
  }

  data.about.forEach((paragraph) => {
    $("#biography").append(element("p", paragraph?.trim() ? "" : "placeholder", text(paragraph, "[个人简介，待填写]")));
  });
  data.interests.forEach((interest) => {
    const row = element("li");
    row.append(element("strong", "", text(interest, "[研究方向，待填写]")));
    $("#research-interests").append(row);
  });
  if (data.goal?.trim()) {
    $("#research-goal").textContent = data.goal;
    $("#research-goal").hidden = false;
  }
  if (data.note?.trim()) {
    $("#personal-note").textContent = data.note;
    $("#personal-note").hidden = false;
  }

  data.news.forEach((item) => {
    const row = element("li", "news-item");
    row.append(
      element("em", "news-date", text(item.date, "[YYYY.MM]")),
      document.createTextNode(": "),
      link(text(item.text, "[动态内容，待填写]"), item.url),
    );
    $("#news-list").append(row);
  });

  function renderExperience(items, selector, education) {
    items.forEach((item) => {
      const row = element("li");
      const paragraph = element("p");
      const heading = element("span", "experience-heading");
      heading.append(element("strong", "", text(item.dates, "[YYYY.MM - YYYY.MM]")), document.createTextNode(" | "));
      const title = education ? item.degree : item.organization;
      heading.append(link(text(title, education ? "[学位 / 专业，待填写]" : "[单位 / 实验室，待填写]"), item.url));
      paragraph.append(heading);
      const detail = education ? item.institution : item.role;
      if (detail?.trim()) paragraph.append(element("br"), element("span", "", detail));
      if (item.description?.trim()) paragraph.append(element("br"), element("span", "experience-description", item.description));
      row.append(paragraph);
      $(selector).append(row);
    });
  }
  renderExperience(data.education, "#education-list", true);
  renderExperience(data.experience, "#experience-list", false);

  document.querySelectorAll(".full-list").forEach((node) => {
    const replacement = link("Full List", profile.scholar, "full-list");
    if (!safeUrl(profile.scholar)) replacement.title = "待填写 Google Scholar 链接";
    node.replaceWith(replacement);
  });

  function renderPaper(item, list) {
    const row = element("li", "publication");
    const paragraph = element("p");
    const title = element("span", "publication-title");
    title.append(link(text(item.title, "[论文标题，待填写]"), item.paper));
    paragraph.append(title);
    if (item.authors?.trim()) {
      paragraph.append(element("br"), element("span", "publication-authors", item.authors));
    }
    const detailsLine = [item.venue, item.contribution, item.status].map((value) => text(value)).filter(Boolean).join(" · ");
    if (detailsLine) paragraph.append(element("br"), element("span", "publication-venue", detailsLine));
    const resources = element("span", "publication-resources");
    [
      { label: "Homepage", icon: "globe", url: item.project },
      { label: "GitHub", icon: "github", url: item.code },
      { label: "Paper", icon: "file-text", url: item.paper },
    ].forEach((resource) => {
      if (!safeUrl(resource.url)) return;
      const node = link(resource.label, resource.url);
      const resourceIcon = icon(resource.icon);
      if (resource.icon === "globe") resourceIcon.classList.add("project-icon");
      node.prepend(resourceIcon);
      resources.append(node);
    });
    if (resources.childElementCount) paragraph.append(resources);
    row.append(paragraph);
    for (const [key, label] of [["abstract", "Abstract"], ["bibtex", "BibTeX"]]) {
      if (!item[key]?.trim()) continue;
      const details = element("details");
      const content = element(key === "bibtex" ? "pre" : "p", "", item[key]);
      details.append(element("summary", "", label), content);
      row.append(details);
    }
    list.append(row);
  }

  const publicationYears = new Map();
  data.publications.forEach((item) => {
    if (item.type === "preprint") {
      renderPaper(item, $("#preprint-list"));
    } else if (item.type === "report") {
      renderPaper(item, $("#report-list"));
    } else {
      const year = text(item.year, "[Year]");
      if (!publicationYears.has(year)) publicationYears.set(year, []);
      publicationYears.get(year).push(item);
    }
  });
  [...publicationYears.entries()].sort(([a], [b]) => b.localeCompare(a, undefined, { numeric: true })).forEach(([year, papers]) => {
    const list = element("ul", "publication-list compact-section");
    $("#publication-list").append(element("h3", "", year), list);
    papers.forEach((paper) => renderPaper(paper, list));
  });

  const awardCategories = ["Grants", "Scholarships", "Competitions"];
  const additionalCategories = data.awards.map((item) => text(item.category, "Scholarships"));
  [...new Set([...awardCategories, ...additionalCategories])].forEach((category) => {
    const list = element("ul");
    data.awards.filter((item) => text(item.category, "Scholarships") === category).forEach((item) => {
      const row = element("li");
      row.append(
        document.createTextNode(`${text(item.year, "[YYYY]")}: `),
        link(text(item.title, "[荣誉 / 奖项，待填写]"), item.url),
      );
      if (item.organization?.trim()) row.append(document.createTextNode(` (${item.organization})`));
      list.append(row);
    });
    if (list.childElementCount) $("#awards-list").append(element("h3", "", category), list);
  });

  (data.talks || []).forEach((item) => {
    const row = element("li");
    row.append(
      element("em", "", text(item.date, "[YYYY.MM]")),
      document.createTextNode(": "),
      element("strong", "", text(item.title, "[报告标题，待填写]")),
      document.createTextNode(`, ${text(item.venue, "[活动 / 单位，待填写]")}`),
    );
    if (safeUrl(item.url)) row.append(document.createTextNode(", "), link("Link", item.url));
    $("#talks-list").append(row);
  });

  const serviceRoles = ["Journal Reviewer", "Senior Program Committee (SPC)", "Program Committee Member / Reviewer"];
  data.services.forEach((item, index) => {
    const list = element("ul");
    const row = element("li");
    row.append(element("span", "service-description", text(item.description, "[会议 / 期刊，待填写]")));
    list.append(row);
    $("#service-list").append(element("h3", "", text(item.role, serviceRoles[index] || "[学术服务，待填写]")), list);
  });

  const menuButton = $(".menu-toggle");
  const nav = $(".top-nav");
  const visibleLinks = $(".visible-links");
  const overflow = $("#overflow-navigation");
  for (const [section, list] of [
    ["news", "#news-list"],
    ["education", "#education-list"],
    ["experiences", "#experience-list"],
    ["selected-preprints", "#preprint-list"],
    ["tech-report", "#report-list"],
    ["publications", "#publication-list"],
    ["honors-awards", "#awards-list"],
    ["invited-talks", "#talks-list"],
    ["academic-services", "#service-list"],
  ]) {
    if ($(list).childElementCount) continue;
    document.getElementById(section).hidden = true;
    visibleLinks.querySelector(`a[href="#${section}"]`)?.parentElement.remove();
  }
  const navItems = [...visibleLinks.children];
  function closeMenu() {
    overflow.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.title = "Open navigation";
  }
  // Move only the links that do not fit into the reference-style overflow menu.
  function fitNavigation() {
    closeMenu();
    navItems.forEach((item) => visibleLinks.append(item));
    menuButton.hidden = true;
    if (!nav.clientWidth || visibleLinks.scrollWidth <= nav.clientWidth) return;
    menuButton.hidden = false;
    while (visibleLinks.scrollWidth > nav.clientWidth - menuButton.offsetWidth - 15 && visibleLinks.children.length > 1) {
      overflow.prepend(visibleLinks.lastElementChild);
    }
  }
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    overflow.hidden = !open;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuButton.title = open ? "Close navigation" : "Open navigation";
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".top-nav")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  window.addEventListener("resize", fitNavigation);
  window.addEventListener("load", fitNavigation);
  if (window.lucide) window.lucide.createIcons();
  fitNavigation();
})();
