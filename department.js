(() => {
  const ICONS = {
    mail: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm0 2.2l8.4 5.25a1 1 0 001.2 0L21 7.2V7H3v.2zm0 1.96V18h18V9.16l-8.4 5.25a2 2 0 01-2.2 0L3 9.16z"/></svg>`,
    phone: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5c.4-.4 1.1-.5 1.6-.2l2.4 1.4c.5.3.7.9.5 1.4l-1 2.3a1 1 0 00.2 1.1l2.6 2.6a1 1 0 001.1.2l2.3-1c.5-.2 1.1 0 1.4.5l1.4 2.4c.3.5.2 1.2-.2 1.6l-1.3 1.3c-.5.5-1.2.7-1.9.5-1.8-.5-4.4-2-6.9-4.5S5.1 9.4 4.6 7.6c-.2-.7 0-1.4.5-1.9l1.1-1.2z"/></svg>`,
    pin: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 3.5A3.5 3.5 0 1012 13a3.5 3.5 0 000-7.5z"/></svg>`,
  };

  const root = document.getElementById("department-root");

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

  function getSlug() {
    const params = new URLSearchParams(window.location.search);
    return (params.get("slug") || "deans-and-department-heads").trim().toLowerCase();
  }

  async function loadData() {
    if (window.UTC_DIRECTORY_DATA) return window.UTC_DIRECTORY_DATA;
    const response = await fetch("staff-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Unable to load directory data");
    return response.json();
  }

  function renderPerson(person) {
    const localProfile = `./profile.html?id=${encodeURIComponent(person.id)}`;
    const details = [];
    if (person.email) {
      details.push(
        `<a href="mailto:${escapeHtml(person.email)}">${ICONS.mail}<span>${escapeHtml(person.email)}</span></a>`
      );
    }
    if (person.phone) {
      details.push(
        `<a href="tel:${escapeHtml(person.phone)}">${ICONS.phone}<span>${escapeHtml(formatPhone(person.phone))}</span></a>`
      );
    }
    if (person.room) {
      details.push(`<span>${ICONS.pin}<span>${escapeHtml(person.room)}</span></span>`);
    }

    return `<article class="person-card">
      <a class="person-card__media" href="${localProfile}" aria-label="View profile for ${escapeHtml(person.name)}">
        <div class="person-card__avatar" aria-hidden="true">${escapeHtml(initials(person.name))}</div>
        ${
          person.image
            ? `<img src="${escapeHtml(person.image)}" alt="Photo of ${escapeHtml(person.name)}" loading="lazy" width="160" height="240" referrerpolicy="no-referrer" decoding="async" onerror="this.remove()" />`
            : ""
        }
      </a>
      <div class="person-card__body">
        <div class="person-card__identity">
          <h3><a class="person-card__name-link" href="${localProfile}">${escapeHtml(person.name)}</a></h3>
          ${person.credentials ? `<p class="person-card__creds">${escapeHtml(person.credentials)}</p>` : ""}
          <p class="person-card__title">${escapeHtml(person.title)}</p>
        </div>
        <div class="person-card__details">${details.join("")}</div>
        <div class="person-card__actions">
          ${person.email ? `<a class="btn" href="mailto:${escapeHtml(person.email)}">Email</a>` : ""}
          ${person.phone ? `<a class="btn btn--ghost" href="tel:${escapeHtml(person.phone)}">Call</a>` : ""}
          <a class="btn btn--gold" href="${localProfile}">Profile</a>
        </div>
      </div>
    </article>`;
  }

  function renderDepartment(data, dept) {
    const people = data.people.filter((p) => p.department === dept.name);
    const others = data.departments.filter((d) => d.slug !== dept.slug);

    document.title = `${dept.name} | UTC Library`;
    document.body.dataset.dept = dept.slug;

    root.innerHTML = `
      <div class="main-stack">
      <section class="content-hero content-hero--flush">
        <div class="content-hero__inner">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="./library.html">Library</a>
            <span aria-hidden="true">/</span>
            <a href="./about.html">About</a>
            <span aria-hidden="true">/</span>
            <a href="./index.html">Directory</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">${escapeHtml(dept.name)}</span>
          </nav>
          <p class="eyebrow">UTC Library Directory</p>
          <h1>${escapeHtml(dept.name)}</h1>
          ${dept.description ? `<p class="lede">${escapeHtml(dept.description)}</p>` : ""}
          ${dept.contact ? `<p class="content-hero__meta">${escapeHtml(dept.contact)}</p>` : ""}
        </div>
      </section>

      <div class="content-shell content-shell--in-layout">
        <section class="profile-panel" aria-labelledby="people-heading">
          <div class="panel-heading-row">
            <h2 id="people-heading">People</h2>
            <p class="panel-count">${people.length} ${people.length === 1 ? "person" : "people"}</p>
          </div>
          <div class="people people--stack">
            ${people.map(renderPerson).join("")}
          </div>
        </section>

        <section class="profile-panel" aria-labelledby="other-depts-heading">
          <h2 id="other-depts-heading">Other departments</h2>
          <div class="link-cards">
            ${others
              .map(
                (d) => `<a class="link-card" href="./department.html?slug=${encodeURIComponent(d.slug)}">
                  <span class="link-card__label">${escapeHtml(d.name)}</span>
                  <span class="link-card__text">${d.count} ${d.count === 1 ? "person" : "people"}</span>
                </a>`
              )
              .join("")}
          </div>
        </section>
      </div>
      </div>
    `;
  }

  function renderMissing(slug) {
    root.innerHTML = `
      <section class="content-hero">
        <div class="content-hero__inner">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="./library.html">Library</a>
            <span aria-hidden="true">/</span>
            <a href="./about.html">About</a>
            <span aria-hidden="true">/</span>
            <a href="./index.html">Directory</a>
          </nav>
          <h1>Department not found</h1>
        </div>
      </section>
      <div class="content-shell">
        <div class="empty-state">
          <p>No department matched <code>${escapeHtml(slug)}</code>.</p>
          <a class="btn" href="./index.html">Back to directory</a>
        </div>
      </div>`;
  }

  async function init() {
    try {
      const data = await loadData();
      const slug = getSlug();
      const dept = data.departments.find((d) => d.slug === slug);
      if (!dept) {
        renderMissing(slug);
        return;
      }
      renderDepartment(data, dept);
    } catch (error) {
      root.innerHTML = `<div class="empty-state"><h2>Department unavailable</h2><p>${escapeHtml(error.message)}</p></div>`;
    }
  }

  init();
})();
