(() => {
  const ICONS = {
    mail: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm0 2.2l8.4 5.25a1 1 0 001.2 0L21 7.2V7H3v.2zm0 1.96V18h18V9.16l-8.4 5.25a2 2 0 01-2.2 0L3 9.16z"/></svg>`,
    phone: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5c.4-.4 1.1-.5 1.6-.2l2.4 1.4c.5.3.7.9.5 1.4l-1 2.3a1 1 0 00.2 1.1l2.6 2.6a1 1 0 001.1.2l2.3-1c.5-.2 1.1 0 1.4.5l1.4 2.4c.3.5.2 1.2-.2 1.6l-1.3 1.3c-.5.5-1.2.7-1.9.5-1.8-.5-4.4-2-6.9-4.5S5.1 9.4 4.6 7.6c-.2-.7 0-1.4.5-1.9l1.1-1.2z"/></svg>`,
    pin: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 3.5A3.5 3.5 0 1012 13a3.5 3.5 0 000-7.5z"/></svg>`,
  };

  const state = {
    data: null,
    query: "",
    department: "all",
    view: "comfortable",
  };

  const els = {
    search: document.getElementById("search"),
    clear: document.getElementById("clear-search"),
    count: document.getElementById("result-count"),
    filters: document.getElementById("dept-filters"),
    jump: document.getElementById("jump-nav"),
    directory: document.getElementById("directory"),
    viewBtns: [...document.querySelectorAll(".view-toggle__btn")],
  };
  const hasJumpNav = Boolean(els.jump && !els.jump.hasAttribute("hidden"));

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function formatPhone(phone) {
    if (!phone) return "";
    const m = String(phone).match(/(\d{3})-(\d{3})-(\d{4})/);
    return m ? `(${m[1]}) ${m[2]}-${m[3]}` : phone;
  }

  function initials(name) {
    return String(name || "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }

  function personMatches(person, query, department) {
    if (department !== "all" && person.department !== department) return false;
    if (!query) return true;
    const haystack = normalize(
      [
        person.name,
        person.title,
        person.credentials,
        person.email,
        person.phone,
        person.room,
        person.department,
      ].join(" ")
    );
    return query.split(/\s+/).filter(Boolean).every((token) => haystack.includes(token));
  }

  function filteredPeople() {
    const query = normalize(state.query);
    return state.data.people.filter((person) =>
      personMatches(person, query, state.department)
    );
  }

  function renderFilters() {
    const counts = Object.fromEntries(
      state.data.departments.map((dept) => [
        dept.name,
        state.data.people.filter((p) =>
          personMatches(p, normalize(state.query), "all") && p.department === dept.name
        ).length,
      ])
    );

    const allCount = state.data.people.filter((p) =>
      personMatches(p, normalize(state.query), "all")
    ).length;

    const chips = [
      `<button type="button" class="dept-chip ${state.department === "all" ? "is-active" : ""}" data-dept="all">
        All<span class="dept-chip__count">${allCount}</span>
      </button>`,
      ...state.data.departments.map(
        (dept) => `<button type="button" class="dept-chip ${
          state.department === dept.name ? "is-active" : ""
        }" data-dept="${escapeHtml(dept.name)}" ${counts[dept.name] === 0 ? "hidden" : ""}>
          ${escapeHtml(shortDept(dept.name))}<span class="dept-chip__count">${counts[dept.name]}</span>
        </button>`
      ),
    ];

    els.filters.innerHTML = chips.join("");

    if (hasJumpNav) {
      els.jump.innerHTML = state.data.departments
        .map(
          (dept) => `<a href="./department.html?slug=${encodeURIComponent(dept.slug)}" ${
            counts[dept.name] === 0 ? "hidden" : ""
          }>${escapeHtml(shortDept(dept.name))}</a>`
        )
        .join("");
    }
  }

  function shortDept(name) {
    const map = {
      "Deans and Department Heads": "Deans & Heads",
      "Acquisitions and Content Management": "Acquisitions",
      "Writing and Communication Center": "Writing Center",
      "Information Technology": "Library IT",
    };
    return map[name] || name;
  }

  function renderPerson(person, index) {
    const details = [];
    if (person.email) {
      details.push(
        `<a href="mailto:${escapeHtml(person.email)}">${ICONS.mail}<span>${escapeHtml(
          person.email
        )}</span></a>`
      );
    }
    if (person.phone) {
      details.push(
        `<a href="tel:${escapeHtml(person.phone)}">${ICONS.phone}<span>${escapeHtml(
          formatPhone(person.phone)
        )}</span></a>`
      );
    }
    if (person.room) {
      details.push(`<span>${ICONS.pin}<span>${escapeHtml(person.room)}</span></span>`);
    }

    const actions = [];
    if (person.email) {
      actions.push(
        `<a class="btn" href="mailto:${escapeHtml(person.email)}">Email</a>`
      );
    }
    if (person.phone) {
      actions.push(
        `<a class="btn btn--ghost" href="tel:${escapeHtml(person.phone)}">Call</a>`
      );
    }
    const localProfile = `./profile.html?id=${encodeURIComponent(person.id)}`;
    actions.push(`<a class="btn btn--gold" href="${localProfile}">Profile</a>`);

    const img = person.image
      ? `<img src="${escapeHtml(person.image)}" alt="Photo of ${escapeHtml(
          person.name
        )}" loading="lazy" width="160" height="240" referrerpolicy="no-referrer" decoding="async" onerror="this.remove()" />`
      : "";

    return `<article class="person-card" style="animation-delay:${Math.min(
      index * 30,
      240
    )}ms" data-name="${escapeHtml(person.name)}">
      <a class="person-card__media" href="${localProfile}" aria-label="View profile for ${escapeHtml(person.name)}">
        <div class="person-card__avatar" aria-hidden="true">${escapeHtml(
          initials(person.name)
        )}</div>
        ${img}
      </a>
      <div class="person-card__body">
        <div class="person-card__identity">
          <h3><a class="person-card__name-link" href="${localProfile}">${escapeHtml(person.name)}</a></h3>
          ${
            person.credentials
              ? `<p class="person-card__creds">${escapeHtml(person.credentials)}</p>`
              : ""
          }
          <p class="person-card__title">${escapeHtml(person.title)}</p>
        </div>
        <div class="person-card__details">${details.join("")}</div>
        <div class="person-card__actions">${actions.join("")}</div>
      </div>
    </article>`;
  }

  function renderDirectory() {
    const people = filteredPeople();
    const query = normalize(state.query);

    els.directory.dataset.view = state.view;
    els.count.textContent =
      people.length === 1
        ? "1 person shown"
        : `${people.length} people shown`;

    if (!people.length) {
      els.directory.innerHTML = `<div class="empty-state">
        <h2>No matches</h2>
        <p>Try another name, department, room number, or clear your filters.</p>
        <button type="button" class="btn" id="reset-filters">Reset filters</button>
      </div>`;
      document.getElementById("reset-filters")?.addEventListener("click", resetFilters);
      renderFilters();
      return;
    }

    const sections = state.data.departments
      .map((dept) => {
        const members = people.filter((p) => p.department === dept.name);
        if (!members.length) return "";
        return `<section class="dept-section" id="${dept.slug}" data-dept="${escapeHtml(
          dept.name
        )}">
          <header class="dept-section__header">
            <h2><a class="dept-section__title-link" href="./department.html?slug=${encodeURIComponent(dept.slug)}">${escapeHtml(dept.name)}</a></h2>
            ${
              dept.description
                ? `<p class="dept-section__meta">${escapeHtml(dept.description)}</p>`
                : ""
            }
            ${
              dept.contact
                ? `<p class="dept-section__contact">${escapeHtml(dept.contact)}</p>`
                : ""
            }
          </header>
          <div class="people">
            ${members.map((person, i) => renderPerson(person, i)).join("")}
          </div>
        </section>`;
      })
      .join("");

    els.directory.innerHTML = sections;
    renderFilters();
    updateJumpActive();

    // Keep focus feel when filtering by query
    if (query && people.length && state.department === "all") {
      // no-op; results already visible
    }
  }

  function resetFilters() {
    state.query = "";
    state.department = "all";
    els.search.value = "";
    els.clear.hidden = true;
    renderDirectory();
    els.search.focus();
  }

  function updateJumpActive() {
    if (!hasJumpNav) return;
    const links = [...els.jump.querySelectorAll("a")];
    const sections = [...document.querySelectorAll(".dept-section")];
    if (!sections.length) return;

    const marker = window.scrollY + 220;
    let current = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= marker) current = section;
    }
    const activeHref = `./department.html?slug=${encodeURIComponent(current.id)}`;
    links.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
    });
  }

  function bindEvents() {
    els.search.addEventListener("input", () => {
      state.query = els.search.value.trim();
      els.clear.hidden = !state.query;
      renderDirectory();
    });

    els.clear.addEventListener("click", () => {
      resetFilters();
    });

    els.filters.addEventListener("click", (event) => {
      const btn = event.target.closest(".dept-chip");
      if (!btn) return;
      state.department = btn.dataset.dept;
      renderDirectory();
      if (state.department !== "all") {
        const section = document.querySelector(
          `.dept-section[data-dept="${CSS.escape(state.department)}"]`
        );
        section?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    els.viewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        els.viewBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        els.directory.dataset.view = state.view;
      });
    });

    window.addEventListener("scroll", updateJumpActive, { passive: true });
  }

  async function loadData() {
    if (window.UTC_DIRECTORY_DATA) return window.UTC_DIRECTORY_DATA;
    const response = await fetch("staff-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Unable to load directory data");
    return response.json();
  }

  async function init() {
    try {
      state.data = await loadData();
      bindEvents();
      renderDirectory();
    } catch (error) {
      els.directory.innerHTML = `<div class="empty-state">
        <h2>Directory unavailable</h2>
        <p>${escapeHtml(error.message)}. Open this folder with a local server, or ensure data.js is present.</p>
      </div>`;
      els.count.textContent = "0 people shown";
    }
  }

  init();
})();
