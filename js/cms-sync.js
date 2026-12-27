/**
 * Public CMS Sync — Hydrates portfolio pages from Supabase (Read-Only).
 * Falls back silently to the existing static HTML if Supabase is not yet
 * configured or temporarily unreachable.
 *
 * Security: uses DOM APIs + textContent only (no innerHTML with DB data).
 */
(async function () {
  const cfg = window.PORTFOLIO_SUPABASE_CONFIG || {};
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || typeof window.supabase === "undefined") {
    console.warn("[cms-sync] Supabase not configured or CDN script unavailable; showing static HTML fallback.");
    return;
  }

  const sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  const rawPath = window.location.pathname.replace(/\\/g, "/");
  const cleanPath = rawPath.replace(/\/+$/, "").replace(/\.html$/i, "") || "/";

  const isAbout = cleanPath.endsWith("/about");
  const isProjects = cleanPath.endsWith("/projects");
  const isExperience = cleanPath.endsWith("/experience");
  const isCertificates = cleanPath.endsWith("/certificates");
  const isArticles = cleanPath.endsWith("/genai-lab/articles") || cleanPath.endsWith("/genai-lab/articles/index");
  const isAiLab = !isArticles && (cleanPath.endsWith("/genai-lab") || cleanPath.endsWith("/genai-lab/index"));
  const isHome = !isAbout && !isProjects && !isExperience && !isCertificates && !isArticles && !isAiLab &&
    !cleanPath.includes("/genai-lab") &&
    (cleanPath === "/" || cleanPath.endsWith("/index") || rawPath.endsWith("/"));

  function safeUrl(url) {
    if (!url) return "";
    const t = String(url).trim();
    if (/^(https?:|mailto:|tel:)/i.test(t)) return t;
    if (/^[a-zA-Z0-9_\-./]+$/.test(t)) return t;
    return "";
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function refreshIcons() {
    if (typeof feather !== "undefined") feather.replace();
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url);
  }

  function openArticleModal(article) {
    let modal = document.getElementById("cms-article-modal");
    const closeModal = () => {
      if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
      }
    };
    if (!modal) {
      modal = el("div", "modal");
      modal.id = "cms-article-modal";
      modal.style.display = "flex";

      const content = el("div", "modal-content");
      const header = el("div", "modal-header");
      const title = el("h3");
      title.id = "cms-article-title";
      const closeBtn = el("button", "close-modal", "×");
      closeBtn.setAttribute("aria-label", "Close article");
      closeBtn.style.fontSize = "1.5rem";
      closeBtn.addEventListener("click", closeModal);
      header.appendChild(title);
      header.appendChild(closeBtn);

      const body = el("div", "modal-body");
      body.id = "cms-article-body";
      body.style.whiteSpace = "pre-wrap";
      body.style.lineHeight = "1.7";

      content.appendChild(header);
      content.appendChild(body);
      modal.appendChild(content);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.style.display === "flex") closeModal();
      });
      document.body.appendChild(modal);
    }
    document.getElementById("cms-article-title").textContent = article.title;
    document.getElementById("cms-article-body").textContent = article.content_md || article.excerpt || "";
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  try {
    // ---- HOMEPAGE ----
    if (isHome) {
      const [{ data: homeRow }, { data: expRows }, { data: artRows }, { data: projRows }] = await Promise.all([
        sb.from("site_settings").select("value").eq("key", "home").maybeSingle(),
        sb.from("experience").select("*").eq("published", true).order("sort_order", { ascending: true }),
        sb.from("articles").select("*").eq("published", true).eq("featured_home", true).order("created_at", { ascending: false }).limit(2),
        sb.from("projects").select("*").eq("published", true).order("sort_order", { ascending: true }),
      ]);

      if (homeRow && homeRow.value) {
        const h = homeRow.value;
        const pillSpan = document.querySelector(".status-pill > span:last-child");
        if (pillSpan && h.status_pill) pillSpan.textContent = h.status_pill;
        const desc = document.querySelector(".hero-description");
        if (desc && h.hero_description) desc.textContent = h.hero_description;
        if (Array.isArray(h.stats) && h.stats.length) {
          const pg = document.querySelector(".proof-grid");
          if (pg) {
            pg.textContent = "";
            h.stats.forEach((s) => {
              const item = el("div", "proof-item");
              item.appendChild(el("span", "proof-value", s.value));
              item.appendChild(el("span", "proof-label", s.label));
              pg.appendChild(item);
            });
          }
        }

        // Hands-on security practice (TryHackMe & PortSwigger)
        if (h.security_practice) {
          const sp = h.security_practice;
          const thmRank = document.getElementById("thm-rank-badge");
          const thmMeta = document.getElementById("thm-meta");
          const thmLink = document.getElementById("thm-link");
          const contactThm = document.getElementById("contact-thm-btn");
          if (thmRank && sp.thm_rank) thmRank.textContent = sp.thm_rank;
          if (thmMeta && sp.thm_meta) thmMeta.textContent = sp.thm_meta;
          if (sp.thm_url && safeUrl(sp.thm_url)) {
            if (thmLink) thmLink.href = safeUrl(sp.thm_url);
            if (contactThm) contactThm.href = safeUrl(sp.thm_url);
          }
          const psStatus = document.getElementById("ps-status-badge");
          const psMeta = document.getElementById("ps-meta");
          const psLink = document.getElementById("ps-link");
          if (psStatus && sp.ps_status) psStatus.textContent = sp.ps_status;
          if (psMeta && sp.ps_meta) psMeta.textContent = sp.ps_meta;
          if (psLink && sp.ps_url && safeUrl(sp.ps_url)) psLink.href = safeUrl(sp.ps_url);
        }

        // Contact details synced from Admin Panel
        if (h.contact_email) {
          const mailVal = document.getElementById("contact-email-value");
          const mailLink = document.getElementById("contact-email-link");
          const copyBtn = document.getElementById("copy-email-btn");
          if (mailVal) mailVal.textContent = h.contact_email;
          if (mailLink) mailLink.href = "mailto:" + h.contact_email;
          if (copyBtn) copyBtn.setAttribute("data-email", h.contact_email);
        }
        if (h.contact_phone) {
          const phoneVal = document.querySelector('#contact a[href*="wa.me"] .contact-item-value');
          if (phoneVal) phoneVal.textContent = h.contact_phone;
        }
        if (h.github_url && safeUrl(h.github_url)) {
          const gh = document.querySelector('#contact a[href*="github.com"]');
          if (gh) gh.href = safeUrl(h.github_url);
        }
        if (h.linkedin_url && safeUrl(h.linkedin_url)) {
          const li = document.querySelector('#contact a[href*="linkedin.com"]');
          if (li) li.href = safeUrl(h.linkedin_url);
        }
      }

      const isReportTag = (p) =>
        Array.isArray(p.tags) &&
        p.tags.some((t) => {
          const norm = String(t).trim().toLowerCase();
          return norm === "technical report" || norm === "technical report writing" || norm === "report";
        });

      const hasReportFile = (p) => Boolean(p && safeUrl(p.report_url));

      function appendReportButton(footer, url, label) {
        const reportHref = safeUrl(url);
        if (!reportHref) return;
        const a = el("a", "btn btn-outline btn-sm");
        const ic = el("i", "icon-sm");
        ic.setAttribute("data-feather", "file-text");
        a.appendChild(ic);
        a.appendChild(document.createTextNode(" " + label));
        a.href = reportHref;
        if (isExternal(reportHref) || /\.(pdf|docx?|md)$/i.test(reportHref)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        footer.appendChild(a);
      }

      // Homepage Selected Work (top 3 featured, or first 3 published if column not added yet)
      if (Array.isArray(projRows) && projRows.length) {
        const regularHome = projRows.filter((p) => !isReportTag(p));
        const homeProjGrid = document.getElementById("home-projects-grid");
        if (homeProjGrid && regularHome.length) {
          const featured = regularHome.filter((p) => p.featured_home === true);
          const pick = (featured.length ? featured : regularHome).slice(0, 3);
          homeProjGrid.textContent = "";
          pick.forEach((p) => {
            const card = el("div", "card project-card");
            if (p.image_url) {
              const imgWrap = el("div", "project-image");
              const img = el("img");
              img.src = safeUrl(p.image_url);
              img.alt = p.title;
              img.loading = "lazy";
              imgWrap.appendChild(img);
              card.appendChild(imgWrap);
            }
            const content = el("div", "project-content");
            content.appendChild(el("h3", "project-title", p.title));
            content.appendChild(el("p", "project-description", p.description || ""));
            const tags = el("div", "project-tags");
            (p.tags || []).forEach((t) => tags.appendChild(el("span", "tag", t)));
            content.appendChild(tags);
            const tech = el("div", "project-tech");
            (p.tech || []).forEach((t) => tech.appendChild(el("span", "tech-badge", t)));
            content.appendChild(tech);
            card.appendChild(content);

            const footer = el("div", "project-footer");
            const demoHref = safeUrl(p.demo_url);
            if (demoHref) {
              const a = el("a", "btn btn-primary btn-sm", isExternal(demoHref) ? "Live Demo" : "Open");
              a.href = demoHref;
              if (isExternal(demoHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
              footer.appendChild(a);
            }
            const codeHref = safeUrl(p.code_url);
            if (codeHref) {
              const a = el("a", "btn btn-outline btn-sm", isExternal(codeHref) ? "Code" : "Explore");
              a.href = codeHref;
              if (isExternal(codeHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
              footer.appendChild(a);
            }
            appendReportButton(footer, p.report_url, "Report (PDF)");
            card.appendChild(footer);
            homeProjGrid.appendChild(card);
          });
        }

        // Homepage Technical Report Writing section (standalone reports + projects with report_url)
        const homeReportsGrid = document.getElementById("home-reports-grid");
        const homeReportsEmpty = document.getElementById("home-reports-empty");
        if (homeReportsGrid) {
          const homeReports = projRows.filter((p) => hasReportFile(p) || isReportTag(p)).slice(0, 3);
          homeReportsGrid.textContent = "";
          if (homeReports.length) {
            homeReports.forEach((p) => {
              const card = el("div", "card project-card");
              if (p.image_url) {
                const imgWrap = el("div", "project-image");
                const img = el("img");
                img.src = safeUrl(p.image_url);
                img.alt = p.title;
                img.loading = "lazy";
                imgWrap.appendChild(img);
                card.appendChild(imgWrap);
              }
              const content = el("div", "project-content");
              content.appendChild(el("h3", "project-title", p.title));
              content.appendChild(el("p", "project-description", p.description || ""));
              const tags = el("div", "project-tags");
              (p.tags || []).forEach((t) => tags.appendChild(el("span", "tag", t)));
              content.appendChild(tags);
              card.appendChild(content);

              const footer = el("div", "project-footer");
              const primaryReport = safeUrl(p.report_url) || (isReportTag(p) ? safeUrl(p.demo_url) : "");
              if (primaryReport) {
                const a = el("a", "btn btn-primary btn-sm");
                const ic = el("i", "icon-sm");
                ic.setAttribute("data-feather", "file-text");
                a.appendChild(ic);
                a.appendChild(document.createTextNode(" Read Report (PDF)"));
                a.href = primaryReport;
                if (isExternal(primaryReport) || /\.(pdf|docx?|md)$/i.test(primaryReport)) {
                  a.target = "_blank";
                  a.rel = "noopener noreferrer";
                }
                footer.appendChild(a);
              }
              const demoHref = safeUrl(p.demo_url);
              if (demoHref && demoHref !== primaryReport) {
                const a = el("a", "btn btn-outline btn-sm", isExternal(demoHref) ? "Live Demo" : "Open");
                a.href = demoHref;
                if (isExternal(demoHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
                footer.appendChild(a);
              }
              card.appendChild(footer);
              homeReportsGrid.appendChild(card);
            });
            if (homeReportsEmpty) homeReportsEmpty.classList.add("hidden");
          } else if (homeReportsEmpty) {
            homeReportsEmpty.classList.remove("hidden");
          }
        }
      }

      if (Array.isArray(expRows) && expRows.length) {
        const grids = document.querySelectorAll(".experience-section .experience-grid");
        const work = expRows.filter((x) => x.kind === "work");
        const comm = expRows.filter((x) => x.kind === "community");
        function fillExp(grid, rows) {
          if (!grid || !rows.length) return;
          grid.textContent = "";
          rows.forEach((r) => {
            const card = el("div", "card experience-card");
            card.appendChild(el("h4", "experience-role", r.role));
            card.appendChild(el("p", "experience-company", r.company));
            const dur = el("p", "experience-duration");
            const ic = el("i", "icon-sm");
            ic.setAttribute("data-feather", "calendar");
            dur.appendChild(ic);
            dur.appendChild(document.createTextNode(" " + (r.duration || "")));
            card.appendChild(dur);
            card.appendChild(el("p", "experience-description", r.description || ""));
            grid.appendChild(card);
          });
        }
        fillExp(grids[0], work);
        fillExp(grids[1], comm);
      }

      if (Array.isArray(artRows) && artRows.length) {
        const ag = document.querySelector(".home-articles-grid");
        if (ag) {
          ag.textContent = "";
          artRows.forEach((a) => {
            const rawUrl = (a.external_url || "").trim();
            let href = "genai-lab/articles/index.html";
            if (rawUrl) {
              href = isExternal(rawUrl) || rawUrl.startsWith("genai-lab/")
                ? safeUrl(rawUrl)
                : safeUrl("genai-lab/articles/" + rawUrl.replace(/^\/+/, ""));
            }
            const card = el("a", "card home-article-card");
            card.href = href || "genai-lab/articles/index.html";
            if (isExternal(card.href)) {
              card.target = "_blank";
              card.rel = "noopener noreferrer";
            }
            const tags = el("div", "home-article-tags");
            (a.tags || []).forEach((t) => tags.appendChild(el("span", "tag", t)));
            card.appendChild(tags);
            card.appendChild(el("h3", "home-article-title", a.title));
            card.appendChild(el("p", "home-article-excerpt", a.excerpt || ""));
            const meta = el("div", "home-article-meta");
            const rt = el("span");
            const ci = el("i", "icon-sm");
            ci.setAttribute("data-feather", "clock");
            rt.appendChild(ci);
            rt.appendChild(document.createTextNode(" " + (a.read_time || "5 min read")));
            const rd = el("span", "home-article-read", "Read article ");
            const ai = el("i", "icon-sm");
            ai.setAttribute("data-feather", "arrow-right");
            rd.appendChild(ai);
            meta.appendChild(rt);
            meta.appendChild(rd);
            card.appendChild(meta);
            ag.appendChild(card);
          });
        }
      }
      refreshIcons();
    }

    // ---- ABOUT ----
    else if (isAbout) {
      const { data: row } = await sb.from("site_settings").select("value").eq("key", "about").maybeSingle();
      if (row && row.value) {
        const a = row.value;
        const textBox = document.querySelector(".about-text");
        if (textBox && Array.isArray(a.paragraphs) && a.paragraphs.length) {
          textBox.textContent = "";
          a.paragraphs.forEach((p) => textBox.appendChild(el("p", "", p)));
          const cta = el("p");
          cta.appendChild(el("strong", "", "Let's connect and innovate together!"));
          textBox.appendChild(cta);
        }
        const tl = document.querySelector(".education-timeline");
        if (tl && Array.isArray(a.education) && a.education.length) {
          tl.textContent = "";
          a.education.forEach((ed) => {
            const card = el("div", "card education-card");
            const hd = el("div", "education-header");
            hd.appendChild(el("h3", "education-degree", ed.degree));
            hd.appendChild(el("span", "education-year", ed.year));
            card.appendChild(hd);
            card.appendChild(el("p", "education-institution", ed.institution));
            card.appendChild(el("p", "education-description", ed.description));
            tl.appendChild(card);
          });
        }
      }
    }

    // ---- PROJECTS & TECHNICAL REPORTS ----
    else if (isProjects) {
      const { data } = await sb.from("projects").select("*").eq("published", true).order("sort_order", { ascending: true });
      const grid = document.querySelector(".projects-grid");
      const reportsGrid = document.getElementById("technical-reports-grid");
      const reportsEmpty = document.getElementById("reports-empty-state");

      const isReportTag = (p) =>
        Array.isArray(p.tags) &&
        p.tags.some((t) => {
          const norm = String(t).trim().toLowerCase();
          return norm === "technical report" || norm === "technical report writing" || norm === "report";
        });

      const hasReportFile = (p) => Boolean(p && safeUrl(p.report_url));

      function buildProjectCard(p, reportMode) {
        const card = el("div", "card project-card");
        card.dataset.tags = (p.tags || []).join(",");
        if (p.image_url) {
          const imgWrap = el("div", "project-image");
          const img = el("img");
          img.src = safeUrl(p.image_url);
          img.alt = p.title;
          img.loading = "lazy";
          imgWrap.appendChild(img);
          card.appendChild(imgWrap);
        }
        const content = el("div", "project-content");
        content.appendChild(el("h3", "project-title", p.title));
        content.appendChild(el("p", "project-description", p.description || ""));
        const tags = el("div", "project-tags");
        (p.tags || []).forEach((t) => tags.appendChild(el("span", "tag", t)));
        content.appendChild(tags);
        const tech = el("div", "project-tech");
        (p.tech || []).forEach((t) => tech.appendChild(el("span", "tech-badge", t)));
        content.appendChild(tech);
        card.appendChild(content);

        const footer = el("div", "project-footer");
        const demoHref = safeUrl(p.demo_url);
        const reportHref = safeUrl(p.report_url);

        if (reportMode) {
          const primaryHref = reportHref || demoHref;
          if (primaryHref) {
            const a = el("a", "btn btn-primary btn-sm");
            const ic = el("i", "icon-sm");
            ic.setAttribute("data-feather", "file-text");
            a.appendChild(ic);
            a.appendChild(document.createTextNode(" Read Report (PDF)"));
            a.href = primaryHref;
            if (isExternal(primaryHref) || /\.(pdf|docx?|md)$/i.test(primaryHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            footer.appendChild(a);
          }
          if (demoHref && demoHref !== primaryHref) {
            const a = el("a", "btn btn-outline btn-sm", "Demo");
            a.href = demoHref;
            if (isExternal(demoHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            footer.appendChild(a);
          }
          const codeHref = safeUrl(p.code_url);
          if (codeHref) {
            const a = el("a", "btn btn-outline btn-sm", "Code");
            a.href = codeHref;
            if (isExternal(codeHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            footer.appendChild(a);
          }
        } else {
          if (demoHref) {
            const a = el("a", "btn btn-primary btn-sm", "Demo");
            a.href = demoHref;
            if (isExternal(demoHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            footer.appendChild(a);
          }
          const codeHref = safeUrl(p.code_url);
          if (codeHref) {
            const a = el("a", "btn btn-outline btn-sm", "Code");
            a.href = codeHref;
            if (isExternal(codeHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            footer.appendChild(a);
          }
          if (reportHref) {
            const a = el("a", "btn btn-outline btn-sm");
            const ic = el("i", "icon-sm");
            ic.setAttribute("data-feather", "file-text");
            a.appendChild(ic);
            a.appendChild(document.createTextNode(" Report (PDF)"));
            a.href = reportHref;
            if (isExternal(reportHref) || /\.(pdf|docx?|md)$/i.test(reportHref)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            footer.appendChild(a);
          }
        }
        card.appendChild(footer);
        return card;
      }

      if (Array.isArray(data) && data.length) {
        const regularProjects = data.filter((p) => !isReportTag(p));
        const reports = data.filter((p) => hasReportFile(p) || isReportTag(p));

        if (grid && regularProjects.length) {
          grid.textContent = "";
          regularProjects.forEach((p) => grid.appendChild(buildProjectCard(p, false)));
          if (typeof setupProjectFilters === "function") setupProjectFilters();
        }

        if (reportsGrid) {
          reportsGrid.textContent = "";
          if (reports.length) {
            reports.forEach((r) => reportsGrid.appendChild(buildProjectCard(r, true)));
            if (reportsEmpty) reportsEmpty.classList.add("hidden");
          } else if (reportsEmpty) {
            reportsEmpty.classList.remove("hidden");
          }
        }
        refreshIcons();
      }
    }

    // ---- EXPERIENCE EVENTS ----
    else if (isExperience) {
      const { data } = await sb.from("experience").select("*").eq("published", true).eq("kind", "event").order("sort_order", { ascending: true });
      const grid = document.querySelector(".experience-grid");
      if (grid && Array.isArray(data) && data.length) {
        grid.textContent = "";
        data.forEach((ev) => {
          const card = el("div", "card experience-card exp-layout");
          const left = el("div", "exp-left");
          left.appendChild(el("h2", "experience-role", ev.role));
          left.appendChild(el("p", "experience-company", ev.company));
          const dur = el("div", "experience-duration");
          const ic = el("i", "icon-sm");
          ic.setAttribute("data-feather", "calendar");
          dur.appendChild(ic);
          dur.appendChild(el("span", "", ev.duration || ""));
          left.appendChild(dur);
          left.appendChild(el("p", "experience-description", ev.description || ""));
          if (Array.isArray(ev.highlights) && ev.highlights.length) {
            const ul = el("ul", "experience-list");
            ev.highlights.forEach((h) => ul.appendChild(el("li", "", h)));
            left.appendChild(ul);
          }
          if (ev.link_url) {
            const act = el("div", "experience-actions");
            const a = el("a", "btn btn-primary btn-sm", ev.link_label || "LinkedIn Post");
            a.href = safeUrl(ev.link_url);
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            act.appendChild(a);
            left.appendChild(act);
          }
          card.appendChild(left);
          if (ev.image_url) {
            const right = el("div", "exp-right");
            const photo = el("div", "exp-photo");
            const img = el("img");
            img.src = safeUrl(ev.image_url);
            img.alt = ev.role;
            img.loading = "lazy";
            photo.appendChild(img);
            right.appendChild(photo);
            card.appendChild(right);
          }
          grid.appendChild(card);
        });
        refreshIcons();
      }
    }

    // ---- AI LAB ----
    else if (isAiLab) {
      const { data } = await sb.from("labs").select("*").eq("published", true).order("sort_order", { ascending: true });
      const grid = document.querySelector(".lab-nav-grid");
      if (grid && Array.isArray(data) && data.length) {
        grid.textContent = "";
        data.forEach((l) => {
          const card = el("a", "lab-nav-card");
          card.href = safeUrl(l.url);
          const iconBox = el("div", "lab-nav-card-icon");
          const ic = el("i");
          ic.setAttribute("data-feather", l.icon || "cpu");
          iconBox.appendChild(ic);
          card.appendChild(iconBox);
          card.appendChild(el("div", "lab-nav-card-title", l.title));
          card.appendChild(el("p", "lab-nav-card-desc", l.description || ""));
          const arrow = el("div", "lab-nav-card-arrow", (l.cta_label || "Explore") + " ");
          const ai = el("i", "icon-sm");
          ai.setAttribute("data-feather", "arrow-right");
          arrow.appendChild(ai);
          card.appendChild(arrow);
          grid.appendChild(card);
        });
        refreshIcons();
      }
    }

    // ---- ARTICLES ----
    else if (isArticles) {
      const { data } = await sb.from("articles").select("*").eq("published", true).order("created_at", { ascending: false });
      const grid = document.getElementById("articles-grid");
      if (grid && Array.isArray(data) && data.length) {
        grid.textContent = "";
        data.forEach((a) => {
          const card = el("a", "blog-card");
          card.dataset.tags = (a.tags || []).join(",");
          card.dataset.searchable = `${a.title} ${a.excerpt} ${(a.tags || []).join(" ")}`;
          if (a.external_url) {
            card.href = safeUrl(a.external_url);
          } else {
            card.href = "#";
            card.addEventListener("click", (e) => {
              e.preventDefault();
              openArticleModal(a);
            });
          }
          const tags = el("div", "article-tags");
          tags.style.marginBottom = "0.75rem";
          (a.tags || []).forEach((t) => tags.appendChild(el("span", "tag", t)));
          card.appendChild(tags);
          card.appendChild(el("div", "blog-card-title", a.title));
          card.appendChild(el("div", "blog-card-excerpt", a.excerpt || ""));
          const meta = el("div", "blog-card-meta");
          const s1 = el("span", "blog-card-meta-item", a.read_time || "5 min read");
          const s2 = el("span", "blog-card-meta-item", a.published_date || "");
          meta.appendChild(s1);
          meta.appendChild(s2);
          card.appendChild(meta);
          grid.appendChild(card);
        });
      }
    }

    // ---- CERTIFICATES ----
    else if (isCertificates) {
      const { data } = await sb
        .from("certificates")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .order("rank", { ascending: true });
      const grid = document.getElementById("certificates-grid");
      if (grid && Array.isArray(data) && data.length) {
        const modal = document.getElementById("certificate-modal");
        grid.textContent = "";
        data.forEach((c) => {
          const card = el("div", "card certificate-card");
          card.dataset.category = (c.categories || []).join(",");
          card.dataset.rank = String(c.rank ?? 100);
          card.dataset.created = c.created_at || "";
          card.dataset.date = c.issue_ym || "";
          card.dataset.org = (c.organization || "").toLowerCase();
          card.dataset.title = (c.title || "").toLowerCase();

          const openFn = () => {
            if (!modal) return;
            document.getElementById("modal-title").textContent = c.title;
            const imgEl = document.getElementById("modal-image");
            imgEl.src = safeUrl(c.image_url);
            imgEl.alt = c.title;
            document.getElementById("modal-organization").textContent = c.organization;
            document.getElementById("modal-date").textContent = "Issued: " + (c.issue_date || "");
            modal.style.display = "flex";
            document.body.style.overflow = "hidden";
          };

          const imgBox = el("div", "certificate-image");
          const img = el("img", "certificate-thumbnail");
          img.src = safeUrl(c.image_url);
          img.alt = `${c.title} — ${c.organization}`;
          img.loading = "lazy";
          imgBox.appendChild(img);
          const ovBtn = el("button", "btn btn-view-certificate", "View Certificate");
          ovBtn.addEventListener("click", openFn);
          imgBox.appendChild(ovBtn);
          card.appendChild(imgBox);

          const content = el("div", "certificate-content");
          const pills = el("div", "cert-meta-pills");
          if (c.featured) pills.appendChild(el("span", "cert-pill cert-pill-featured", "Featured"));
          pills.appendChild(el("span", "cert-pill", c.badge || "Cybersecurity"));
          content.appendChild(pills);
          content.appendChild(el("h3", "certificate-title", c.title));
          content.appendChild(el("p", "certificate-organization", c.organization));
          content.appendChild(el("p", "certificate-date", "Issued: " + (c.issue_date || "")));
          card.appendChild(content);

          const footer = el("div", "certificate-footer");
          const vBtn = el("button", "btn btn-primary btn-view btn-sm", "View Certificate");
          vBtn.addEventListener("click", openFn);
          footer.appendChild(vBtn);
          card.appendChild(footer);

          grid.appendChild(card);
        });
        if (typeof setupCertificateFilters === "function") setupCertificateFilters();
      }
    }
  } catch (err) {
    // Silent fallback: keep static HTML intact if network or DB is unavailable
    console.warn("[cms-sync] Failed to sync from Supabase; using static fallback.", err);
  }
})();
