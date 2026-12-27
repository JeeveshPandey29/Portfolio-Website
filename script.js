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
  const projectCards = document.querySelectorAll(".project-card")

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
      return Number(a.dataset.rank) - Number(b.dataset.rank)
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
  setupProjectFilters()
  setupCertificateFilters()
  setupCertificateModal()
  setupReveal()
})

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
