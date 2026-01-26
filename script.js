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
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".btn-filter")
  const projectCards = document.querySelectorAll(".project-card")

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // Remove active class from all buttons
        filterButtons.forEach((btn) => btn.classList.remove("active"))

        // Add active class to clicked button
        button.classList.add("active")

        const filter = button.getAttribute("data-filter")

        projectCards.forEach((card) => {
          if (filter === "all") {
            card.style.display = "flex"
          } else {
            const tags = card.getAttribute("data-tags").split(",")
            if (tags.includes(filter)) {
              card.style.display = "flex"
            } else {
              card.style.display = "none"
            }
          }
        })
      })
    })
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
        issueDate: "Jan 27, 2025",
        image: "images/C7.png",
      },
      {
        id: 2,
        title: "CyberSecurity Fundamentals",
        organization: "IBM",
        issueDate: "Feb 16, 2025",
        image: "images/C11.png",
      },
      {
        id: 3,
        title: "Program Management for IT Professionals",
        organization: "Linkedin Learning",
        issueDate: "Aug 2024",
        image: "images/C2.png",
      },
      {
        id: 4,
        title: "Swift 5 Essential Trainings",
        organization: "Linkedin Learning",
        issueDate: "Sep 2024",
        image: "images/C3.png",
      },
      {
        id: 5,
        title: "Learning the JavaScript Language",
        organization: "Linkedin Learning",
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
        title: "DBMS",
        organization: "Meta by COURSERA",
        issueDate: "Feb 2025",
        image: "images/C6.png",
      },

      {
        id: 8,
        title: "Career Essentials in Generative AI",
        organization: "Microsoft and LinkedIn",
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
        issueDate: "Feb 2025",
        image: "images/C9.png",
      },

      {
        id: 11,
        title: "Introduction to CyberSecurity Careers",
        organization: "IBM",
        issueDate: "Feb 2025",
        image: "images/C10.png",
      },


      {
        id: 12,
        title: "Operating System Basics",
        organization: "CISCO",
        issueDate: "April 2025",
        image: "images/C12.png",
      },

      {
        id: 13,
        title: "Networking Basics",
        organization: "CISCO",
        issueDate: "April 2025",
        image: "images/C13.png",
      },

      {
        id: 14,
        title: "Cisco AICTE Virtual Internship Program 2025",
        organization: "CISCO Networking Academy",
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
        organization: "CISCO Networking Academy",
        issueDate: "Aug 2025",
        image: "images/cisco.png",
      },

      {
        id: 17,
        title: "CyberSecurity Fundamentals: Apprentice",
        organization: "Palo Alto Networks",
        issueDate: "June 2025",
        image: "images/palo1.png",
      },

      {
        id: 18,
        title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
        organization: "AWS ACADEMY",
        issueDate: "Oct 2025",
        image: "images/aws1.png",
      },

      {
        id: 19,
        title: "FCF- Getting Started in Cybersecurity 3.0",
        organization: "FORTINET Training Institute",
        issueDate: "Sep 2025",
        image: "images/fortinet1.png",
      },

      {
        id: 20,
        title: "Network Security Associate Virtual Internship",
        organization: "AICTE via Eduskills by FORTINET",
        issueDate: "Sep 2025",
        image: "images/eduskill1.png",
      },

      {
        id: 21,
        title: "CyberSecurity Virtual Internship",
        organization: "AICTE via Eduskills by Palo Alto Networks",
        issueDate: "June 2025",
        image: "images/eduskill1.png",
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
  }
}

// Contact Form Functionality
function setupContactForm() {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      // Save form data to Firebase

      // Show success popup (custom, not alert)

      // Reset the form
      contactForm.reset();
    });
  }
}

// ===== Image Protection (basic) =====
document.addEventListener("DOMContentLoaded", () => {
  // 1) Disable drag on all images
  document.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");

    img.addEventListener("dragstart", (e) => {
      e.preventDefault();
    });
  });

  // 2) Disable right click ONLY on images
  document.addEventListener("contextmenu", (e) => {
    if (e.target.tagName === "IMG") {
      e.preventDefault();
    }
  });

  // 3) Block opening image in new tab using clicks
  document.addEventListener("click", (e) => {
    // if clicked element is image
    if (e.target.tagName === "IMG") {
      e.preventDefault();
      e.stopPropagation();
    }

    // if image is inside a link (<a>)
    const link = e.target.closest("a");
    if (link && link.querySelector("img")) {
      e.preventDefault();
      e.stopPropagation();
    }
  });

  // 4) Block middle click (mouse wheel click) on images
  document.addEventListener("auxclick", (e) => {
    if (e.target.tagName === "IMG") {
      e.preventDefault();
      e.stopPropagation();
    }
  });

  // 5) Block Ctrl + Click (opens new tab sometimes)
  document.addEventListener("mousedown", (e) => {
    if (e.ctrlKey && e.target.tagName === "IMG") {
      e.preventDefault();
      e.stopPropagation();
    }
  });
});



// Initialize all functionality when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Feather icons
  let feather // Declare feather variable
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
  setupCertificateModal()
  setupContactForm()
})
