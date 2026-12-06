(() => {
  const ICONS = {
    mail: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm0 2.2l8.4 5.25a1 1 0 001.2 0L21 7.2V7H3v.2zm0 1.96V18h18V9.16l-8.4 5.25a2 2 0 01-2.2 0L3 9.16z"/></svg>`,
    phone: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5c.4-.4 1.1-.5 1.6-.2l2.4 1.4c.5.3.7.9.5 1.4l-1 2.3a1 1 0 00.2 1.1l2.6 2.6a1 1 0 001.1.2l2.3-1c.5-.2 1.1 0 1.4.5l1.4 2.4c.3.5.2 1.2-.2 1.6l-1.3 1.3c-.5.5-1.2.7-1.9.5-1.8-.5-4.4-2-6.9-4.5S5.1 9.4 4.6 7.6c-.2-.7 0-1.4.5-1.9l1.1-1.2z"/></svg>`,
    pin: `<svg class="person-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 3.5A3.5 3.5 0 1012 13a3.5 3.5 0 000-7.5z"/></svg>`,
    download: `<svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.25a.75.75 0 01.75.75v9.19l2.72-2.72a.75.75 0 111.06 1.06l-4 4a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06l2.72 2.72V4a.75.75 0 01.75-.75zM4.5 18.25c0-.41.34-.75.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75z"/></svg>`,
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

  function getEducation(person) {
    if (Array.isArray(person.education) && person.education.length) return person.education;
    return extractEducation(person.bio, person.credentials);
  }

  function renderLinkedItem(item) {
    if (!item) return "";
    if (typeof item === "string") return `<li>${escapeHtml(item)}</li>`;
    const text = item.citation || item.label || item.name || item.title || "";
    if (!text) return "";
    if (item.url) {
      return `<li><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(text)}<span class="visually-hidden"> (opens in new window)</span></a></li>`;
    }
    return `<li>${escapeHtml(text)}</li>`;
  }

  function renderProfileSection(id, title, items, options = {}) {
    if (!Array.isArray(items) || !items.length) return "";
    const listClass = options.listClass || "info-list";
    return `<section class="profile-panel" aria-labelledby="${escapeHtml(id)}">
      <h2 id="${escapeHtml(id)}">${title}</h2>
      ${options.intro ? `<p class="profile-section-intro">${options.intro}</p>` : ""}
      <ul class="${escapeHtml(listClass)}">
        ${items.map(renderLinkedItem).join("")}
      </ul>
    </section>`;
  }

  function renderProfile(data, person) {
    const dept = data.departments.find((d) => d.name === person.department);
    const colleagues = data.people
      .filter((p) => p.department === person.department && p.id !== person.id)
      .slice(0, 6);
    const image = person.imageLarge || person.image;
    const source = person.sourceUrl || person.profile;
    const education = getEducation(person);
    const publications = Array.isArray(person.publications) ? person.publications : [];
    const awards = Array.isArray(person.awards) ? person.awards : [];
    const memberships = Array.isArray(person.memberships) ? person.memberships : [];
    const profiles = Array.isArray(person.profiles) ? person.profiles : [];
    const hasScholarshipDetail = publications.length || awards.length || memberships.length || profiles.length;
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
    if (person.email) {
      actions.push(`<a class="btn btn--on-dark" href="mailto:${escapeHtml(person.email)}">Email</a>`);
    }
    if (person.phone) {
      actions.push(`<a class="btn btn--ghost-on-dark" href="tel:${escapeHtml(person.phone)}">Call</a>`);
    }
    if (person.cv) {
      actions.push(
        `<a class="btn btn--gold btn--icon" href="${escapeHtml(person.cv)}" target="_blank" rel="noopener" download aria-label="Download curriculum vitae PDF">${ICONS.download}<span>Curriculum vitae</span></a>`
      );
    }

    const scholarshipFallback = hasScholarshipDetail
      ? ""
      : `<section class="profile-panel" aria-labelledby="scholarship-heading">
          <h2 id="scholarship-heading">Services and scholarship</h2>
          ${
            person.cv
              ? `<p><a class="profile-cv-link" href="${escapeHtml(person.cv)}" target="_blank" rel="noopener">${escapeHtml(person.name)}'s curriculum vitae<span class="visually-hidden"> (opens in new window)</span></a></p>`
              : `<p class="profile-empty">No CV is linked on this profile yet. Check back later or contact the Library for more information.</p>`
          }
        </section>`;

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

            ${renderProfileSection("edu-heading", "Educational background", education)}

            <section class="profile-panel" aria-labelledby="role-heading">
              <h2 id="role-heading">Role &amp; responsibilities</h2>
              <p>${escapeHtml(person.title)}</p>
              ${
                dept
                  ? `<p>
                      Department:
                      <a href="./department.html?slug=${encodeURIComponent(dept.slug || deptSlug(dept.name))}">${escapeHtml(dept.name)}</a>
                    </p>
                    ${dept.description ? `<p>${escapeHtml(dept.description)}</p>` : ""}
                    ${dept.contact ? `<p class="profile-dept-contact">Department contact: ${escapeHtml(dept.contact)}</p>` : ""}
                    <p><a class="btn btn--ghost" href="./department.html?slug=${encodeURIComponent(dept.slug || deptSlug(dept.name))}">View department</a></p>`
                  : person.department
                    ? `<p>Department: ${escapeHtml(person.department)}</p>`
                    : ""
              }
            </section>

            ${renderProfileSection("pubs-heading", "Selected publications", publications, {
              listClass: "info-list profile-pub-list",
              intro: publications.length
                ? `A selection from ${escapeHtml(person.name.split(" ")[0])}'s published work and professional papers.${
                    person.cv ? " See the curriculum vitae for the complete record." : ""
                  }`
                : "",
            })}

            ${renderProfileSection("awards-heading", "Awards and recognition", awards)}

            ${renderProfileSection("memberships-heading", "Professional memberships", memberships, {
              intro: memberships.length ? "Selected associations, editorial work, and professional service." : "",
            })}

            ${renderProfileSection("profiles-heading", "Academic and professional profiles", profiles, {
              listClass: "info-list profile-link-list",
            })}

            ${scholarshipFallback}

            <section class="profile-panel" aria-labelledby="help-heading">
              <h2 id="help-heading">How can this person help?</h2>
              <ul class="info-list">
                <li>Email or call using the contact details above for appointments and questions.</li>
                ${dept?.contact ? `<li>Department contact: ${escapeHtml(dept.contact)}</li>` : ""}
                <li><a href="https://www.utc.edu/library/research/ask-a-librarian" target="_blank" rel="noopener">Ask a Librarian</a> for general research help.</li>
              </ul>
            </section>

            ${
              colleagues.length
                ? `<section class="profile-panel" aria-labelledby="colleagues-heading">
                    <h2 id="colleagues-heading">Also in this department</h2>
                    <div class="colleague-list colleague-list--wide">
                      ${colleagues.map(renderColleague).join("")}
                    </div>
                  </section>`
                : ""
            }

            <section class="profile-panel" aria-labelledby="more-heading">
              <h2 id="more-heading">More</h2>
              <div class="profile-more-links profile-more-links--inline">
                <a href="./index.html">Back to directory</a>
                <a href="./about.html">About the Library</a>
                ${
                  source
                    ? `<a href="${escapeHtml(source)}" target="_blank" rel="noopener">View on utc.edu<span class="visually-hidden"> (opens in new window)</span></a>`
                    : ""
                }
              </div>
            </section>
          </div>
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
