(() => {
  const DEPARTMENTS = [
    { name: "Deans and Department Heads", slug: "deans-and-department-heads" },
    { name: "Administrative Services", slug: "administrative-services" },
    { name: "Acquisitions and Content Management", slug: "acquisitions-and-content-management" },
    { name: "Access Services", slug: "access-services" },
    { name: "Information Technology", slug: "information-technology" },
    { name: "Research Services", slug: "research-services" },
    { name: "Special Collections", slug: "special-collections" },
    { name: "Studio", slug: "studio" },
    { name: "Writing and Communication Center", slug: "writing-and-communication-center" },
  ];

  const page = document.body.dataset.page || "library";
  const activeNav = document.body.dataset.nav || page;
  const section = document.body.dataset.section || activeNav;
  const showSidebar = document.body.dataset.sidebar !== "false";

  const SIDEBARS = {
    about: {
      title: "About",
      items: [
        { href: "./hours.html", label: "Library Hours", page: "hours" },
        { href: "./history.html", label: "Library History", page: "history" },
        { href: "./maps.html", label: "Maps of the Library", page: "maps" },
        { href: "./jobs.html", label: "Jobs", page: "jobs" },
        { href: "./about.html", label: "About the Library", page: "about" },
      ],
    },
    resources: {
      title: "Find Resources",
      items: [
        { href: "./resources.html", label: "Find Resources Home", page: "resources" },
        { href: "https://utc.primo.exlibrisgroup.com/discovery/search?vid=01UTC_INST:UTC", label: "Quick Search", external: true },
        { href: "https://liblab.utc.edu/library/databases/", label: "Databases", external: true },
        { href: "./research-guides.html", label: "Research Guides", page: "research-guides" },
        { href: "https://scholar.utc.edu/", label: "UTC Scholar", external: true },
        { href: "https://www.utc.edu/library/special-collections", label: "Special Collections", external: true },
      ],
    },
    help: {
      title: "Help",
      items: [
        { href: "./help.html", label: "Help Home", page: "help" },
        { href: "./contact.html", label: "Ask a Librarian", page: "contact" },
        { href: "./research-guides.html", label: "Research Guides", page: "research-guides" },
        { href: "./tutorials.html", label: "Tutorials", page: "tutorials" },
        { href: "./workshops.html", label: "Workshops", page: "workshops" },
        { href: "./services.html#building", label: "Service Desks", page: "services" },
      ],
    },
    services: {
      title: "Services",
      items: [
        { href: "./services.html", label: "Services Home", page: "services" },
        { href: "./services.html#students", label: "Students" },
        { href: "./services.html#faculty", label: "Faculty and Staff" },
        { href: "./services.html#building", label: "Building and Technology" },
        { href: "./services.html#borrow", label: "Check Out & Renew" },
      ],
    },
  };

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function headerHtml() {
    return `
      <div class="utc-topbar">
        <div class="utc-topbar__inner">
          <a class="utc-logo" href="https://www.utc.edu/" aria-label="University of Tennessee at Chattanooga">
            <img src="https://www.utc.edu/themes/custom/particle/apps/drupal-default/particle_theme/utc-horizontal-web.svg" alt="The University of Tennessee Chattanooga" width="240" height="52" />
          </a>
          <div class="utc-topbar__actions">
            <button type="button" class="utc-search-toggle" id="utc-search-toggle" aria-expanded="false" aria-controls="utc-search-panel" aria-label="Open search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 015.93 12.1l3.74 3.73-1.41 1.41-3.73-3.74A7.5 7.5 0 1110.5 3zm0 2a5.5 5.5 0 100 11 5.5 5.5 0 000-11z"/></svg>
            </button>
            <a class="utc-apply" href="https://www.utc.edu/apply" target="_blank" rel="noopener">
              <span>Apply Now</span>
            </a>
          </div>
        </div>
        <div class="utc-search-panel" id="utc-search-panel" hidden>
          <form class="utc-search-panel__form" action="./index.html" method="get" role="search">
            <label class="visually-hidden" for="utc-site-search">Search library directory</label>
            <input id="utc-site-search" name="q" type="search" placeholder="Search directory by name, title, or department" />
            <button class="btn" type="submit">Search</button>
          </form>
        </div>
      </div>
      <nav class="utc-libnav" aria-label="UTC Library">
        <div class="utc-libnav__inner">
          <div class="utc-libnav__tools">
            <button type="button" class="utc-libnav__mobile" id="utc-mobile-nav-toggle" aria-expanded="false" aria-controls="utc-libnav-list">Menu</button>
          </div>
          <ul class="utc-libnav__list" id="utc-libnav-list">
            <li><a href="./library.html" class="${activeNav === "library" ? "is-active" : ""}">Library Home</a></li>
            <li><a href="./resources.html" class="${activeNav === "resources" ? "is-active" : ""}">Find Resources</a></li>
            <li><a href="./help.html" class="${activeNav === "help" ? "is-active" : ""}">Help</a></li>
            <li><a href="./services.html" class="${activeNav === "services" ? "is-active" : ""}">Services</a></li>
            <li><a href="./about.html" class="${activeNav === "about" || ["directory","department","profile","hours","maps","history","jobs"].includes(page) ? "is-active" : ""}">About</a></li>
            <li class="has-dropdown">
              <button type="button" class="utc-libnav__dropdown-btn" aria-expanded="false">I am…</button>
              <ul class="utc-libnav__dropdown">
                <li><a href="./students.html">a student</a></li>
                <li><a href="./faculty.html">a faculty/staff member</a></li>
                <li><a href="./visitors.html">a visitor/community member</a></li>
              </ul>
            </li>
            <li class="has-dropdown">
              <button type="button" class="utc-libnav__dropdown-btn" aria-expanded="false">Quick Links</button>
              <ul class="utc-libnav__dropdown">
                <li><a href="./hours.html">Library Hours</a></li>
                <li><a href="./index.html">Directory</a></li>
                <li><a href="./contact.html">Ask a Librarian</a></li>
                <li><a href="mailto:library@utc.edu">Email the Library</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>
    `;
  }

  function sidebarLink(item) {
    const isActive = item.page && page === item.page;
    const external = item.external
      ? ` target="_blank" rel="noopener"`
      : "";
    return `<li class="utc-side__item"><a href="${item.href}" class="${isActive ? "is-active" : ""}"${external}>${escapeHtml(item.label)}</a></li>`;
  }

  function sidebarHtml(peopleByDept = {}) {
    const compactNav = window.matchMedia("(max-width: 1100px)").matches;
    const directoryOpen =
      !compactNav &&
      (page === "directory" || page === "department" || page === "profile" || page === "about");

    const deptItems = DEPARTMENTS.map((dept) => {
      const people = peopleByDept[dept.name] || [];
      const open = !compactNav && document.body.dataset.dept === dept.slug;
      const active = document.body.dataset.dept === dept.slug;
      return `
        <li class="utc-side__item utc-side__item--child has-children ${open ? "is-open" : ""}">
          <div class="utc-side__row">
            <a href="./department.html?slug=${encodeURIComponent(dept.slug)}" class="${active ? "is-active" : ""}">${escapeHtml(dept.name)}</a>
            <button type="button" class="utc-side__chevron" aria-expanded="${open ? "true" : "false"}" aria-label="Toggle ${escapeHtml(dept.name)}">
              <span aria-hidden="true"></span>
            </button>
          </div>
          <ul class="utc-side__sub" ${open ? "" : "hidden"}>
            ${people
              .map(
                (person) => `<li><a href="./profile.html?id=${encodeURIComponent(person.id)}" class="${
                  document.body.dataset.person === person.id ? "is-active" : ""
                }">${escapeHtml(person.name)}</a></li>`
              )
              .join("")}
          </ul>
        </li>`;
    }).join("");

    const config = SIDEBARS[section] || SIDEBARS.about;
    const baseItems = (config.items || []).map(sidebarLink).join("");
    const directoryBlock =
      section === "about"
        ? `
            <li class="utc-side__item has-children ${directoryOpen ? "is-open" : ""}" data-root="directory">
              <div class="utc-side__row">
                <a href="./index.html" class="${page === "directory" ? "is-active" : ""}">Directory</a>
                <button type="button" class="utc-side__chevron" aria-expanded="${directoryOpen ? "true" : "false"}" aria-label="Toggle Directory">
                  <span aria-hidden="true"></span>
                </button>
              </div>
              <ul class="utc-side__sub" ${directoryOpen ? "" : "hidden"}>
                <li class="utc-side__item"><a href="./index.html" class="${page === "directory" ? "is-active" : ""}">Library Directory</a></li>
                ${deptItems}
              </ul>
            </li>`
        : "";

    const helpExtras =
      section === "help"
        ? `
          <div class="utc-sidebar__extras">
            <div id="utc-library-chat-widget" class="utc-sidebar-chat">
              <div class="utc-sidebar-chat__head">Chat with Us (not AI)</div>
              <div class="needs-js utc-sidebar-chat__body">
                <p class="utc-sidebar-chat__status">Connecting to a librarian...</p>
                <p class="utc-sidebar-chat__hint">Type to chat with someone from the UTC Library. Press ENTER to send.</p>
                <a class="utc-sidebar-chat__fallback" href="https://utc.libanswers.com/" target="_blank" rel="noopener">Open chat in a new window<span class="visually-hidden"> (opens in new window)</span></a>
              </div>
            </div>
            <div class="utc-sidebar-contact">
              <h3>Contact UTC Library</h3>
              <ul class="utc-sidebar-contact__list">
                <li>
                  <span class="utc-sidebar-contact__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M6.6 3.5h3.1l1 4.2-2 1.2a12.5 12.5 0 006.4 6.4l1.2-2 4.2 1v3.1c0 .8-.6 1.4-1.4 1.4A15.6 15.6 0 013.5 6.9c0-.8.6-1.4 1.4-1.4z"/></svg>
                  </span>
                  <span>Call <a href="tel:423-425-4501">(423) 425-4501</a></span>
                </li>
                <li>
                  <span class="utc-sidebar-contact__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 012 2v9a2 2 0 01-2 2H9l-4.5 3.2V17H4a2 2 0 01-2-2V6a2 2 0 012-2zm3.2 5.2v1.6h9.6V9.2H7.2zm0 3.2v1.6h6.4v-1.6H7.2z"/></svg>
                  </span>
                  <span>Text <a href="sms:423-454-4333">(423) 454-4333</a></span>
                </li>
                <li>
                  <span class="utc-sidebar-contact__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L3.8 6.7h16.4L12 12.2zm0 1.7l8.8-5.8V17H3.2V8.1L12 13.9z"/></svg>
                  </span>
                  <span><a href="mailto:library@utc.edu">library@utc.edu</a></span>
                </li>
                <li>
                  <span class="utc-sidebar-contact__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 4h11a3 3 0 013 3v5a3 3 0 01-3 3H9.8L6 18.5V15H4a3 3 0 01-3-3V7a3 3 0 013-3z"/></svg>
                  </span>
                  <span>Submit a <a href="https://utk.co1.qualtrics.com/jfe/form/SV_b3jPXZJSlppuLeS" target="_blank" rel="noopener">contact form<span class="visually-hidden"> (opens in new window)</span></a></span>
                </li>
              </ul>
              <div class="utc-sidebar-contact__actions">
                <a class="btn btn--gold" href="https://www.utc.edu/library/help/request-an-appointment" target="_blank" rel="noopener">Make An Appointment<span class="visually-hidden"> (opens in new window)</span></a>
                <a class="btn" href="https://go.utc.edu/library-forms-accessibility-assistance" target="_blank" rel="noopener">Request Accessibility Assistance<span class="visually-hidden"> (opens in new window)</span></a>
              </div>
            </div>
          </div>`
        : "";

    return `
      <aside class="utc-sidebar" aria-label="${escapeHtml(config.title)} menu">
        <button type="button" class="utc-sidebar__mobile-toggle" id="utc-sidebar-toggle" aria-expanded="false" aria-controls="utc-sidebar-panel">
          <span>In this section</span>
          <span class="utc-sidebar__mobile-toggle-icon" aria-hidden="true"></span>
        </button>
        <div class="utc-sidebar__panel" id="utc-sidebar-panel">
          <div class="utc-sidebar__title">${escapeHtml(config.title)}</div>
          <ul class="utc-side">
            ${baseItems}
            ${directoryBlock}
          </ul>
        </div>
        ${helpExtras}
      </aside>
    `;
  }

  function ensureHelpChatWidget() {
    if (section !== "help") return;
    if (document.querySelector('script[data-utc-libraryh3lp]')) return;
    const script = document.createElement("script");
    script.async = true;
    script.dataset.utcLibraryh3lp = "true";
    script.src = "https://libraryh3lp.com/js/libraryh3lp.js?14392";
    document.body.appendChild(script);
  }

  function helpHtml() {
    return `
      <a class="need-help" href="./contact.html" aria-label="Need Help? Ask a Librarian">
        <span class="need-help__text">Need Help?</span>
      </a>
    `;
  }

  function footerHtml() {
    return `
      <div class="site-footer__library">
        <div class="site-footer__inner">
          <div class="site-footer__brand">
            <h2 class="site-footer__title">Library</h2>
          </div>
          <ul class="site-footer__contacts">
            <li><a href="./hours.html">Library Hours</a></li>
            <li><span>Dept 6456</span></li>
            <li>
              <a href="https://www.google.com/maps/place/UTC+Library/@35.0474378,-85.300106,15z" target="_blank" rel="noopener">600 Douglas Street</a>
            </li>
            <li>
              <a href="tel:423-425-4501">
                <svg class="site-footer__inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011.05-.24c1.14.38 2.37.58 3.55.58a1 1 0 011 1V20a1 1 0 01-1 1C10.85 21 3 13.15 3 3.5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.18.2 2.41.58 3.55a1 1 0 01-.24 1.05L6.6 10.8z"/></svg>
                423-425-4501
              </a>
            </li>
            <li><a href="mailto:library@utc.edu">library@utc.edu</a></li>
          </ul>
          <ul class="site-footer__social" aria-label="Library social media">
            <li><a href="https://blog.utc.edu/library/" target="_blank" rel="noopener" aria-label="Library blog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 012 2v9a2 2 0 01-2 2H9l-4 3v-3H5a2 2 0 01-2-2V6a2 2 0 012-2zm2 4v2h10V8H7zm0 4v2h7v-2H7z"/></svg></a></li>
            <li><a href="https://www.youtube.com/@UTCLibrary" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 12.2s0-3.2-.4-4.7a3 3 0 00-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.4A3 3 0 001.4 7.5C1 9 1 12.2 1 12.2s0 3.2.4 4.7a3 3 0 002.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.4a3 3 0 002.1-2.1c.4-1.5.4-4.7.4-4.7zM9.8 15.5v-6.6l5.7 3.3-5.7 3.3z"/></svg></a></li>
            <li><a href="https://www.instagram.com/utclibrary/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 4.5A4.5 4.5 0 1016.5 12 4.5 4.5 0 0012 7.5zm5.75-.9a1.1 1.1 0 11-1.1 1.1 1.1 1.1 0 011.1-1.1zM12 9.5A2.5 2.5 0 1114.5 12 2.5 2.5 0 0112 9.5z"/></svg></a></li>
            <li><a href="https://www.facebook.com/UTCLibrary" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg></a></li>
          </ul>
        </div>
      </div>

      <div class="site-footer__campus">
        <div class="site-footer__inner site-footer__grid">
          <nav class="site-footer__col site-footer__col--audience" aria-label="Audience links">
            <ul>
              <li><a href="https://www.utc.edu/about/student-resources" target="_blank" rel="noopener">Students</a></li>
              <li><a href="https://www.utc.edu/faculty-staff" target="_blank" rel="noopener">Faculty and Staff</a></li>
              <li><a href="https://www.utc.edu/alumni" target="_blank" rel="noopener">Alumni and Friends</a></li>
              <li><a href="https://www.utc.edu/admission-aid/parents-and-families" target="_blank" rel="noopener">Parents</a></li>
              <li><a href="https://www.utc.edu/finance-and-administration/emergency-preparedness" target="_blank" rel="noopener">Emergency Preparedness</a></li>
              <li><a href="https://www.utc.edu/finance-and-administration/parking-and-transportation-services" target="_blank" rel="noopener">Parking</a></li>
              <li><a href="https://www.utc.edu/about/visit" target="_blank" rel="noopener">Visit</a></li>
            </ul>
          </nav>

          <div class="site-footer__visit">
            <a class="site-footer__map" href="https://www.utc.edu/about/maps-and-directions" target="_blank" rel="noopener">
              <img
                src="https://www.utc.edu/sites/default/files/2026-10/utc-footer-map-explore.png"
                alt="Illustrated map of the UTC campus"
                width="420"
                height="240"
                loading="lazy"
                decoding="async"
              />
            </a>
            <ul class="site-footer__campus-social" aria-label="University social media">
              <li><a href="https://www.utc.edu/" target="_blank" rel="noopener" aria-label="UTC home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6H11v6H6v-9H3l9-8z"/></svg></a></li>
              <li><a href="https://www.youtube.com/@UTChattanooga" target="_blank" rel="noopener" aria-label="UTC YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 12.2s0-3.2-.4-4.7a3 3 0 00-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.4A3 3 0 001.4 7.5C1 9 1 12.2 1 12.2s0 3.2.4 4.7a3 3 0 002.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.4a3 3 0 002.1-2.1c.4-1.5.4-4.7.4-4.7zM9.8 15.5v-6.6l5.7 3.3-5.7 3.3z"/></svg></a></li>
              <li><a href="https://www.instagram.com/utchattanooga/" target="_blank" rel="noopener" aria-label="UTC Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 4.5A4.5 4.5 0 1016.5 12 4.5 4.5 0 0012 7.5zm5.75-.9a1.1 1.1 0 11-1.1 1.1 1.1 1.1 0 011.1-1.1zM12 9.5A2.5 2.5 0 1114.5 12 2.5 2.5 0 0112 9.5z"/></svg></a></li>
              <li><a href="https://www.facebook.com/UTChattanooga" target="_blank" rel="noopener" aria-label="UTC Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg></a></li>
              <li><a href="https://x.com/UTChattanooga" target="_blank" rel="noopener" aria-label="UTC on X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h4.2l4 5.4L16.8 4H20l-6.2 7.2L20.5 20H16.3l-4.4-5.9L7.2 20H4l6.5-7.6L4 4z"/></svg></a></li>
              <li><a href="https://www.linkedin.com/school/university-of-tennessee-at-chattanooga/" target="_blank" rel="noopener" aria-label="UTC LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5H3.7V21h2.8V9.5zM5.1 3a1.8 1.8 0 100 3.6A1.8 1.8 0 005.1 3zM21 21h-2.8v-5.6c0-1.5-.5-2.5-1.8-2.5-1 0-1.5.7-1.8 1.3-.1.2-.1.5-.1.8V21H11.7s0-9.8 0-10.8h2.8v1.5c.4-.6 1.1-1.7 2.8-1.7 2 0 3.7 1.3 3.7 4.2V21z"/></svg></a></li>
              <li><a href="https://blog.utc.edu/" target="_blank" rel="noopener" aria-label="UTC blogs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 012 2v9a2 2 0 01-2 2H9l-4 3v-3H5a2 2 0 01-2-2V6a2 2 0 012-2zm2 4v2h10V8H7zm0 4v2h7v-2H7z"/></svg></a></li>
            </ul>
          </div>

          <nav class="site-footer__col site-footer__col--tools" aria-label="Campus tools">
            <ul>
              <li><a href="https://www.utc.edu/mymocsnet" target="_blank" rel="noopener">MyMocsNet</a></li>
              <li><a href="https://www.office.com/" target="_blank" rel="noopener">O365</a></li>
              <li><a href="https://password.utc.edu/" target="_blank" rel="noopener">Change Password</a></li>
              <li><a href="./index.html">People Directory</a></li>
              <li><a href="https://events.utc.edu/" target="_blank" rel="noopener">Event Calendar</a></li>
              <li><a href="https://www.utc.edu/finance-and-administration/human-resources/work-at-utc" target="_blank" rel="noopener">Work at UTC</a></li>
              <li><a href="https://auth.utc.edu/" target="_blank" rel="noopener">CAS Login</a></li>
            </ul>
          </nav>
        </div>
      </div>

      <div class="site-footer__legal">
        <div class="site-footer__inner site-footer__legal-stack">
          <p>
            <a href="https://www.utc.edu/about/contact" target="_blank" rel="noopener">Questions?</a>
            <span aria-hidden="true"> </span>
            © 2026 University of Tennessee at Chattanooga. All rights reserved.
          </p>
          <p>
            615 McCallie Avenue
            <span aria-hidden="true"> | </span>
            Chattanooga, TN 37403
            <span aria-hidden="true"> | </span>
            <a href="tel:423-425-4111">(423) 425-4111</a>
          </p>
          <p class="site-footer__legal-links">
            <a href="https://www.utc.edu/finance-and-administration/equity-and-inclusion/title-ix" target="_blank" rel="noopener">Title IX Statement</a>
            <span aria-hidden="true">|</span>
            <a href="https://www.utc.edu/about/privacy" target="_blank" rel="noopener">Privacy Statement</a>
            <span aria-hidden="true">|</span>
            <a href="https://www.utc.edu/about/accessibility" target="_blank" rel="noopener">Accessibility</a>
            <span aria-hidden="true">|</span>
            <a href="https://www.utc.edu/about/web-services" target="_blank" rel="noopener">Web Services</a>
          </p>
          <p class="site-footer__fineprint">
            A comprehensive, community-engaged campus of the
            <a href="https://tennessee.edu/" target="_blank" rel="noopener">University of Tennessee System</a>
            and partner in the
            <a href="https://www.tntransferpathway.org/" target="_blank" rel="noopener">Tennessee Transfer Pathway</a>.
          </p>
        </div>
      </div>
    `;
  }

  function mountChrome(peopleByDept = {}) {
    const headerHost = document.getElementById("site-header");
    if (headerHost) headerHost.innerHTML = headerHtml();

    const layout = document.getElementById("page-layout");
    if (layout && showSidebar) {
      const existing = layout.querySelector(".utc-sidebar");
      if (!existing) {
        layout.insertAdjacentHTML("afterbegin", sidebarHtml(peopleByDept));
      }
    }

    const footerHost = document.getElementById("site-footer") || document.querySelector("footer.site-footer");
    if (footerHost) {
      footerHost.id = "site-footer";
      footerHost.className = "site-footer";
      footerHost.innerHTML = footerHtml();
    }

    if (!document.querySelector(".need-help")) {
      document.body.insertAdjacentHTML("beforeend", helpHtml());
    }

    placeMobileSectionToggle();
    ensureHelpChatWidget();
    bindChrome();
  }

  function placeMobileSectionToggle() {
    const tools = document.querySelector(".utc-libnav__tools");
    const libnavInner = document.querySelector(".utc-libnav__inner");
    const sidebar = document.querySelector(".utc-sidebar");
    const sectionToggle = document.getElementById("utc-sidebar-toggle");
    const panel = document.getElementById("utc-sidebar-panel");
    if (!tools || !libnavInner || !sidebar || !sectionToggle || !panel) return;

    const mobile = window.matchMedia("(max-width: 1100px)").matches;
    let sectionMenu = document.getElementById("utc-libnav-section-menu");

    if (mobile) {
      sectionToggle.classList.add("utc-libnav__section");
      if (sectionToggle.parentElement !== tools) tools.appendChild(sectionToggle);

      if (!sectionMenu) {
        sectionMenu = document.createElement("div");
        sectionMenu.className = "utc-libnav__section-menu";
        sectionMenu.id = "utc-libnav-section-menu";
        libnavInner.appendChild(sectionMenu);
      }
      if (panel.parentElement !== sectionMenu) sectionMenu.appendChild(panel);
    } else {
      document.body.classList.remove("sidebar-open");
      sectionToggle.classList.remove("utc-libnav__section");
      sectionToggle.setAttribute("aria-expanded", "false");
      if (sectionToggle.parentElement !== sidebar) sidebar.insertBefore(sectionToggle, sidebar.firstChild);
      if (panel.parentElement !== sidebar) {
        const extras = sidebar.querySelector(".utc-sidebar__extras");
        if (extras) sidebar.insertBefore(panel, extras);
        else sidebar.appendChild(panel);
      }
      sectionMenu?.remove();
    }
  }

  function bindChrome() {
    const searchToggle = document.getElementById("utc-search-toggle");
    const searchPanel = document.getElementById("utc-search-panel");
    searchToggle?.addEventListener("click", () => {
      const open = searchPanel.hasAttribute("hidden");
      if (open) searchPanel.removeAttribute("hidden");
      else searchPanel.setAttribute("hidden", "");
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open) document.getElementById("utc-site-search")?.focus();
    });

    const mobileToggle = document.getElementById("utc-mobile-nav-toggle");
    const navList = document.getElementById("utc-libnav-list");
    mobileToggle?.addEventListener("click", () => {
      const open = !navList.classList.contains("is-open");
      navList.classList.toggle("is-open", open);
      mobileToggle.setAttribute("aria-expanded", String(open));
      if (open) {
        document.body.classList.remove("sidebar-open");
        document.getElementById("utc-sidebar-toggle")?.setAttribute("aria-expanded", "false");
      }
    });

    document.querySelectorAll(".utc-libnav__dropdown-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const li = btn.closest(".has-dropdown");
        const open = !li.classList.contains("is-open");
        document.querySelectorAll(".utc-libnav .has-dropdown").forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(".utc-libnav__dropdown-btn")?.setAttribute("aria-expanded", "false");
        });
        li.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    document.querySelectorAll(".utc-side__chevron").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".has-children");
        const sub = item.querySelector(":scope > .utc-side__sub");
        const open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
        if (sub) sub.hidden = !open;
      });
    });

    const sideToggle = document.getElementById("utc-sidebar-toggle");
    sideToggle?.addEventListener("click", (event) => {
      event.stopPropagation();
      const open = !document.body.classList.contains("sidebar-open");
      document.body.classList.toggle("sidebar-open", open);
      sideToggle.setAttribute("aria-expanded", String(open));
      if (open) {
        navList?.classList.remove("is-open");
        mobileToggle?.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".has-dropdown")) {
        document.querySelectorAll(".utc-libnav .has-dropdown").forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(".utc-libnav__dropdown-btn")?.setAttribute("aria-expanded", "false");
        });
      }
      if (
        document.body.classList.contains("sidebar-open") &&
        !event.target.closest("#utc-sidebar-toggle") &&
        !event.target.closest("#utc-libnav-section-menu")
      ) {
        document.body.classList.remove("sidebar-open");
        sideToggle?.setAttribute("aria-expanded", "false");
      }
    });

    window.matchMedia("(max-width: 1100px)").addEventListener("change", placeMobileSectionToggle);
  }

  async function init() {
    let peopleByDept = {};
    try {
      const data =
        window.UTC_DIRECTORY_DATA ||
        (await fetch("staff-data.json", { cache: "no-store" }).then((r) => r.json()));
      peopleByDept = data.people.reduce((acc, person) => {
        (acc[person.department] ||= []).push(person);
        return acc;
      }, {});

      // Resolve active department from profile person id when needed
      if (!document.body.dataset.dept && document.body.dataset.person) {
        const person = data.people.find((p) => p.id === document.body.dataset.person);
        const dept = data.departments.find((d) => d.name === person?.department);
        if (dept) document.body.dataset.dept = dept.slug;
      }
    } catch (_) {
      // Sidebar still works without nested people.
    }
    mountChrome(peopleByDept);

    // Directory search from header
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q && document.getElementById("search")) {
      const input = document.getElementById("search");
      input.value = q;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
