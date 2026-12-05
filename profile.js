(() => {
  const ICONS = {
    mail: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm0 2.2l8.4 5.25a1 1 0 001.2 0L21 7.2V7H3v.2zm0 1.96V18h18V9.16l-8.4 5.25a2 2 0 01-2.2 0L3 9.16z"/></svg>`,
    phone: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5c.4-.4 1.1-.5 1.6-.2l2.4 1.4c.5.3.7.9.5 1.4l-1 2.3a1 1 0 00.2 1.1l2.6 2.6a1 1 0 001.1.2l2.3-1c.5-.2 1.1 0 1.4.5l1.4 2.4c.3.5.2 1.2-.2 1.6l-1.3 1.3c-.5.5-1.2.7-1.9.5-1.8-.5-4.4-2-6.9-4.5S5.1 9.4 4.6 7.6c-.2-.7 0-1.4.5-1.9l1.1-1.2z"/></svg>`,
    pin: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 3.5A3.5 3.5 0 1012 13a3.5 3.5 0 000-7.5z"/></svg>`,
  };

  const root = document.getElementById("profile-root");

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

  function deptSlug(name) {
    return String(name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function getId() {
    const params = new URLSearchParams(window.location.search);
    return (params.get("id") || "tim-gritten").trim().toLowerCase();
  }

  async function loadData() {
    if (window.UTC_DIRECTORY_DATA) return window.UTC_DIRECTORY_DATA;
    const response = await fetch("staff-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Unable to load directory data");
    return response.json();
  }

  function renderColleague(person) {
    return `<a class="colleague-card" href="./profile.html?id=${encodeURIComponent(person.id)}">
      <span class="colleague-card__avatar" aria-hidden="true">${escapeHtml(initials(person.name))}</span>
      <span class="colleague-card__text">
        <strong>${escapeHtml(person.name)}</strong>
        <span>${escapeHtml(person.title)}</span>
      </span>
    </a>`;
  }

  function extractEducation(bio, credentials) {
    const items = [];
    if (credentials) {
      credentials.split(/,\s*/).filter(Boolean).forEach((c) => items.push(c.trim()));
    }
    if (bio) {
      const degreeMatches = bio.match(/\b(?:MLS|MLIS|MSIS|MPA|PhD|MA|MS|MSLIS|MALS|MM|MBA|BA|BAs|CAP)\b(?:[^.]{0,80})?/g);
      if (degreeMatches) {
        degreeMatches.forEach((m) => {
          const cleaned = m.replace(/\s+/g, " ").trim();
          if (!items.some((i) => cleaned.includes(i) || i.includes(cleaned))) items.push(cleaned);
        });
      }
    }
    return [...new Set(items)].slice(0, 6);
  }

  function renderProfile(data, person) {
    const dept = data.departments.find((d) => d.name === person.department);
    const colleagues = data.people
      .filter((p) => p.department === person.department && p.id !== person.id)
      .slice(0, 6);
    const image = person.imageLarge || person.image;
    const source = person.sourceUrl || person.profile;
    const education = extractEducation(person.bio, person.credentials);
    document.body.dataset.dept = dept?.slug || deptSlug(person.department);
    document.body.dataset.person = person.id;

    document.title = `${person.name} | UTC Library Directory`;

    const contactRows = [];
    if (person.email) {
      contactRows.push(
        `<a class="profile-contact__row" href="mailto:${escapeHtml(person.email)}">${ICONS.mail}<span>${escapeHtml(person.email)}</span></a>`
      );
    }
    if (person.phone) {
      contactRows.push(
        `<a class="profile-contact__row" href="tel:${escapeHtml(person.phone)}">${ICONS.phone}<span>${escapeHtml(formatPhone(person.phone))}</span></a>`
      );
    }
    if (person.room) {
      contactRows.push(
        `<div class="profile-contact__row">${ICONS.pin}<span>${escapeHtml(person.room)}</span></div>`
      );
    }

    const actions = [];
    const asideActions = [];
    if (person.email) {
      actions.push(`<a class="btn btn--on-dark" href="mailto:${escapeHtml(person.email)}">Email</a>`);
      asideActions.push(`<a class="btn" href="mailto:${escapeHtml(person.email)}">Email</a>`);
    }
    if (person.phone) {
      actions.push(`<a class="btn btn--ghost-on-dark" href="tel:${escapeHtml(person.phone)}">Call</a>`);
      asideActions.push(`<a class="btn btn--ghost" href="tel:${escapeHtml(person.phone)}">Call</a>`);
    }
    if (person.cv) {
      const cvBtn = `<a class="btn btn--gold" href="${escapeHtml(person.cv)}" target="_blank" rel="noopener">Curriculum vitae</a>`;
      actions.push(cvBtn);
      asideActions.push(cvBtn);
    }

    root.innerHTML = `
      <div class="main-stack">
      <section class="profile-hero">
        <div class="profile-hero__inner">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="./library.html">Library</a>
            <span aria-hidden="true">/</span>
            <a href="./about.html">About</a>
            <span aria-hidden="true">/</span>
            <a href="./index.html">Directory</a>
            <span aria-hidden="true">/</span>
            <a href="./department.html?slug=${encodeURIComponent(dept?.slug || deptSlug(person.department))}">${escapeHtml(person.department)}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">${escapeHtml(person.name)}</span>
          </nav>

          <div class="profile-hero__grid">
            <div class="profile-photo">
              <div class="person-card__avatar" aria-hidden="true">${escapeHtml(initials(person.name))}</div>
              ${
                image
                  ? `<img src="${escapeHtml(image)}" alt="Photo of ${escapeHtml(person.name)}" width="420" height="630" referrerpolicy="no-referrer" decoding="async" onerror="this.remove()" />`
                  : ""
              }
            </div>

            <div class="profile-hero__content">
              <p class="eyebrow">UTC Library · Staff profile</p>
              <h1>${escapeHtml(person.name)}</h1>
              ${
                person.credentials
                  ? `<p class="profile-creds">${escapeHtml(person.credentials)}</p>`
                  : ""
              }
              <p class="profile-role">${escapeHtml(person.title)}</p>
              <p class="profile-dept">
                <a href="./department.html?slug=${encodeURIComponent(dept?.slug || deptSlug(person.department))}">${escapeHtml(person.department)}</a>
              </p>

              <div class="profile-contact">${contactRows.join("")}</div>
              <div class="person-card__actions profile-actions">${actions.join("")}</div>
            </div>
          </div>
        </div>
      </section>

      <div class="profile-body profile-body--in-layout">
        <div class="profile-body__inner">
          <div class="profile-main">
            <section class="profile-panel" aria-labelledby="bio-heading">
              <h2 id="bio-heading">Biography</h2>
              ${
                person.bio
                  ? `<p>${escapeHtml(person.bio)}</p>`
                  : `<p class="profile-empty">A full biography has not been published for this profile yet. Use the contact options above, or return to the <a href="./index.html">directory</a>.</p>`
              }
            </section>

            ${
              education.length
                ? `<section class="profile-panel" aria-labelledby="edu-heading">
                    <h2 id="edu-heading">Education &amp; credentials</h2>
                    <ul class="info-list">
                      ${education.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                    </ul>
                  </section>`
                : ""
            }

            <section class="profile-panel" aria-labelledby="role-heading">
              <h2 id="role-heading">Role &amp; responsibilities</h2>
              <p>${escapeHtml(person.title)}</p>
              ${
                dept?.description
                  ? `<p>As part of <strong>${escapeHtml(dept.name)}</strong>, this role supports: ${escapeHtml(dept.description)}</p>`
                  : ""
              }
            </section>

            <section class="profile-panel" aria-labelledby="scholarship-heading">
              <h2 id="scholarship-heading">Services and scholarship</h2>
              ${
                person.cv
                  ? `<p><a class="profile-cv-link" href="${escapeHtml(person.cv)}" target="_blank" rel="noopener">${escapeHtml(person.name)}'s curriculum vitae</a></p>`
                  : `<p class="profile-empty">No CV is linked on this profile yet. Check back later or contact the Library for more information.</p>`
              }
            </section>

            <section class="profile-panel" aria-labelledby="help-heading">
              <h2 id="help-heading">How can this person help?</h2>
              <ul class="info-list">
                <li>Email or call using the contact details above for appointments and questions.</li>
                ${dept?.contact ? `<li>Department contact: ${escapeHtml(dept.contact)}</li>` : ""}
                <li><a href="https://www.utc.edu/library/research/ask-a-librarian" target="_blank" rel="noopener">Ask a Librarian</a> for general research help.</li>
              </ul>
            </section>
          </div>

          <aside class="profile-aside">
            <section class="profile-panel profile-panel--aside profile-panel--sticky">
              <h2>Quick contact</h2>
              <div class="profile-contact profile-contact--light">${contactRows.join("")}</div>
              <div class="person-card__actions profile-actions">${asideActions.join("")}</div>
            </section>

            ${
              dept
                ? `<section class="profile-panel profile-panel--aside">
                    <h2>Department</h2>
                    <p class="profile-aside__title">${escapeHtml(dept.name)}</p>
                    ${dept.description ? `<p>${escapeHtml(dept.description)}</p>` : ""}
                    ${dept.contact ? `<p class="profile-aside__contact">${escapeHtml(dept.contact)}</p>` : ""}
                    <a class="btn btn--ghost" href="./department.html?slug=${encodeURIComponent(dept.slug || deptSlug(dept.name))}">View department</a>
                  </section>`
                : ""
            }

            ${
              colleagues.length
                ? `<section class="profile-panel profile-panel--aside">
                    <h2>Also in this department</h2>
                    <div class="colleague-list">
                      ${colleagues.map(renderColleague).join("")}
                    </div>
                  </section>`
                : ""
            }

            <section class="profile-panel profile-panel--aside">
              <h2>More</h2>
              <div class="profile-more-links">
                <a href="./index.html">Back to directory</a>
                <a href="./about.html">About the Library</a>
                ${
                  source
                    ? `<a href="${escapeHtml(source)}" target="_blank" rel="noopener">View on utc.edu</a>`
                    : ""
                }
              </div>
            </section>
          </aside>
        </div>
      </div>
      </div>
    `;
  }

  function renderMissing(id) {
    root.innerHTML = `<div class="profile-body"><div class="profile-body__inner">
      <div class="empty-state">
        <h2>Profile not found</h2>
        <p>No staff member matched <code>${escapeHtml(id)}</code>.</p>
        <a class="btn" href="./index.html">Back to directory</a>
      </div>
    </div></div>`;
  }

  async function init() {
    try {
      const data = await loadData();
      const id = getId();
      const person = data.people.find((p) => p.id === id);
      if (!person) {
        renderMissing(id);
        return;
      }
      renderProfile(data, person);
    } catch (error) {
      root.innerHTML = `<div class="empty-state"><h2>Profile unavailable</h2><p>${escapeHtml(error.message)}</p></div>`;
    }
  }

  init();
})();
