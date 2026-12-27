# TILLNOW — Project Progress Tracker
**Portfolio:** Jeevesh Pandey | Focus: Final-Year Cybersecurity & AI Portfolio  
**Last Updated:** December 2026  
**Stack:** HTML · CSS · Vanilla JS · GitHub · Netlify

---

## QUICK CONTEXT (for any AI picking this up)

This is a personal portfolio website at `e:\PROJECTS\PORTFOLIO\Portfolio-Website\`.  
The goal is to add ONE new nav section called **GenAI Lab** targeting a Cohesity internship.  
Original site must stay intact. No framework migration.

### Existing Files (DO NOT DELETE)
| File | Purpose |
|------|---------|
| `index.html` | Homepage — hero, skills, experience, testimonials, contact |
| `about.html` | About page — bio, education, social links |
| `projects.html` | Projects grid with filter buttons |
| `certificates.html` | Certificates grid with modal viewer |
| `experience.html` | Conferences + experience cards |
| `styles.css` | Main stylesheet — CSS vars, all components |
| `script.js` | Theme toggle, mobile menu, project filter, cert modal, contact form |
| `mail.js` | Firebase contact form handler |
| `images/` | All project/cert/profile images |
| `styles/globals.css` | Tailwind globals — NOT used by live site |

### Design System (from styles.css)
- **Primary:** `#3b82f6` | Primary Dark: `#2563eb`
- **Font:** Inter (Google Fonts)
- **Icons:** Feather Icons (CDN)
- **Dark mode:** `.dark-theme` class on `<body>`
- **Cards:** `.card` with border, shadow, hover lift
- **Buttons:** `.btn`, `.btn-primary`, `.btn-outline`, `.btn-sm`
- **Tags:** `.tag` (blue pill), `.tech-badge` (muted bg)

### Known Issues in Original Site
- Mobile nav: "Experience" link shows "Home" text (line ~65 in index.html)
- `styles/globals.css` is Tailwind — not connected to the site
- Firebase config exposed in mail.js (existing, not introduced by us)

---

## IMPLEMENTATION PLAN

### Phase 1: Tracking File ✅ DONE
- [x] Create `TILLNOW.md`

### Phase 2: Navigation Update (All Pages)
- [ ] Add "GenAI Lab" link to desktop nav on all 5 existing pages
- [ ] Add "GenAI Lab" link to mobile nav on all 5 existing pages
- [ ] Add "GenAI Lab" to footer nav on all 5 existing pages
- [ ] Fix mobile nav "Home" → "Experience" bug in index.html

### Phase 3: GenAI Lab Main Page (`genai-lab/index.html`)
- [ ] Hero/intro section with skill tags
- [ ] Navigation cards to all 9 subsections
- [ ] Responsive layout matching existing theme

### Phase 4: CSS (`genai-lab/genai-lab.css`)
- [ ] All GenAI Lab specific styles
- [ ] Import/extend existing design tokens
- [ ] Responsive breakpoints

### Phase 5: JavaScript (`genai-lab/genai-lab.js`)
- [ ] Search functionality (docs + blog)
- [ ] Category/tag filtering
- [ ] Table of contents generator
- [ ] Copy-code buttons
- [ ] Reading progress indicator
- [ ] Back-to-top button
- [ ] Mobile menu (reuse script.js patterns)

### Phase 6: Documentation Showcase (`genai-lab/documentation/`)
- [ ] `index.html` — doc listing page
- [ ] `install-guide.html` — Product Installation & Config Guide
- [ ] `api-docs.html` — REST API Documentation
- [ ] `release-notes.html` — Product Release Notes
- [ ] `troubleshooting.html` — Troubleshooting Guide
- [ ] `cloud-backup.html` — Cloud Backup & Recovery Docs

### Phase 7: Technical Blog (`genai-lab/articles/`)
- [ ] `index.html` — searchable blog listing
- [ ] `tls-handshake.html`
- [ ] `rest-apis.html`
- [ ] `understanding-rag.html`
- [ ] `embeddings-vector-db.html`
- [ ] `storage-types.html`
- [ ] `backup-vs-dr.html`
- [ ] `phishing-detection.html`
- [ ] `ai-improves-docs.html`

### Phase 8: Experiments / Tools Pages (`genai-lab/`)
- [ ] `ai-assistant.html` — AI Documentation Assistant
- [ ] `quality-checker.html` — Doc Quality Checker (JS demo + Python showcase)
- [ ] `prompt-lab.html` — Prompt Engineering Lab
- [ ] `rag-lab.html` — RAG & Semantic Search Lab (with Mermaid diagram)
- [ ] `workflow.html` — Technical Writing Workflow
- [ ] `style-guide.html` — Documentation Style Guide

### Phase 9: QA Audit
- [ ] All existing pages load correctly
- [ ] All GenAI Lab pages load correctly
- [ ] Search works
- [ ] Filters work
- [ ] Copy-code buttons work
- [ ] TOC works
- [ ] Progress indicator works
- [ ] Back-to-top works
- [ ] Mobile nav works on all pages
- [ ] Dark mode works on all GenAI Lab pages
- [ ] No broken images
- [ ] No console errors
- [ ] HTML validation
- [ ] Relative paths correct
- [ ] Netlify compatibility (no server-side deps)

---

## FILE MANIFEST (New Files Created)

### Root Level Changes
| File | Change |
|------|--------|
| `index.html` | Add GenAI Lab to nav + fix mobile nav bug |
| `about.html` | Add GenAI Lab to nav |
| `projects.html` | Add GenAI Lab to nav |
| `certificates.html` | Add GenAI Lab to nav |
| `experience.html` | Add GenAI Lab to nav |
| `TILLNOW.md` | This file |

### New Files
| File | Purpose |
|------|---------|
| `genai-lab/index.html` | GenAI Lab main hub page |
| `genai-lab/genai-lab.css` | GenAI Lab styles |
| `genai-lab/genai-lab.js` | GenAI Lab JS (search, TOC, copy, progress) |
| `genai-lab/documentation/index.html` | Doc showcase listing |
| `genai-lab/documentation/install-guide.html` | Install & Config Guide |
| `genai-lab/documentation/api-docs.html` | REST API Docs |
| `genai-lab/documentation/release-notes.html` | Release Notes |
| `genai-lab/documentation/troubleshooting.html` | Troubleshooting Guide |
| `genai-lab/documentation/cloud-backup.html` | Cloud Backup & Recovery |
| `genai-lab/articles/index.html` | Blog listing (searchable) |
| `genai-lab/articles/tls-handshake.html` | TLS Handshake article |
| `genai-lab/articles/rest-apis.html` | How REST APIs Work |
| `genai-lab/articles/understanding-rag.html` | Understanding RAG |
| `genai-lab/articles/embeddings-vector-db.html` | Embeddings & Vector DBs |
| `genai-lab/articles/storage-types.html` | Object vs Block vs File Storage |
| `genai-lab/articles/backup-vs-dr.html` | Backup vs Disaster Recovery |
| `genai-lab/articles/phishing-detection.html` | Phishing Detection Systems |
| `genai-lab/articles/ai-improves-docs.html` | AI & Technical Documentation |
| `genai-lab/ai-assistant.html` | AI Doc Assistant showcase |
| `genai-lab/quality-checker.html` | Doc Quality Checker |
| `genai-lab/prompt-lab.html` | Prompt Engineering Lab |
| `genai-lab/rag-lab.html` | RAG & Semantic Search Lab |
| `genai-lab/workflow.html` | Technical Writing Workflow |
| `genai-lab/style-guide.html` | Documentation Style Guide |

---

## STATUS LOG

| Date | Action | Status |
|------|--------|--------|
| Nov 2026 | Codebase inspection | ✅ Complete |
| Nov 2026 | TILLNOW.md created | ✅ Complete |
| Dec 2026 | Bug fixes (XSS, broken links, cert modal, HTML tags, favicon optimization), Cybersecurity + AI positioning, cert & project filters | ✅ Complete |
| Dec 2026 | Admin panel + CMS audit & fixes: featured_home missing columns (projects/experience/labs), experience kind null-crash, homepage projects 400 error, signup security warning, auto-detects migration state | ✅ Complete |

---

## NOTES FOR NEXT AI SESSION

1. All GenAI Lab pages use `../../styles.css` (2 levels up) and `../genai-lab.css` (1 level up).
2. All pages in `genai-lab/` root use `../styles.css` and `./genai-lab.css`.
3. Feather Icons CDN: `https://unpkg.com/feather-icons` — call `feather.replace()` after DOM load.
4. Theme toggle stores preference in `localStorage` key `"theme"` → `"dark"` or `"light"`.
5. Active nav link uses class `.active` on the `<a>` element.
6. Mobile menu toggle uses `#menu-toggle` button → toggles `.hidden` on `#mobile-menu`.
7. Do NOT add Mermaid CDN to pages that don't need it.
8. Mermaid CDN: `https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js`
9. Firebase is only on index.html (contact form). Do not add to GenAI Lab pages.
10. `styles/globals.css` is a leftover Tailwind file — ignore it.
