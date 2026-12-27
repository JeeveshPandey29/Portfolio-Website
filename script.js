// Theme Toggle Functionality
function setupThemeToggle() {
  const themeToggleButtons = document.querySelectorAll("#theme-toggle, #theme-toggle-mobile")
  const storedTheme = localStorage.getItem("theme") || "light"

  // Apply stored theme on page load
  if (storedTheme === "dark") {
    document.body.classList.add("dark-theme")
  }

  themeToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme")
      const currentTheme = document.body.classList.contains("dark-theme") ? "dark" : "light"
      localStorage.setItem("theme", currentTheme)
    })
  })
}

// Mobile Menu Functionality
function setupMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle")
  const mobileMenu = document.getElementById("mobile-menu")
  const menuIcon = document.querySelector(".menu-icon")
  const closeIcon = document.querySelector(".close-icon")

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden")
      menuIcon.classList.toggle("hidden")
      closeIcon.classList.toggle("hidden")
    })
  }
}

// Project Filtering Functionality
let projectFilterController = null
function setupProjectFilters() {
  if (projectFilterController) projectFilterController.abort()
  projectFilterController = new AbortController()
  const { signal } = projectFilterController

  const filterButtons = document.querySelectorAll(".btn-filter")
  const projectCards = document.querySelectorAll(".projects-grid:not(#technical-reports-grid) .project-card")

  if (filterButtons.length > 0 && projectCards.length > 0) {
    function applyFilter(filter) {
      projectCards.forEach((card) => {
        if (filter === "all") {
          card.style.display = "flex"
        } else {
          const tags = (card.getAttribute("data-tags") || "").split(",").map((tag) => tag.trim())
          card.style.display = tags.includes(filter) ? "flex" : "none"
        }
      })
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"))
        button.classList.add("active")
        applyFilter(button.getAttribute("data-filter") || "all")
      }, { signal })
    })

    const activeBtn = document.querySelector(".btn-filter.active")
    if (activeBtn) applyFilter(activeBtn.getAttribute("data-filter") || "all")
  }
}

// Certificate Modal Functionality
function setupCertificateModal() {
  const modal = document.getElementById("certificate-modal")
  const closeModal = document.getElementById("close-modal")
  const viewButtons = document.querySelectorAll(".btn-view, .btn-view-certificate")
  const modalTitle = document.getElementById("modal-title")
  const modalImage = document.getElementById("modal-image")
  const modalOrganization = document.getElementById("modal-organization")
  const modalDate = document.getElementById("modal-date")

  if (modal && viewButtons.length > 0) {
    // Certificate data
    const certificates = [
      {
        id: 1,
        title: "Network Defense Essentials (NDE)",
        organization: "EC-Council",
        issueDate: "Jan 2025",
        image: "images/C7.png",
      },
      {
        id: 2,
        title: "CyberSecurity Fundamentals",
        organization: "IBM",
        issueDate: "Feb 2025",
        image: "images/C11.png",
      },
      {
        id: 3,
        title: "Program Management for IT Professionals",
        organization: "LinkedIn Learning",
        issueDate: "Aug 2024",
        image: "images/C2.png",
      },
      {
        id: 4,
        title: "Swift 5 Essential Training",
        organization: "LinkedIn Learning",
        issueDate: "Aug 2024",
        image: "images/C3.png",
      },
      {
        id: 5,
        title: "Learning the JavaScript Language",
        organization: "LinkedIn Learning",
        issueDate: "Sep 2024",
        image: "images/C4.png",
      },
      {
        id: 6,
        title: "Python Programming",
        organization: "Reliance Foundation",
        issueDate: "Feb 2025",
        image: "images/C5.png",
      },
      {
        id: 7,
        title: "Database Management Systems (DBMS)",
        organization: "Meta via Coursera",
        issueDate: "Feb 2025",
        image: "images/C6.png",
      },
      {
        id: 8,
        title: "Career Essentials in Generative AI",
        organization: "Microsoft & LinkedIn",
        issueDate: "Aug 2024",
        image: "images/C1.png",
      },
      {
        id: 9,
        title: "Introduction to Cybersecurity Essentials",
        organization: "IBM",
        issueDate: "Feb 2025",
        image: "images/C8.png",
      },
      {
        id: 10,
        title: "CyberSecurity Architecture",
        organization: "IBM",
        issueDate: "Feb 2024",
        image: "images/C9.png",
      },
      {
        id: 11,
        title: "Introduction to Cybersecurity Careers",
        organization: "IBM",
        issueDate: "Feb 2025",
        image: "images/C10.png",
      },
      {
        id: 12,
        title: "Operating System Basics",
        organization: "Cisco Networking Academy",
        issueDate: "Apr 2025",
        image: "images/C12.png",
      },
      {
        id: 13,
        title: "Networking Basics",
        organization: "Cisco Networking Academy",
        issueDate: "Apr 2025",
        image: "images/C13.png",
      },
      {
        id: 14,
        title: "Cisco AICTE Virtual Internship Program 2025",
        organization: "Cisco Networking Academy",
        issueDate: "Aug 2025",
        image: "images/cisco.png",
      },
      {
        id: 15,
        title: "Cyber Security and Privacy",
        organization: "NPTEL",
        issueDate: "Dec 2025",
        image: "images/nptel1.png",
      },
      {
        id: 16,
        title: "Introduction to CyberSecurity",
        organization: "Cisco Networking Academy",
        issueDate: "Aug 2025",
        image: "images/cisco1.png",
      },
      {
        id: 17,
        title: "CyberSecurity Fundamentals: Apprentice",
        organization: "Palo Alto Networks",
        issueDate: "Jun 2025",
        image: "images/palo1.png",
      },
      {
        id: 18,
        title: "AWS Academy Graduate — Cloud Foundations",
        organization: "AWS Academy",
        issueDate: "Oct 2025",
        image: "images/aws1.png",
      },
      {
        id: 19,
        title: "FCF — Getting Started in Cybersecurity 3.0",
        organization: "Fortinet Training Institute",
        issueDate: "Sep 2025",
        image: "images/fortinet1.png",
      },
      {
        id: 20,
        title: "Network Security Associate Virtual Internship",
        organization: "Fortinet (AICTE / EduSkills)",
        issueDate: "Sep 2025",
        image: "images/eduskill1.png",
      },
      {
        id: 21,
        title: "CyberSecurity Virtual Internship",
        organization: "Palo Alto Networks (AICTE / EduSkills)",
        issueDate: "Jun 2025",
        image: "images/eduskill2.png",
      },
    ]

    // Open modal when view button is clicked
    viewButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const certificateId = Number.parseInt(button.getAttribute("data-certificate-id"))
        const certificate = certificates.find((cert) => cert.id === certificateId)

        if (certificate) {
          modalTitle.textContent = certificate.title
          modalImage.src = certificate.image
          modalImage.alt = certificate.title
          modalOrganization.textContent = certificate.organization
          modalDate.textContent = `Issued: ${certificate.issueDate}`

          modal.style.display = "flex"
          document.body.style.overflow = "hidden" // Prevent scrolling when modal is open
        }
      })
    })

    // Close modal when close button is clicked
    if (closeModal) {
      closeModal.addEventListener("click", () => {
        modal.style.display = "none"
        document.body.style.overflow = "auto" // Re-enable scrolling
      })
    }

    // Close modal when clicking outside the modal content
    window.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.style.display = "none"
        document.body.style.overflow = "auto" // Re-enable scrolling
      }
    })

    // Close modal on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.style.display === "flex") {
        modal.style.display = "none"
        document.body.style.overflow = "auto"
      }
    })
  }
}

// Certificate Filtering, Search & Sorting Functionality
let certFilterController = null
function setupCertificateFilters() {
  if (certFilterController) certFilterController.abort()
  certFilterController = new AbortController()
  const { signal } = certFilterController

  const filterButtons = document.querySelectorAll(".btn-cert-filter")
  const grid = document.getElementById("certificates-grid")
  const searchInput = document.getElementById("cert-search")
  const sortSelect = document.getElementById("cert-sort")
  const countStatus = document.getElementById("cert-count-status")
  const emptyState = document.getElementById("cert-empty-state")

  if (!grid) return
  const cards = Array.from(grid.querySelectorAll(".certificate-card[data-category]"))
  if (cards.length === 0) return

  // ---- Dynamically update pill labels and stats bar ----
  const total = cards.length
  const countByCategory = {}
  cards.forEach((card) => {
    const cats = (card.dataset.category || "").split(",").map((c) => c.trim()).filter(Boolean)
    cats.forEach((cat) => {
      countByCategory[cat] = (countByCategory[cat] || 0) + 1
    })
  })

  // Update filter pill button labels with live counts
  const PILL_MAP = {
    all:           `All (${total})`,
    Cybersecurity: `Cybersecurity (${countByCategory["Cybersecurity"] || 0})`,
    AI:            `AI / GenAI (${countByCategory["AI"] || 0})`,
    Cloud:         `Cloud & Networking (${countByCategory["Cloud"] || 0})`,
    Development:   `Development (${countByCategory["Development"] || 0})`,
  }
  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter")
    if (key && PILL_MAP[key]) btn.textContent = PILL_MAP[key]
  })

  // Update stats bar numbers
  const statsMap = {
    "cert-stat-total":  total,
    "cert-stat-cyber":  countByCategory["Cybersecurity"] || 0,
    "cert-stat-cloud":  countByCategory["Cloud"] || 0,
    "cert-stat-ai":     countByCategory["AI"] || 0,
    "cert-stat-dev":    countByCategory["Development"] || 0,
  }
  Object.entries(statsMap).forEach(([id, val]) => {
    const el = document.getElementById(id)
    if (el) el.textContent = val
  })

  const currentActiveBtn = document.querySelector(".btn-cert-filter.active")
  let activeFilter = currentActiveBtn ? (currentActiveBtn.getAttribute("data-filter") || "all") : "all"

  function applyControls() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : ""
    const sortBy = sortSelect ? sortSelect.value : "featured"

    // Sort DOM order
    const sorted = [...cards].sort((a, b) => {
      if (sortBy === "newest") {
        return (b.dataset.date || "").localeCompare(a.dataset.date || "") || Number(a.dataset.rank) - Number(b.dataset.rank)
      }
      if (sortBy === "oldest") {
        return (a.dataset.date || "").localeCompare(b.dataset.date || "") || Number(a.dataset.rank) - Number(b.dataset.rank)
      }
      if (sortBy === "org") {
        return (a.dataset.org || "").localeCompare(b.dataset.org || "") || (a.dataset.title || "").localeCompare(b.dataset.title || "")
      }
      const createdCmp = (b.dataset.created || "").localeCompare(a.dataset.created || "")
      return createdCmp || Number(a.dataset.rank) - Number(b.dataset.rank)
    })

    let visible = 0
    sorted.forEach((card) => {
      const categories = (card.dataset.category || "").split(",").map((c) => c.trim())
      const matchesCat = activeFilter === "all" || categories.includes(activeFilter)
      const haystack = `${card.dataset.title || ""} ${card.dataset.org || ""} ${card.dataset.date || ""} ${card.textContent.toLowerCase()}`
      const matchesQuery = !query || haystack.includes(query)
      const show = matchesCat && matchesQuery

      card.style.display = show ? "flex" : "none"
      if (show) visible++
      grid.appendChild(card)
    })

    if (countStatus) {
      countStatus.textContent = `Showing ${visible} of ${cards.length} certificates`
    }
    if (emptyState) {
      emptyState.classList.toggle("hidden", visible > 0)
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      button.classList.add("active")
      activeFilter = button.getAttribute("data-filter") || "all"
      applyControls()
    }, { signal })
  })

  if (searchInput) searchInput.addEventListener("input", applyControls, { signal })
  if (sortSelect) sortSelect.addEventListener("change", applyControls, { signal })

  applyControls()
}

// Initialize all functionality when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Feather icons
  if (typeof feather !== "undefined") {
    feather.replace()
  }

  // Set current year in footer
  const currentYearElement = document.getElementById("current-year")
  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear()
  }

  // Setup all interactive functionality
  setupThemeToggle()
  setupMobileMenu()
  setupReadingProgress()
  setupHeroNetwork()
  setupCopyEmail()
  setupCommandPalette()
  setupProjectFilters()
  setupCertificateFilters()
  setupCertificateModal()
  setupReveal()
})

// One-click Copy Email button
function setupCopyEmail() {
  const btn = document.getElementById("copy-email-btn")
  if (!btn) return

  btn.addEventListener("click", async () => {
    const email = btn.getAttribute("data-email") || "jeeveshpandeyofficial@gmail.com"
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const ta = document.createElement("textarea")
      ta.value = email
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      document.body.removeChild(ta)
    }
    const label = btn.querySelector("span")
    btn.classList.add("copied")
    if (label) label.textContent = "Copied!"
    setTimeout(() => {
      btn.classList.remove("copied")
      if (label) label.textContent = "Copy"
    }, 2000)
  })
}

// Fast Ctrl+K / Cmd+K Command Palette
function setupCommandPalette() {
  const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || "")
  const trigger = document.getElementById("cmd-palette-trigger")
  if (trigger) {
    const kbd = trigger.querySelector("kbd")
    if (kbd) kbd.textContent = isMac ? "⌘K" : "Ctrl K"
  }

  const actions = [
    { group: "Navigate", label: "Home", meta: "Overview", url: "index.html" },
    { group: "Navigate", label: "Projects", meta: "All work", url: "projects.html" },
    { group: "Navigate", label: "Certificates", meta: "All credentials", url: "certificates.html" },
    { group: "Navigate", label: "Experience", meta: "Internships & summits", url: "experience.html" },
    { group: "Navigate", label: "Articles", meta: "Security & AI write-ups", url: "genai-lab/articles/index.html" },
    { group: "Navigate", label: "AI & Security Lab", meta: "Interactive tools", url: "genai-lab/index.html" },
    { group: "Navigate", label: "About", meta: "Bio & education", url: "about.html" },
    { group: "Projects & Labs", label: "Prompt Injection & Guardrail Lab", meta: "Interactive sim", url: "genai-lab/prompt-injection-lab.html" },
    { group: "Projects & Labs", label: "Technical Report Writing", meta: "Reports & PDFs", url: "projects.html#technical-reports" },
    { group: "Projects & Labs", label: "Vaultifyr (Live Demo)", meta: "Password analyzer", url: "https://vaultifyr.vercel.app/", external: true },
    { group: "Projects & Labs", label: "Projectraa (Live Demo)", meta: "Project platform", url: "https://projectraa.vercel.app/", external: true },
    { group: "Actions", label: "View Resume (PDF)", meta: "New tab", url: "Jeevesh_Pandey_resume.pdf", external: true },
    { group: "Actions", label: "Copy Email Address", meta: "Clipboard", run: copyEmailFromPalette },
    { group: "Actions", label: "Jump to Contact Form", meta: "Get in touch", url: "index.html#contact" },
    { group: "Actions", label: "Toggle Dark / Light Mode", meta: "Theme", run: toggleThemeFromPalette },
    { group: "Profiles", label: "GitHub", meta: "JeeveshPandey29", url: "https://github.com/JeeveshPandey29", external: true },
    { group: "Profiles", label: "LinkedIn", meta: "jeeveshpandey", url: "https://linkedin.com/in/jeeveshpandey", external: true },
    { group: "Profiles", label: "TryHackMe", meta: "misterjpandey · Top 15%", url: "https://tryhackme.com/p/misterjpandey", external: true },
  ]

  function toggleThemeFromPalette() {
    document.body.classList.toggle("dark-theme")
    localStorage.setItem("theme", document.body.classList.contains("dark-theme") ? "dark" : "light")
  }

  async function copyEmailFromPalette() {
    const emailBtn = document.getElementById("copy-email-btn")
    const email = (emailBtn && emailBtn.getAttribute("data-email")) || "jeeveshpandeyofficial@gmail.com"
    try { await navigator.clipboard.writeText(email) } catch {}
    const popup = document.getElementById("success-popup")
    if (popup && popup.firstChild) {
      popup.firstChild.textContent = "Email copied: " + email + " "
      popup.style.backgroundColor = "#16a34a"
      popup.style.left = "20px"
      setTimeout(() => { popup.style.left = "-360px" }, 2200)
    }
  }

  let overlay = null
  let inputEl = null
  let listEl = null
  let filtered = actions
  let selectedIdx = 0

  function buildPalette() {
    overlay = document.createElement("div")
    overlay.className = "cmd-overlay hidden"
    overlay.setAttribute("role", "dialog")
    overlay.setAttribute("aria-modal", "true")
    overlay.setAttribute("aria-label", "Quick navigation")

    const dialog = document.createElement("div")
    dialog.className = "cmd-dialog"

    const inputRow = document.createElement("div")
    inputRow.className = "cmd-input-row"
    inputEl = document.createElement("input")
    inputEl.type = "text"
    inputEl.className = "cmd-input"
    inputEl.placeholder = "Jump to a page, project, lab, or action..."
    inputEl.autocomplete = "off"

    const escBtn = document.createElement("button")
    escBtn.type = "button"
    escBtn.className = "cmd-esc"
    escBtn.textContent = "ESC"
    escBtn.addEventListener("click", closePalette)

    inputRow.appendChild(inputEl)
    inputRow.appendChild(escBtn)

    listEl = document.createElement("div")
    listEl.className = "cmd-list"

    const footer = document.createElement("div")
    footer.className = "cmd-footer"
    const f1 = document.createElement("span")
    f1.textContent = "↑↓ Navigate  ·  ↵ Select"
    const f2 = document.createElement("span")
    f2.textContent = isMac ? "⌘K to toggle" : "Ctrl+K to toggle"
    footer.appendChild(f1)
    footer.appendChild(f2)

    dialog.appendChild(inputRow)
    dialog.appendChild(listEl)
    dialog.appendChild(footer)
    overlay.appendChild(dialog)
    document.body.appendChild(overlay)

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closePalette()
    })

    inputEl.addEventListener("input", () => {
      selectedIdx = 0
      renderList()
    })

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        if (filtered.length) selectedIdx = (selectedIdx + 1) % filtered.length
        renderSelection()
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        if (filtered.length) selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length
        renderSelection()
      } else if (e.key === "Enter") {
        e.preventDefault()
        if (filtered[selectedIdx]) executeAction(filtered[selectedIdx])
      } else if (e.key === "Escape") {
        closePalette()
      }
    })
  }

  function renderList() {
    const q = (inputEl.value || "").trim().toLowerCase()
    filtered = actions.filter((a) => !q || `${a.label} ${a.meta} ${a.group}`.toLowerCase().includes(q))
    listEl.textContent = ""

    if (!filtered.length) {
      const empty = document.createElement("div")
      empty.className = "cmd-empty"
      empty.textContent = "No matching pages or actions."
      listEl.appendChild(empty)
      return
    }

    let lastGroup = ""
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group
        const g = document.createElement("div")
        g.className = "cmd-group-label"
        g.textContent = item.group
        listEl.appendChild(g)
      }

      const btn = document.createElement("button")
      btn.type = "button"
      btn.className = "cmd-item" + (idx === selectedIdx ? " selected" : "")
      btn.dataset.idx = String(idx)

      const left = document.createElement("span")
      left.className = "cmd-item-left"
      left.textContent = item.label

      const meta = document.createElement("span")
      meta.className = "cmd-item-meta"
      meta.textContent = item.meta

      btn.appendChild(left)
      btn.appendChild(meta)
      btn.addEventListener("mouseenter", () => {
        selectedIdx = idx
        renderSelection()
      })
      btn.addEventListener("click", () => executeAction(item))
      listEl.appendChild(btn)
    })
  }

  function renderSelection() {
    const buttons = listEl.querySelectorAll(".cmd-item")
    buttons.forEach((b) => {
      const isSel = Number(b.dataset.idx) === selectedIdx
      b.classList.toggle("selected", isSel)
      if (isSel) b.scrollIntoView({ block: "nearest" })
    })
  }

  function executeAction(item) {
    closePalette()
    if (item.run) {
      item.run()
    } else if (item.external) {
      window.open(item.url, "_blank", "noopener,noreferrer")
    } else {
      window.location.href = item.url
    }
  }

  function openPalette() {
    if (!overlay) buildPalette()
    overlay.classList.remove("hidden")
    document.body.style.overflow = "hidden"
    inputEl.value = ""
    selectedIdx = 0
    renderList()
    setTimeout(() => inputEl.focus(), 10)
  }

  function closePalette() {
    if (!overlay) return
    overlay.classList.add("hidden")
    document.body.style.overflow = "auto"
  }

  if (trigger) trigger.addEventListener("click", openPalette)

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault()
      if (overlay && !overlay.classList.contains("hidden")) closePalette()
      else openPalette()
    } else if (e.key === "Escape" && overlay && !overlay.classList.contains("hidden")) {
      closePalette()
    }
  })
}

// Subtle Interactive World-Map Cyber Network + Cursor Effect on Hero
function setupHeroNetwork() {
  const canvas = document.getElementById("hero-network")
  const heroBand = document.querySelector(".home-band-hero")
  if (!canvas || !heroBand) return

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  // Simplified continent polygons [longitude (-180..180), latitude (-60..80)]
  const continents = [
    // North America
    [[-168,65],[-158,70],[-136,70],[-118,68],[-96,68],[-78,62],[-65,52],[-55,47],[-68,43],[-75,35],[-81,25],[-90,29],[-97,26],[-96,19],[-88,16],[-83,10],[-79,9],[-84,12],[-92,15],[-106,20],[-114,31],[-120,35],[-125,49],[-137,58],[-152,60],[-166,58]],
    // Greenland
    [[-52,61],[-42,60],[-20,70],[-18,80],[-42,82],[-60,78],[-56,69]],
    // South America
    [[-78,10],[-63,10],[-50,2],[-35,-6],[-38,-14],[-41,-22],[-48,-26],[-53,-34],[-62,-40],[-67,-55],[-74,-50],[-72,-35],[-71,-18],[-81,-5],[-78,4]],
    // Europe
    [[-10,36],[0,38],[5,44],[14,44],[20,40],[28,41],[30,46],[38,47],[42,56],[30,60],[26,68],[16,70],[5,62],[-4,58],[-6,50],[-9,43]],
    // Africa
    [[-17,15],[-6,35],[10,37],[25,31],[33,31],[43,12],[51,12],[40,-10],[35,-24],[25,-34],[17,-34],[12,-17],[9,4],[-8,5],[-17,12]],
    // Asia
    [[28,41],[40,42],[50,48],[60,55],[60,68],[80,72],[105,74],[130,72],[152,68],[168,66],[162,56],[142,54],[135,44],[128,35],[121,38],[122,30],[114,22],[108,16],[104,2],[98,8],[92,22],[80,8],[72,21],[62,25],[54,24],[48,30],[36,36]],
    // Australia
    [[114,-22],[124,-16],[136,-12],[142,-12],[151,-24],[153,-28],[149,-37],[140,-38],[128,-32],[115,-34]],
    // Japan / UK / SE hints
    [[130,31],[136,34],[141,38],[145,44],[140,42],[134,35]],
    [[-5,50],[2,52],[0,58],[-6,57]],
    [[100,0],[112,-2],[118,-7],[105,-6]]
  ]

  // Major global network hubs [lon, lat]
  const hubCoords = [
    [-122, 37], // San Francisco
    [-74, 41],  // New York
    [-46, -23], // São Paulo
    [0, 51],    // London
    [8, 50],    // Frankfurt
    [37, 55],   // Moscow
    [31, 30],   // Cairo
    [55, 25],   // Dubai
    [73.8, 18.5], // Pune (home hub!)
    [77, 28],   // Delhi
    [104, 1],   // Singapore
    [121, 31],  // Shanghai
    [139, 35],  // Tokyo
    [151, -33], // Sydney
  ]

  const connections = [
    [0,1],[1,3],[3,4],[4,5],[4,6],[4,7],[7,8],[8,9],[8,10],[9,11],[10,11],[11,12],[10,13],[1,2],[2,3],[0,12],[7,10],[3,8]
  ]

  let width = 0
  let height = 0
  let mapDots = []
  let hubs = []
  let pulses = []
  let mouse = { x: -9999, y: -9999, active: false }
  let rafId = null

  function pointInPoly(x, y, poly) {
    let inside = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1]
      const xj = poly[j][0], yj = poly[j][1]
      const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-6) + xi)
      if (intersect) inside = !inside
    }
    return inside
  }

  function project(lon, lat) {
    const padX = width * 0.04
    const padY = height * 0.08
    const x = padX + ((lon + 180) / 360) * (width - padX * 2)
    const y = padY + ((78 - lat) / 138) * (height - padY * 2)
    return { x, y }
  }

  function buildScene() {
    const rect = heroBand.getBoundingClientRect()
    width = Math.max(1, Math.floor(rect.width))
    height = Math.max(1, Math.floor(rect.height))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    mapDots = []
    const stepLon = width < 640 ? 6.5 : 4.5
    const stepLat = width < 640 ? 6.5 : 4.5
    for (let lon = -170; lon <= 170; lon += stepLon) {
      for (let lat = -55; lat <= 78; lat += stepLat) {
        if (continents.some((poly) => pointInPoly(lon, lat, poly))) {
          mapDots.push(project(lon, lat))
        }
      }
    }

    hubs = hubCoords.map(([lon, lat], i) => {
      const p = project(lon, lat)
      return { x: p.x, y: p.y, isHome: i === 8 }
    })

    pulses = connections.slice(0, 10).map((conn, idx) => ({
      a: conn[0],
      b: conn[1],
      t: (idx * 0.13) % 1,
      speed: 0.002 + (idx % 4) * 0.0007
    }))
  }

  function draw() {
    const isDark = document.body.classList.contains("dark-theme")
    ctx.clearRect(0, 0, width, height)

    // Faint latitude / longitude grid lines
    ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.025)" : "rgba(15, 23, 42, 0.035)"
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let lat = -40; lat <= 60; lat += 25) {
      const y = project(0, lat).y
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
    }
    for (let lon = -150; lon <= 150; lon += 50) {
      const x = project(lon, 0).x
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
    }
    ctx.stroke()

    // Continent dot matrix (very subtle)
    const dotBase = isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(37, 99, 235, 0.13)"
    for (let i = 0; i < mapDots.length; i++) {
      const d = mapDots[i]
      let alpha = 0
      if (mouse.active) {
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < 150) alpha = (1 - dist / 150)
      }
      if (alpha > 0.05) {
        ctx.fillStyle = isDark
          ? `rgba(96, 165, 250, ${0.22 + alpha * 0.52})`
          : `rgba(37, 99, 235, ${0.18 + alpha * 0.45})`
        ctx.beginPath()
        ctx.arc(d.x, d.y, 1.2 + alpha * 1.1, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillStyle = dotBase
        ctx.fillRect(d.x - 0.8, d.y - 0.8, 1.6, 1.6)
      }
    }

    // Subtle global hub arcs
    ctx.strokeStyle = isDark ? "rgba(59, 130, 246, 0.16)" : "rgba(37, 99, 235, 0.12)"
    ctx.lineWidth = 1
    connections.forEach(([ai, bi]) => {
      const a = hubs[ai]
      const b = hubs[bi]
      const mx = (a.x + b.x) / 2
      const my = (a.y + b.y) / 2 - Math.min(48, Math.abs(b.x - a.x) * 0.16)
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.quadraticCurveTo(mx, my, b.x, b.y)
      ctx.stroke()
    })

    // Animated signal pulses along network arcs
    if (!reducedMotion) {
      pulses.forEach((p) => {
        p.t = (p.t + p.speed) % 1
        const a = hubs[p.a]
        const b = hubs[p.b]
        const mx = (a.x + b.x) / 2
        const my = (a.y + b.y) / 2 - Math.min(48, Math.abs(b.x - a.x) * 0.16)
        const inv = 1 - p.t
        const px = inv * inv * a.x + 2 * inv * p.t * mx + p.t * p.t * b.x
        const py = inv * inv * a.y + 2 * inv * p.t * my + p.t * p.t * b.y
        ctx.fillStyle = isDark ? "rgba(96, 165, 250, 0.72)" : "rgba(37, 99, 235, 0.55)"
        ctx.beginPath()
        ctx.arc(px, py, 1.9, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    // Cursor magnetic lines to nearby hubs
    if (mouse.active) {
      hubs.forEach((h) => {
        const dist = Math.hypot(h.x - mouse.x, h.y - mouse.y)
        if (dist < 210) {
          const op = (1 - dist / 210) * (isDark ? 0.5 : 0.35)
          ctx.strokeStyle = `rgba(59, 130, 246, ${op})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(h.x, h.y)
          ctx.stroke()
        }
      })
    }

    // Hub nodes
    hubs.forEach((h) => {
      ctx.fillStyle = h.isHome
        ? (isDark ? "rgba(96, 165, 250, 0.9)" : "rgba(37, 99, 235, 0.75)")
        : (isDark ? "rgba(96, 165, 250, 0.38)" : "rgba(37, 99, 235, 0.28)")
      ctx.beginPath()
      ctx.arc(h.x, h.y, h.isHome ? 3 : 2, 0, Math.PI * 2)
      ctx.fill()
    })

    if (!reducedMotion) {
      rafId = requestAnimationFrame(draw)
    }
  }

  heroBand.addEventListener("pointermove", (e) => {
    const rect = heroBand.getBoundingClientRect()
    mouse.x = e.clientX - rect.left
    mouse.y = e.clientY - rect.top
    mouse.active = true
    heroBand.style.setProperty("--mx", `${mouse.x}px`)
    heroBand.style.setProperty("--my", `${mouse.y}px`)
    heroBand.style.setProperty("--spotlight-alpha", "1")
  }, { passive: true })

  heroBand.addEventListener("pointerleave", () => {
    mouse.active = false
    heroBand.style.setProperty("--spotlight-alpha", "0")
  })

  let resizeTimer
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      buildScene()
      if (reducedMotion) draw()
    }, 150)
  })

  buildScene()
  draw()
}

function setupReadingProgress() {
  const bar = document.getElementById("reading-progress")
  if (!bar) return

  function updateBar() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0
    bar.style.width = Math.min(Math.max(pct, 0), 100) + "%"
  }

  window.addEventListener("scroll", updateBar, { passive: true })
  updateBar()
}

function setupReveal() {
  const nodes = document.querySelectorAll(".section, .proof-section, .focus-card, .card")
  if (!nodes.length || !("IntersectionObserver" in window)) return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  nodes.forEach((node) => node.classList.add("reveal"))
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible")
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })

  nodes.forEach((node) => observer.observe(node))
}
