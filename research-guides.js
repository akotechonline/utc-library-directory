(function () {
  const BASE = "https://guides.lib.utc.edu/";

  // [title, slug, type, optional keywords]
  const GUIDES = [
    ["Accounting", "accounting", "subject"],
    ["Anthropology", "anthropology", "subject"],
    ["Art", "art", "subject"],
    ["Biological and Environmental Sciences", "biology", "subject", "biology environmental science"],
    ["Business and Management", "business", "subject", "business"],
    ["Chemistry", "chemistry", "subject"],
    ["Communication", "communication", "subject"],
    ["Computer Science", "compsci", "subject", "cs programming"],
    ["Counselor Education Program", "counseling", "subject"],
    ["Criminal Justice", "criminaljustice", "subject", "crmj"],
    ["Economics", "economics", "subject"],
    ["Education", "education", "subject"],
    ["Engineering", "engineering", "subject"],
    ["English", "english", "subject", "literature writing"],
    ["Film Resources", "film", "subject", "movies"],
    ["Finance and Investment", "finance", "subject"],
    ["Geography", "geography", "subject"],
    ["Geology", "geology", "subject"],
    ["Health and Human Performance", "HealthHP", "subject", "hhp exercise"],
    ["History", "history", "subject"],
    ["Interior Architecture and Design", "interior_design", "subject"],
    ["Languages", "languages", "subject"],
    ["Law", "law", "subject"],
    ["Learning and Leadership", "learn-lead", "subject"],
    ["Management", "management", "subject"],
    ["Marketing", "marketing", "subject"],
    ["Master of Public Health Program", "mph", "subject", "mph health"],
    ["Mathematics", "math", "subject", "math"],
    ["Modern East Asian History", "modern-east-asia", "subject", "china japan korea"],
    ["Music", "music", "subject"],
    ["Nursing and Medical", "nursing", "subject", "health medicine"],
    ["Nutrition and Dietetics", "nutrition", "subject"],
    ["Occupational Therapy", "ot", "subject", "ot"],
    ["Philosophy", "philosophy", "subject"],
    ["Physical Therapy", "pt", "subject", "pt"],
    ["Physics and Astronomy", "physics", "subject"],
    ["Political Science and Public Service", "polisci", "subject"],
    ["Psychology", "psychology", "subject"],
    ["RN to BSN Gateway Program", "rn-bsn", "subject", "nursing"],
    ["Religion", "religion", "subject"],
    ["Social Work", "socialwork", "subject"],
    ["Sociology", "sociology", "subject"],
    ["Theatre and Speech", "theatre", "subject"],
    ["Women's Studies", "womens-studies", "subject"],

    ["COMM 4200: Senior Seminar", "comm4200", "course", "comm"],
    ["Criminal Justice Research Methodology", "crmj3110", "course", "crmj 3110"],
    ["EDUC 2010: Education in the United States", "educ-2010", "course", "educ"],
    ["ENGL 1010, 1011, & 1020: Rhetoric and Composition I & II", "rhetoric_and_composition", "course", "engl composition"],
    ["ENGL 2820: Scientific Writing", "ENGL2820", "course", "engl"],
    ["HHP 3100 Applied Research Methods (SORT Students)", "hhp-3100-SORT", "course", "hhp"],
    ["HHP 3700: Research Methods in Exercise Science and Health Promotion", "hhp-3700", "course", "hhp"],
    ["HIST 2010: Making the United States", "hist2010mackay", "course", "hist"],
    ["HIST 4850: History of Modern Iran", "hist4850", "course", "hist"],
    ["MGT 4380: International Management", "mgt4380", "course", "mgt"],
    ["MKT 3620: Integrated Marketing Communications", "MKT3620", "course", "mkt"],
    ["MUS 1110: Introduction to Music", "MUS1110", "course", "mus"],
    ["OCTH 7105: Evidence-Based Practice", "OT7105", "course", "octh occupational therapy"],
    ["PSPS 3000: Research Methods", "psps-3000", "course", "psps"],
    ["PSY 2020: Research Methodology", "PSY2020", "course", "psy psychology"],
    ["THSP 1090: Public Speaking", "publicspeaking", "course", "thsp speech"],

    ["A Moc's First Year Library Links", "amocsfirstyear", "topic", "freshman new student"],
    ["UTC Library Starter Guide", "librarystarterguide", "topic", "start new student"],
    ["Library Support for Research Assignments", "support-for-research-assignments", "topic", "faculty"],
    ["APA 7: Citing Sources", "apa7citingsources", "topic", "citation citing"],
    ["Chicago Style: How to Cite Sources", "chicago-workshop", "topic", "citation citing"],
    ["Citing AI-Generated Content", "cite-ai", "topic", "citation chatgpt"],
    ["Citing Sources", "citing", "topic", "mla apa chicago citation"],
    ["Annotated Bibliography", "annotated-bibliography", "topic", "writing"],
    ["Literature Reviews", "literature-reviews", "topic", "writing"],
    ["How to Read a Scholarly Article", "how-to-read", "topic", "research"],
    ["Evidence-Based Practice: An Introduction", "evidence-based-practice", "topic", "ebp nursing health"],
    ["Searching the Literature: A Guide for Nurses", "nursing-literature-search-guide", "topic", "nursing cinahl pubmed"],
    ["Primary Sources", "primary-sources", "topic", "history archives"],
    ["Data and Statistics", "data-and-statistics", "topic", "datasets"],
    ["News and Media Literacy", "media-literacy", "topic", "fake news misinformation"],
    ["News and Newspapers", "news", "topic"],
    ["Popular Magazines", "magazines", "topic"],
    ["Encyclopedias and Dictionaries", "encyclopedias-dictionaries", "topic", "reference"],
    ["Multi-subject Databases", "multisubject", "topic", "databases"],
    ["Database Access Help", "database-access-help", "topic", "login off campus"],
    ["EBooks", "ebooks", "topic", "books"],
    ["Ebooks and Audiobooks at Overdrive and Libby", "overdrive", "topic", "audiobooks libby"],
    ["EJournal Collections", "ejournalcollections", "topic", "journals"],
    ["Conference Proceedings", "conferences", "topic"],
    ["Theses and Dissertations", "theses", "topic", "thesis graduate"],
    ["Microfilm and Microfiche", "microfilm-microfiche", "topic"],
    ["Streaming Media", "audio-video", "topic", "video films"],
    ["E-Collection Trials", "trials", "topic", "trial databases"],
    ["New Content at the UTC Library", "NewResources", "topic", "new"],
    ["UTC Digital Collections", "digital-collections", "topic", "archives"],
    ["Chattanooga Indigenous Resources", "chatt-indigenous-resources", "topic", "native"],
    ["Open Access", "openaccess", "topic", "oa free"],
    ["Zotero", "zotero", "topic", "citation manager"],
    ["EndNote: A Beginner's Guide", "EndNoteGuide", "topic", "citation manager"],
    ["Careers and Test Preparation", "careersandtests", "topic", "gre lsat mcat career"],
    ["Zines", "zines", "topic"],
    ["Rock Climbing Resources", "climbing", "topic"],
    ["Perspectives on Death and Dying", "death-dying", "topic"],
    ["Music About Space", "musicaboutspace", "topic"],
    ["UTC Votes: UTC Guide to Voting", "UTC_votes", "topic", "election"],
    ["Holiday Reads @ UTC", "holidayreads", "topic", "reading list"],
    ["Spooky Movies @ UTC", "SpookyMovies", "topic", "halloween film"],

    ["Adobe Audition: Multi-track Editing for Radio and Podcasting", "audition", "topic", "studio audio"],
    ["Adobe Express", "adobe-express", "topic", "studio design"],
    ["Adobe Photoshop Basics", "photoshopbasics", "topic", "studio design"],
    ["Adobe Premiere Pro Basics", "adobepremiere", "topic", "studio video"],
    ["Autodesk Fusion: 3D Modeling Basics", "fusion360", "topic", "studio 3d"],
    ["SketchUp: Getting Started", "sketchup-tutorial", "topic", "studio 3d"],
    ["SVG Vector Files for Laser and Vinyl Cutters", "creatingsvgs", "topic", "studio makerspace"],
    ["Introduction to Studio Multimedia Software", "studiosoftware", "topic", "studio"],
    ["Introduction to the Library Studio Equipment", "studioequipment", "topic", "studio"],
    ["Multimodal Assignments: Audio", "multimodal-audio", "topic", "studio"],
    ["Multimodal Assignments: Graphic Design", "multimodal-graphic", "topic", "studio"],
    ["Multimodal Assignments: Video", "multimodal-video", "topic", "studio"],
    ["Podcasting: Planning and Recording", "AudioforPodcasting", "topic", "studio audio"],
    ["DIY At-Home Recording", "at-home-recording-studio", "topic", "studio audio"],
    ["Recording Recitals and Concerts", "recording-recitals-concerts", "topic", "studio audio"],
    ["Photo Documentation for Portfolios", "portfoliodocumentation", "topic", "studio photo"],
    ["Royalty Free Media", "find-media", "topic", "images music"],
    ["Microsoft Excel Basics", "excel-basics", "topic", "software"],
    ["Microsoft PowerPoint Basics", "powerpoint-basics", "topic", "software"],
    ["Microsoft Word Basics", "word-basics", "topic", "software"],
    ["Second Floor Computer Lab and Software Help", "second-floor-computer-lab-and-software-help", "topic", "software computers"],
    ["Organize Your Group Online Workshop", "organize-your-group", "topic", "workshop"],
    ["Organize Your Life Online Workshop", "organize-your-life", "topic", "workshop"]
  ];

  const TYPE_LABEL = { subject: "Subject", course: "Course", topic: "Topic" };

  // Topic guides are grouped so the long list is easier to scan.
  const TOPIC_CATS = [
    { id: "research", label: "Research & citing" },
    { id: "collections", label: "Collections & databases" },
    { id: "studio", label: "Studio & media" },
    { id: "software", label: "Software & workshops" },
    { id: "interest", label: "Reading lists & special interest" }
  ];

  const CAT_SLUGS = {
    research: [
      "amocsfirstyear", "librarystarterguide", "support-for-research-assignments", "apa7citingsources",
      "chicago-workshop", "cite-ai", "citing", "annotated-bibliography", "literature-reviews", "how-to-read",
      "evidence-based-practice", "nursing-literature-search-guide", "primary-sources", "data-and-statistics",
      "media-literacy", "zotero", "EndNoteGuide", "careersandtests"
    ],
    collections: [
      "news", "magazines", "encyclopedias-dictionaries", "multisubject", "database-access-help", "ebooks",
      "overdrive", "ejournalcollections", "conferences", "theses", "microfilm-microfiche", "audio-video",
      "trials", "NewResources", "digital-collections", "chatt-indigenous-resources", "openaccess"
    ],
    software: [
      "excel-basics", "powerpoint-basics", "word-basics", "second-floor-computer-lab-and-software-help",
      "organize-your-group", "organize-your-life"
    ],
    interest: ["zines", "climbing", "death-dying", "musicaboutspace", "UTC_votes", "holidayreads", "SpookyMovies"]
  };

  const slugToCat = {};
  Object.entries(CAT_SLUGS).forEach(([cat, slugs]) => slugs.forEach((s) => { slugToCat[s] = cat; }));

  const POPULAR = [
    { label: "Nursing", q: "nursing" },
    { label: "Business", q: "business" },
    { label: "Education", q: "education" },
    { label: "Psychology", q: "psychology" },
    { label: "English", q: "english" },
    { label: "Engineering", q: "engineering" },
    { label: "Citing (APA/MLA)", q: "citing" },
    { label: "Studio & media", q: "studio" }
  ];

  const grid = document.getElementById("rg-grid");
  const empty = document.getElementById("rg-empty");
  const status = document.getElementById("rg-status");
  const clearBtn = document.getElementById("rg-clear");
  const searchInput = document.getElementById("rg-search");
  const searchForm = document.getElementById("rg-search-form");
  const startSection = document.querySelector(".rg-start");
  const catRow = document.getElementById("rg-cats");
  const popularRow = document.getElementById("rg-popular");
  const tabs = Array.from(document.querySelectorAll(".rg-tab"));

  if (!grid || !searchInput) return;

  const state = { type: "subject", cat: "all", query: "" };

  const sorted = GUIDES.slice().sort((a, b) =>
    a[0].localeCompare(b[0], "en", { sensitivity: "base", numeric: true })
  );

  function norm(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  }

  const items = sorted.map(([title, slug, type, keywords]) => {
    const cat = type === "topic" ? slugToCat[slug] || "studio" : null;
    return {
      title,
      slug,
      type,
      cat,
      haystack: norm(`${title} ${keywords || ""} ${TYPE_LABEL[type]} ${cat ? (TOPIC_CATS.find((c) => c.id === cat) || {}).label : ""}`)
    };
  });

  function terms() {
    return norm(state.query).split(/\s+/).filter(Boolean);
  }

  function textMatch(item, termList) {
    return termList.every((term) => item.haystack.includes(term));
  }

  function matches(item) {
    if (state.type !== "all" && item.type !== state.type) return false;
    if (state.type === "topic" && state.cat !== "all" && item.cat !== state.cat) return false;
    return textMatch(item, terms());
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function highlight(title) {
    const termList = terms();
    const safe = escapeHtml(title);
    if (!termList.length) return safe;
    const pattern = termList
      .filter((t) => t.length > 1)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");
    if (!pattern) return safe;
    return safe.replace(new RegExp(`(${pattern})`, "gi"), "<mark>$1</mark>");
  }

  function renderCats() {
    const show = state.type === "topic";
    catRow.hidden = !show;
    if (!show) return;
    const termList = terms();
    const base = items.filter((i) => i.type === "topic" && textMatch(i, termList));
    const chips = [{ id: "all", label: "All topics" }, ...TOPIC_CATS].map((c) => {
      const count = c.id === "all" ? base.length : base.filter((i) => i.cat === c.id).length;
      const active = state.cat === c.id;
      return `<button type="button" class="rg-chip${active ? " is-active" : ""}" data-cat="${c.id}" aria-pressed="${active}"${count === 0 && !active ? " disabled" : ""}>${c.label} <span>${count}</span></button>`;
    });
    catRow.innerHTML = chips.join("");
  }

  function renderCounts() {
    const termList = terms();
    const counts = { all: 0, subject: 0, course: 0, topic: 0 };
    items.forEach((item) => {
      if (textMatch(item, termList)) {
        counts.all += 1;
        counts[item.type] += 1;
      }
    });
    document.querySelectorAll("[data-count]").forEach((el) => {
      el.textContent = counts[el.dataset.count];
    });
    return counts;
  }

  function render() {
    const searching = state.query.trim().length > 0;
    const counts = renderCounts();
    const visible = items.filter(matches);

    // While searching, results move up: hide the "Start here" block.
    if (startSection) startSection.hidden = searching;

    renderCats();

    grid.innerHTML = visible
      .map(
        (item) => `
        <li class="rg-card-wrap">
          <a class="rg-card rg-card--${item.type}" href="${BASE}${item.slug}" target="_blank" rel="noopener">
            <span class="rg-card__type">${TYPE_LABEL[item.type]}${item.cat ? ` · ${(TOPIC_CATS.find((c) => c.id === item.cat) || {}).label}` : ""}</span>
            <span class="rg-card__title">${highlight(item.title)}<span class="visually-hidden"> (opens in new window)</span></span>
            <span class="rg-card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6L13 5z"/></svg>
            </span>
          </a>
        </li>`
      )
      .join("");

    empty.hidden = visible.length > 0;
    grid.hidden = visible.length === 0;

    const label = state.type === "all" ? "guides" : `${TYPE_LABEL[state.type].toLowerCase()} guides`;
    let message = searching
      ? `${visible.length} ${label} match “${state.query.trim()}”`
      : `Showing ${visible.length} ${label}`;

    // If this tab has nothing but other tabs do, say so and offer a one-click fix.
    const hint = document.getElementById("rg-hint");
    if (hint) {
      if (visible.length === 0 && counts.all > 0 && state.type !== "all") {
        hint.hidden = false;
        hint.textContent = `Show ${counts.all} match${counts.all === 1 ? "" : "es"} in all guides`;
      } else {
        hint.hidden = true;
      }
    }

    status.textContent = message;
    clearBtn.hidden = !searching;
  }

  function setType(type, { keepCat = false } = {}) {
    state.type = type;
    if (!keepCat) state.cat = "all";
    tabs.forEach((tab) => {
      const active = tab.dataset.type === type;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    render();
  }

  function runQuery(query, { scroll = false } = {}) {
    searchInput.value = query;
    state.query = query;
    // A search should look across every guide type.
    if (query.trim() && state.type !== "all") setType("all");
    else render();
    if (scroll) {
      document.getElementById("rg-browse-heading")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => setType(tab.dataset.type));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const index = tabs.indexOf(tab);
      const next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      setType(next.dataset.type);
    });
  });

  catRow.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cat]");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    render();
  });

  document.getElementById("rg-hint")?.addEventListener("click", () => setType("all"));

  popularRow.innerHTML = POPULAR.map(
    (p) => `<button type="button" class="rg-popular__btn" data-q="${escapeHtml(p.q)}">${escapeHtml(p.label)}</button>`
  ).join("");

  popularRow.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-q]");
    if (btn) runQuery(btn.dataset.q, { scroll: true });
  });

  searchInput.addEventListener("input", () => runQuery(searchInput.value));

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runQuery(searchInput.value, { scroll: true });
  });

  clearBtn.addEventListener("click", () => {
    runQuery("");
    setType("subject");
    searchInput.focus();
  });

  // Press "/" anywhere to jump to the search box.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^(input|textarea|select)$/i.test(document.activeElement?.tagName || "")) return;
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  const initial = new URLSearchParams(location.search).get("q");
  if (initial) runQuery(initial);
  else setType("subject");
})();