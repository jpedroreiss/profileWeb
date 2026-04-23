(function () {
  var STORAGE_KEY = "personal-page-theme";

  function textContent(id, value) {
    var el = document.getElementById(id);
    if (el) {
      el.textContent = value || "";
    }
  }

  function attrValue(id, attr, value) {
    var el = document.getElementById(id);
    if (el && value) {
      el.setAttribute(attr, value);
      if (attr === "href") {
        el.textContent = value;
      }
    }
  }

  function renderList(id, items, className) {
    var container = document.getElementById(id);
    if (!container || !Array.isArray(items)) {
      return;
    }

    container.innerHTML = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      if (className) {
        li.className = className;
      }
      li.textContent = item;
      container.appendChild(li);
    });
  }

  function renderProjects(id, projects) {
    var container = document.getElementById(id);
    if (!container || !Array.isArray(projects)) {
      return;
    }

    var language = getLanguage();
    var technologiesLabel = language === "en" ? "Technologies" : "Tecnologias";
    var projectActionLabel = language === "en" ? "View repository" : "Ver repositorio";

    container.innerHTML = "";
    projects.forEach(function (project) {
      var card = document.createElement("article");
      card.className = "project-card";

      var title = document.createElement("h3");
      title.textContent = project.title;

      var description = document.createElement("p");
      description.textContent = project.description;

      var technologies = document.createElement("p");
      technologies.innerHTML = "<strong>" + technologiesLabel + ":</strong> " + project.technologies;

      card.appendChild(title);
      card.appendChild(description);
      card.appendChild(technologies);

      if (project.url) {
        var link = document.createElement("a");
        link.href = project.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.className = "project-link";
        link.textContent = projectActionLabel;
        card.appendChild(link);
      }
      container.appendChild(card);
    });
  }

  function renderExperiences(id, experiences) {
    var container = document.getElementById(id);
    if (!container || !Array.isArray(experiences)) {
      return;
    }

    container.innerHTML = "";
    experiences.forEach(function (experience) {
      var card = document.createElement("article");
      card.className = "project-card";

      var title = document.createElement("h3");
      title.textContent = experience.role + " - " + experience.company;

      var meta = document.createElement("p");
      meta.innerHTML = "<strong>" + experience.location + "</strong> | " + experience.period;

      var list = document.createElement("ul");
      list.className = "mb-0";

      (experience.highlights || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });

      card.appendChild(title);
      card.appendChild(meta);
      card.appendChild(list);
      container.appendChild(card);
    });
  }

  function renderSkills(id, skills) {
    var container = document.getElementById(id);
    if (!container || !Array.isArray(skills)) {
      return;
    }

    container.innerHTML = "";
    skills.forEach(function (skill) {
      var span = document.createElement("span");
      span.className = "chip";
      span.textContent = skill;
      container.appendChild(span);
    });
  }

  function getFramework() {
    return document.body.getAttribute("data-framework") || "bootstrap";
  }

  function getLanguage() {
    return document.body.getAttribute("data-lang") || "ptBR";
  }

  function getThemeLabel(theme, language) {
    if (language === "en") {
      return theme === "dark" ? "Dark theme" : "Light theme";
    }
    return theme === "dark" ? "Tema escuro" : "Tema claro";
  }

  function applyTheme(theme) {
    var framework = getFramework();
    var language = getLanguage();

    document.body.setAttribute("data-theme", theme);
    if (framework === "bootstrap") {
      document.documentElement.setAttribute("data-bs-theme", theme);
    } else if (framework === "tailwind") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }

    var toggleLabel = document.getElementById("toggleLabel");
    if (toggleLabel) {
      toggleLabel.textContent = getThemeLabel(theme, language);
    }
  }

  function initialTheme() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }

    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  function setupThemeToggle() {
    var btn = document.getElementById("themeToggle");
    if (!btn) {
      return;
    }

    var theme = initialTheme();
    applyTheme(theme);

    btn.addEventListener("click", function () {
      var current = document.body.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  }

  function renderProfile() {
    if (!window.profileData) {
      return;
    }

    var language = getLanguage();
    var data = window.profileData[language] || window.profileData.ptBR;
    textContent("profileName", data.name);
    textContent("profileHeadline", data.headline);
    textContent("profileSummary", data.summary);

    renderList("educationList", data.education, "mb-2");
    renderExperiences("experienceList", data.experiences);
    renderList("interestList", data.interests, "mb-2");
    renderSkills("skillsList", data.skills);
    renderProjects("projectsList", data.projects);

    textContent("contactEmail", data.contact && data.contact.email);
    textContent("contactPhone", data.contact && data.contact.phone);
    textContent("contactLocation", data.contact && data.contact.location);
    attrValue("contactLinkedin", "href", data.contact && data.contact.linkedin);
    attrValue("contactGithub", "href", data.contact && data.contact.github);
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderProfile();
    setupThemeToggle();
  });
})();