/**
 * Portfolio Admin Panel — Supabase Auth (Email/Password + optional TOTP MFA)
 * Strict XSS safety: all dynamic text is rendered using textContent.
 */
(function () {
  const cfg = window.PORTFOLIO_SUPABASE_CONFIG || {};
  const configured = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const bucket = cfg.STORAGE_BUCKET || "portfolio-media";
  let sb = null;
  let currentUser = null;
  let pendingFactorId = null;
  let enrollFactorId = null;
  let editorState = { table: null, id: null };

  const loginView = document.getElementById("login-view");
  const mfaView = document.getElementById("mfa-view");
  const dashboardView = document.getElementById("dashboard-view");
  const logoutBtn = document.getElementById("logout-btn");
  const setupBanner = document.getElementById("setup-banner");
  const loginForm = document.getElementById("login-form");
  const loginError = document.getElementById("login-error");
  const mfaForm = document.getElementById("mfa-form");
  const mfaError = document.getElementById("mfa-error");
  const toastEl = document.getElementById("admin-toast");
  const modalEl = document.getElementById("editor-modal");
  const editorTitle = document.getElementById("editor-title");
  const editorBody = document.getElementById("editor-body");
  const editorForm = document.getElementById("editor-form");

  // Theme sync
  const storedTheme = localStorage.getItem("theme") || "light";
  if (storedTheme === "dark") document.body.classList.add("dark-theme");
  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
  });

  if (typeof feather !== "undefined") feather.replace();

  function toast(message, isError) {
    toastEl.textContent = message;
    toastEl.className = "admin-toast" + (isError ? " error" : "");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.add("hidden"), 3200);
  }

  function safeUrl(url) {
    if (!url) return "";
    const trimmed = String(url).trim();
    if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
    if (/^[a-zA-Z0-9_\-./]+$/.test(trimmed)) return trimmed;
    return "";
  }

  function showView(name) {
    loginView.classList.toggle("hidden", name !== "login");
    mfaView.classList.toggle("hidden", name !== "mfa");
    dashboardView.classList.toggle("hidden", name !== "dashboard");
    logoutBtn.classList.toggle("hidden", name === "login");
  }

  function csvToArr(val) {
    return String(val || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function linesToArr(val) {
    return String(val || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  // ---- Field Definitions for CRUD Modals ----
  const SCHEMAS = {
    projects: {
      label: "Project",
      orderBy: { col: "sort_order", asc: true },
      fields: [
        { name: "title", label: "Title", type: "text", required: true },
        { name: "description", label: "Description", type: "textarea", rows: 3, required: true },
        { name: "image_url", label: "Image URL or Upload", type: "image" },
        { name: "demo_url", label: "Demo URL", type: "text" },
        { name: "code_url", label: "Code / Secondary URL", type: "text" },
        // report_url requires: ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS report_url text NOT NULL DEFAULT '';
        { name: "tags", label: "Filter Tags (comma-separated: Cybersecurity, AI / GenAI, Frontend, API Integration, Technical Report)", type: "csv" },
        { name: "tech", label: "Tech Badges (comma-separated)", type: "csv" },
        { name: "sort_order", label: "Sort Order", type: "number", default: 10 },
        // featured_home requires: ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;
        // { name: "featured_home", label: "Feature in Homepage Selected Work (shows top 3)", type: "checkbox", default: false },
        { name: "published", label: "Published", type: "checkbox", default: true },
      ],
    },
    certificates: {
      label: "Certificate",
      orderBy: { col: "created_at", asc: false },
      secondaryOrderBy: { col: "rank", asc: true },
      fields: [
        { name: "title", label: "Certificate Title", type: "text", required: true },
        { name: "organization", label: "Organization / Issuer", type: "text", required: true },
        { name: "issue_date", label: "Display Date (e.g. Dec 2025)", type: "text" },
        { name: "issue_ym", label: "Sort Date YYYY-MM (e.g. 2025-12)", type: "text" },
        { name: "image_url", label: "Certificate Image URL or Upload", type: "image" },
        { name: "categories", label: "Categories (comma-separated: Cybersecurity, AI, Cloud, Development)", type: "csv" },
        { name: "badge", label: "Primary Pill Label", type: "text", default: "Cybersecurity" },
        { name: "rank", label: "Priority Rank (tie-breaker; lower shows first)", type: "number", default: 0 },
        { name: "featured", label: "Featured badge", type: "checkbox", default: false },
        { name: "published", label: "Published", type: "checkbox", default: true },
      ],
    },
    experience: {
      label: "Experience / Event",
      orderBy: { col: "sort_order", asc: true },
      fields: [
        {
          name: "kind",
          label: "Section",
          type: "select",
          options: [
            { value: "work", label: "Work / Internship" },
            { value: "community", label: "Community / Club" },
            { value: "event", label: "Conference / Site Visit" },
          ],
          default: "work",
        },
        { name: "role", label: "Role / Event Title", type: "text", required: true },
        { name: "company", label: "Company / Organizer", type: "text", required: true },
        { name: "duration", label: "Date / Location", type: "text" },
        { name: "description", label: "Description", type: "textarea", rows: 3 },
        { name: "highlights", label: "Bullet Highlights (one per line)", type: "lines" },
        { name: "image_url", label: "Event Photo URL or Upload", type: "image" },
        { name: "link_url", label: "External Link (e.g. LinkedIn post)", type: "text" },
        { name: "link_label", label: "Link Label", type: "text", default: "LinkedIn Post" },
        { name: "sort_order", label: "Sort Order", type: "number", default: 10 },
        // featured_home requires: ALTER TABLE public.experience ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;
        // { name: "featured_home", label: "Feature in Homepage Selected Work (shows top 3)", type: "checkbox", default: false },
        { name: "published", label: "Published", type: "checkbox", default: true },
      ],
    },
    articles: {
      label: "Article",
      orderBy: { col: "created_at", asc: false },
      fields: [
        { name: "title", label: "Title", type: "text", required: true },
        { name: "slug", label: "Slug (unique, e.g. owasp-llm-notes)", type: "text", required: true },
        { name: "excerpt", label: "Short Excerpt", type: "textarea", rows: 2 },
        { name: "external_url", label: "Existing HTML Page (optional, e.g. tls-handshake.html)", type: "text" },
        { name: "content_md", label: "Article Body (used if no HTML page set)", type: "textarea", rows: 8 },
        { name: "tags", label: "Tags (comma-separated: GenAI, Security, Cloud, Networking, Writing)", type: "csv" },
        { name: "read_time", label: "Read Time (e.g. 6 min read)", type: "text", default: "6 min read" },
        { name: "published_date", label: "Display Date (e.g. Dec 2026)", type: "text" },
        { name: "featured_home", label: "Feature on Homepage (shows top 2)", type: "checkbox", default: false },
        { name: "published", label: "Published", type: "checkbox", default: true },
      ],
    },
    labs: {
      label: "AI Lab Card",
      orderBy: { col: "sort_order", asc: true },
      fields: [
        { name: "title", label: "Title", type: "text", required: true },
        { name: "description", label: "Description", type: "textarea", rows: 3, required: true },
        { name: "url", label: "Target URL (e.g. prompt-injection-lab.html)", type: "text", required: true },
        { name: "icon", label: "Feather Icon Name (e.g. shield, cpu, terminal, database)", type: "text", default: "cpu" },
        { name: "cta_label", label: "Link Text (e.g. Launch simulator)", type: "text", default: "Explore" },
        { name: "sort_order", label: "Sort Order", type: "number", default: 10 },
        // featured_home requires: ALTER TABLE public.labs ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;
        // { name: "featured_home", label: "Feature in Homepage Selected Work (shows top 3)", type: "checkbox", default: false },
        { name: "published", label: "Published", type: "checkbox", default: true },
      ],
    },
  };

  // ---- Init ----
  if (!configured || typeof window.supabase === "undefined") {
    setupBanner.classList.remove("hidden");
    loginForm.querySelectorAll("input, button").forEach((el) => (el.disabled = true));
    return;
  }

  sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

  async function checkSession() {
    const { data } = await sb.auth.getSession();
    if (!data || !data.session) {
      showView("login");
      return;
    }
    currentUser = data.session.user;

    // If user enrolled TOTP, enforce MFA challenge before showing dashboard
    const { data: aalData } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aalData && aalData.nextLevel === "aal2" && aalData.currentLevel !== "aal2") {
      const { data: factors } = await sb.auth.mfa.listFactors();
      const totp = (factors && factors.totp || []).find((f) => f.status === "verified");
      if (totp) {
        pendingFactorId = totp.id;
        showView("mfa");
        return;
      }
    }

    showView("dashboard");
    loadAll();
  }

  // ---- Auth Events ----
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.classList.add("hidden");
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const btn = document.getElementById("login-submit-btn");
    btn.disabled = true;
    btn.textContent = "Signing in...";

    const { error } = await sb.auth.signInWithPassword({ email, password });
    btn.disabled = false;
    btn.textContent = "Sign In";

    if (error) {
      loginError.textContent = error.message;
      loginError.classList.remove("hidden");
      return;
    }
    document.getElementById("login-password").value = "";
    await checkSession();
  });

  mfaForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    mfaError.classList.add("hidden");
    const code = document.getElementById("mfa-code").value.trim();
    const { data: chal, error: cErr } = await sb.auth.mfa.challenge({ factorId: pendingFactorId });
    if (cErr) {
      mfaError.textContent = cErr.message;
      mfaError.classList.remove("hidden");
      return;
    }
    const { error: vErr } = await sb.auth.mfa.verify({
      factorId: pendingFactorId,
      challengeId: chal.id,
      code,
    });
    if (vErr) {
      mfaError.textContent = vErr.message;
      mfaError.classList.remove("hidden");
      return;
    }
    document.getElementById("mfa-code").value = "";
    showView("dashboard");
    loadAll();
  });

  logoutBtn.addEventListener("click", async () => {
    await sb.auth.signOut();
    currentUser = null;
    showView("login");
    toast("Signed out.");
  });

  // ---- Tabs ----
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".admin-panel-section").forEach((s) => s.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
    });
  });

  document.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => openEditor(btn.dataset.add, null));
  });

  // ---- Data Loaders ----
  async function loadAll() {
    // Check if the optional migrations (featured_home & report_url) have been applied
    const [{ error: fhErr }, { error: repErr }] = await Promise.all([
      sb.from("projects").select("featured_home").limit(1),
      sb.from("projects").select("report_url").limit(1),
    ]);
    const hasFeaturedHome = !fhErr;
    const hasReportUrl = !repErr;
    const banner = document.getElementById("missing-cols-banner");
    if (banner) banner.classList.toggle("hidden", hasFeaturedHome && hasReportUrl);

    if (hasReportUrl && !SCHEMAS.projects.fields.find((f) => f.name === "report_url")) {
      const codeIdx = SCHEMAS.projects.fields.findIndex((f) => f.name === "code_url");
      SCHEMAS.projects.fields.splice(codeIdx >= 0 ? codeIdx + 1 : 4, 0, {
        name: "report_url",
        label: "Technical Report / PDF (upload or URL)",
        type: "file",
      });
    }

    // If migration applied, re-enable featured_home fields in SCHEMAS
    if (hasFeaturedHome) {
      if (!SCHEMAS.projects.fields.find((f) => f.name === "featured_home")) {
        SCHEMAS.projects.fields.splice(-1, 0, { name: "featured_home", label: "Feature in Homepage Selected Work (shows top 3)", type: "checkbox", default: false });
      }
      if (!SCHEMAS.experience.fields.find((f) => f.name === "featured_home")) {
        SCHEMAS.experience.fields.splice(-1, 0, { name: "featured_home", label: "Feature in Homepage Selected Work (shows top 3)", type: "checkbox", default: false });
      }
      if (!SCHEMAS.labs.fields.find((f) => f.name === "featured_home")) {
        SCHEMAS.labs.fields.splice(-1, 0, { name: "featured_home", label: "Feature in Homepage Selected Work (shows top 3)", type: "checkbox", default: false });
      }
    }

    await Promise.all([
      loadSettings(),
      loadList("projects"),
      loadList("certificates"),
      loadList("experience"),
      loadList("articles"),
      loadList("labs"),
      loadSecurityPanel(),
    ]);
    if (typeof feather !== "undefined") feather.replace();
  }

  async function loadSettings() {
    const { data, error } = await sb.from("site_settings").select("*");
    if (error) {
      toast("Failed to load site settings: " + error.message, true);
      return;
    }
    const map = {};
    (data || []).forEach((row) => (map[row.key] = row.value || {}));
    const home = map.home || {};
    const about = map.about || {};

    document.getElementById("home-status-pill").value = home.status_pill || "";
    document.getElementById("home-description").value = home.hero_description || "";
    document.getElementById("home-typed").value = (home.typed_phrases || []).join(", ");
    document.getElementById("home-email").value = home.contact_email || "";
    document.getElementById("home-phone").value = home.contact_phone || "";
    document.getElementById("home-github").value = home.github_url || "";
    document.getElementById("home-linkedin").value = home.linkedin_url || "";
    document.getElementById("home-stats").value = JSON.stringify(home.stats || [], null, 2);

    const sp = home.security_practice || {};
    document.getElementById("home-thm-rank").value = sp.thm_rank || "Top 15%";
    document.getElementById("home-thm-meta").value = sp.thm_meta || "1,022 events last year · 20+ rooms completed";
    document.getElementById("home-thm-url").value = sp.thm_url || "https://tryhackme.com/p/misterjpandey";
    document.getElementById("home-ps-status").value = sp.ps_status || "Starting";
    document.getElementById("home-ps-meta").value = sp.ps_meta || "Web Security Academy — hands-on AppSec labs in progress";
    document.getElementById("home-ps-url").value = sp.ps_url || "https://portswigger.net/web-security";

    document.getElementById("about-paragraphs").value = (about.paragraphs || []).join("\n\n");
    document.getElementById("about-education").value = JSON.stringify(about.education || [], null, 2);
  }

  document.getElementById("home-settings-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    let stats = [];
    try {
      stats = JSON.parse(document.getElementById("home-stats").value || "[]");
      if (!Array.isArray(stats)) throw new Error("Stats must be a JSON array.");
    } catch (err) {
      toast("Invalid stats JSON: " + err.message, true);
      return;
    }
    const value = {
      status_pill: document.getElementById("home-status-pill").value.trim(),
      hero_description: document.getElementById("home-description").value.trim(),
      typed_phrases: csvToArr(document.getElementById("home-typed").value),
      contact_email: document.getElementById("home-email").value.trim(),
      contact_phone: document.getElementById("home-phone").value.trim(),
      github_url: document.getElementById("home-github").value.trim(),
      linkedin_url: document.getElementById("home-linkedin").value.trim(),
      stats,
      security_practice: {
        thm_rank: document.getElementById("home-thm-rank").value.trim(),
        thm_meta: document.getElementById("home-thm-meta").value.trim(),
        thm_url: document.getElementById("home-thm-url").value.trim(),
        ps_status: document.getElementById("home-ps-status").value.trim(),
        ps_meta: document.getElementById("home-ps-meta").value.trim(),
        ps_url: document.getElementById("home-ps-url").value.trim(),
      },
    };
    const { error } = await sb.from("site_settings").upsert({ key: "home", value, updated_at: new Date().toISOString() });
    if (error) return toast(error.message, true);
    toast("Homepage settings saved.");
  });

  document.getElementById("about-settings-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    let education = [];
    try {
      education = JSON.parse(document.getElementById("about-education").value || "[]");
      if (!Array.isArray(education)) throw new Error("Education must be a JSON array.");
    } catch (err) {
      toast("Invalid education JSON: " + err.message, true);
      return;
    }
    const paragraphs = document
      .getElementById("about-paragraphs")
      .value.split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const { error } = await sb.from("site_settings").upsert({
      key: "about",
      value: { paragraphs, education },
      updated_at: new Date().toISOString(),
    });
    if (error) return toast(error.message, true);
    toast("About settings saved.");
  });

  async function loadList(table) {
    const schema = SCHEMAS[table];
    const container = document.getElementById("list-" + table);
    container.textContent = "Loading...";

    let query = sb
      .from(table)
      .select("*")
      .order(schema.orderBy.col, { ascending: schema.orderBy.asc });
    if (schema.secondaryOrderBy) {
      query = query.order(schema.secondaryOrderBy.col, { ascending: schema.secondaryOrderBy.asc });
    }
    const { data, error } = await query;

    container.textContent = "";
    if (error) {
      const p = document.createElement("p");
      p.className = "admin-error";
      p.textContent = "Error: " + error.message;
      container.appendChild(p);
      return;
    }

    if (!data || data.length === 0) {
      const p = document.createElement("p");
      p.style.color = "var(--muted-foreground)";
      p.textContent = "No items yet. Click Add to create one.";
      container.appendChild(p);
      return;
    }

    data.forEach((item) => {
      const card = document.createElement("div");
      card.className = "admin-item-card";

      const left = document.createElement("div");
      left.className = "admin-item-left";

      if (item.image_url) {
        const img = document.createElement("img");
        img.className = "admin-thumb";
        img.src = safeUrl(item.image_url);
        img.alt = "";
        left.appendChild(img);
      }

      const info = document.createElement("div");
      info.className = "admin-item-info";

      const title = document.createElement("div");
      title.className = "admin-item-title";
      title.textContent = item.title || item.role || "(Untitled)";
      info.appendChild(title);

      const meta = document.createElement("div");
      meta.className = "admin-item-meta";

      const status = document.createElement("span");
      status.className = "admin-pill " + (item.published === false ? "admin-pill-amber" : "admin-pill-green");
      status.textContent = item.published === false ? "Draft" : "Live";
      meta.appendChild(status);

      if (item.featured || item.featured_home) {
        const fp = document.createElement("span");
        fp.className = "admin-pill admin-pill-amber";
        fp.textContent = "Featured";
        meta.appendChild(fp);
      }

      const detail = document.createElement("span");
      if (table === "certificates") detail.textContent = `${item.organization} · ${item.issue_date}`;
      else if (table === "experience") detail.textContent = `${(item.kind || "").toUpperCase()} · ${item.company} · ${item.duration}`;
      else if (table === "articles") detail.textContent = `${item.published_date || "No date"} · ${item.read_time}`;
      else if (table === "labs") detail.textContent = item.url;
      else detail.textContent = (item.tags || []).join(", ");
      meta.appendChild(detail);

      info.appendChild(meta);
      left.appendChild(info);

      const actions = document.createElement("div");
      actions.className = "admin-item-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-outline btn-sm";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => openEditor(table, item));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-sm btn-danger";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => deleteItem(table, item));

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      card.appendChild(left);
      card.appendChild(actions);
      container.appendChild(card);
    });
  }

  async function deleteItem(table, item) {
    const name = item.title || item.role || "this item";
    if (!confirm(`Delete "${name}" permanently?`)) return;
    const { error } = await sb.from(table).delete().eq("id", item.id);
    if (error) return toast(error.message, true);
    toast("Deleted successfully.");
    loadList(table);
  }

  // ---- Modal CRUD Editor ----
  function openEditor(table, item) {
    const schema = SCHEMAS[table];
    editorState = { table, id: item ? item.id : null };
    editorTitle.textContent = (item ? "Edit " : "Add ") + schema.label;
    editorBody.textContent = "";

    schema.fields.forEach((f) => {
      const group = document.createElement("div");
      group.className = "admin-form-group";
      const val = item ? item[f.name] : f.default;

      if (f.type === "checkbox") {
        const label = document.createElement("label");
        label.className = "admin-check-row";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = f.name;
        input.checked = Boolean(val);
        const span = document.createElement("span");
        span.textContent = f.label;
        label.appendChild(input);
        label.appendChild(span);
        group.appendChild(label);
      } else {
        const label = document.createElement("label");
        label.textContent = f.label;
        label.htmlFor = "field-" + f.name;
        group.appendChild(label);

        if (f.type === "textarea" || f.type === "lines") {
          const ta = document.createElement("textarea");
          ta.id = "field-" + f.name;
          ta.name = f.name;
          ta.rows = f.rows || 3;
          ta.className = "admin-textarea";
          ta.required = Boolean(f.required);
          ta.value = f.type === "lines" ? (Array.isArray(val) ? val.join("\n") : "") : (val || "");
          group.appendChild(ta);
        } else if (f.type === "select") {
          const sel = document.createElement("select");
          sel.id = "field-" + f.name;
          sel.name = f.name;
          sel.className = "admin-select";
          f.options.forEach((opt) => {
            const o = document.createElement("option");
            o.value = opt.value;
            o.textContent = opt.label;
            if (val === opt.value) o.selected = true;
            sel.appendChild(o);
          });
          group.appendChild(sel);
        } else if (f.type === "image") {
          const input = document.createElement("input");
          input.id = "field-" + f.name;
          input.name = f.name;
          input.type = "text";
          input.className = "admin-input";
          input.value = val || "";
          input.placeholder = "images/example.png or upload below";
          group.appendChild(input);

          const file = document.createElement("input");
          file.type = "file";
          file.accept = "image/*";
          file.style.marginTop = "0.45rem";
          file.addEventListener("change", async () => {
            if (!file.files || !file.files[0]) return;
            const uploadedUrl = await uploadImage(table, file.files[0]);
            if (uploadedUrl) {
              input.value = uploadedUrl;
              toast("Image uploaded.");
            }
          });
          group.appendChild(file);

          const hint = document.createElement("span");
          hint.className = "admin-hint";
          hint.textContent = "Uploads directly to your Supabase Storage bucket (" + bucket + ").";
          group.appendChild(hint);
        } else if (f.type === "file") {
          const input = document.createElement("input");
          input.id = "field-" + f.name;
          input.name = f.name;
          input.type = "text";
          input.className = "admin-input";
          input.value = val || "";
          input.placeholder = "https://... or reports/file.pdf or upload below";
          group.appendChild(input);

          const file = document.createElement("input");
          file.type = "file";
          file.accept = ".pdf,.doc,.docx,.md,.txt,image/*";
          file.style.marginTop = "0.45rem";
          file.addEventListener("change", async () => {
            if (!file.files || !file.files[0]) return;
            const uploadedUrl = await uploadFile("reports", file.files[0], 15);
            if (uploadedUrl) {
              input.value = uploadedUrl;
              toast("Report file uploaded.");
            }
          });
          group.appendChild(file);

          const hint = document.createElement("span");
          hint.className = "admin-hint";
          hint.textContent = "Optional: upload a PDF/DOC/DOCX/MD report (max 15 MB) to Supabase Storage, or paste a report URL (e.g. reports/my-report.pdf). Shown as a Report (PDF) button beside Demo & Code, and in Technical Report Writing.";
          group.appendChild(hint);
        } else {
          const input = document.createElement("input");
          input.id = "field-" + f.name;
          input.name = f.name;
          input.type = f.type === "number" ? "number" : "text";
          input.className = "admin-input";
          input.required = Boolean(f.required);
          input.value = f.type === "csv" ? (Array.isArray(val) ? val.join(", ") : "") : (val !== undefined && val !== null ? val : "");
          group.appendChild(input);
        }
      }
      editorBody.appendChild(group);
    });

    modalEl.classList.remove("hidden");
  }

  async function uploadImage(folder, file) {
    return uploadFile(folder, file, 5);
  }

  async function uploadFile(folder, file, maxMb) {
    if (file.size > maxMb * 1024 * 1024) {
      toast(`File must be under ${maxMb} MB.`, true);
      return null;
    }
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${folder}/${Date.now()}_${safeName}`;
    const { error } = await sb.storage.from(bucket).upload(path, file, { upsert: false });
    if (error) {
      toast("Upload failed: " + error.message, true);
      return null;
    }
    const { data } = sb.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  function closeEditor() {
    modalEl.classList.add("hidden");
    editorState = { table: null, id: null };
  }

  document.getElementById("editor-close").addEventListener("click", closeEditor);
  document.getElementById("editor-cancel").addEventListener("click", closeEditor);

  editorForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { table, id } = editorState;
    if (!table) return;
    const schema = SCHEMAS[table];
    const payload = {};

    schema.fields.forEach((f) => {
      const el = editorForm.elements[f.name];
      if (!el) return;
      if (f.type === "checkbox") payload[f.name] = el.checked;
      else if (f.type === "number") payload[f.name] = Number(el.value) || 0;
      else if (f.type === "csv") payload[f.name] = csvToArr(el.value);
      else if (f.type === "lines") payload[f.name] = linesToArr(el.value);
      else payload[f.name] = el.value.trim();
    });

    const saveBtn = document.getElementById("editor-save");
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";

    const res = id
      ? await sb.from(table).update(payload).eq("id", id)
      : await sb.from(table).insert(payload);

    saveBtn.disabled = false;
    saveBtn.textContent = "Save";

    if (res.error) {
      toast(res.error.message, true);
      return;
    }
    toast(id ? "Updated successfully." : "Added successfully.");
    closeEditor();
    loadList(table);
  });

  // ---- Optional Google Authenticator (TOTP) Management ----
  async function loadSecurityPanel() {
    const statusEl = document.getElementById("security-status");
    const listEl = document.getElementById("mfa-factors-list");
    listEl.textContent = "";

    const { data: aalData } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    const { data: factorsData } = await sb.auth.mfa.listFactors();
    const verified = ((factorsData && factorsData.totp) || []).filter((f) => f.status === "verified");

    const currentLevel = aalData ? aalData.currentLevel : "aal1";
    statusEl.textContent = `Signed in as ${currentUser ? currentUser.email : "admin"} · Session level: ${currentLevel.toUpperCase()} (${verified.length > 0 ? "Google Authenticator enabled" : "Password only — 2FA optional"}).`;

    // Show a one-time reminder to disable public signups if not already dismissed
    if (!document.getElementById("signup-warning")) {
      const warn = document.createElement("p");
      warn.id = "signup-warning";
      warn.style.cssText = "margin-top:0.75rem;padding:0.75rem 1rem;border-radius:var(--radius);background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);font-size:0.83rem;line-height:1.5;color:var(--foreground);";
      warn.innerHTML = '<strong>Reminder:</strong> Go to <strong>Supabase → Authentication → Sign In / Providers</strong> and turn <strong>OFF</strong> "Allow new users to sign up" to lock down your project. This prevents anyone from creating accounts on your Supabase project.';
      statusEl.parentNode.insertBefore(warn, statusEl.nextSibling);
    }

    verified.forEach((f) => {
      const row = document.createElement("div");
      row.className = "admin-item-card";
      const left = document.createElement("div");
      left.className = "admin-item-title";
      left.textContent = f.friendly_name || "Google Authenticator (TOTP)";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm btn-danger";
      btn.textContent = "Remove 2FA";
      btn.addEventListener("click", async () => {
        if (!confirm("Remove Google Authenticator from this account?")) return;
        const { error } = await sb.auth.mfa.unenroll({ factorId: f.id });
        if (error) return toast(error.message, true);
        toast("2FA removed.");
        loadSecurityPanel();
      });
      row.appendChild(left);
      row.appendChild(btn);
      listEl.appendChild(row);
    });
  }

  document.getElementById("mfa-enroll-btn").addEventListener("click", async () => {
    const { data, error } = await sb.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "Google Authenticator",
    });
    if (error) {
      toast("Could not start 2FA setup: " + error.message, true);
      return;
    }
    enrollFactorId = data.id;
    document.getElementById("mfa-qr-img").src = data.totp.qr_code;
    document.getElementById("mfa-secret-text").textContent = data.totp.secret;
    document.getElementById("mfa-qr-panel").classList.remove("hidden");
  });

  document.getElementById("mfa-enroll-verify-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const code = document.getElementById("mfa-enroll-code").value.trim();
    const { data: chal, error: cErr } = await sb.auth.mfa.challenge({ factorId: enrollFactorId });
    if (cErr) return toast(cErr.message, true);
    const { error: vErr } = await sb.auth.mfa.verify({
      factorId: enrollFactorId,
      challengeId: chal.id,
      code,
    });
    if (vErr) return toast(vErr.message, true);
    toast("Google Authenticator enabled!");
    document.getElementById("mfa-qr-panel").classList.add("hidden");
    document.getElementById("mfa-enroll-code").value = "";
    loadSecurityPanel();
  });

  checkSession();
})();
