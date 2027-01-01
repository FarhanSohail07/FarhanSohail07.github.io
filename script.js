const PROJECT_DETAILS = {
  "student-system": {
    category: "01 // INTERNSHIP PROJECT · GATEWAY TECHNOLOGIES",
    title: "Student Management System",
    summary:
      "Developed during a 184-hour on-site web development internship at Gateway Technologies. Connects ASP.NET Web Forms interfaces with C# code-behind and MS SQL Server.",
    highlights: [
      "Designed dashboard controls (Default.aspx) displaying live student counts, departments, and new registrations on initial page load via IsPostBack guards.",
      "Separated database queries into a dedicated StudentRepository.cs layer with CRUD operations and try/catch fallback handling.",
      "Implemented Register Student forms with both client-side and server-side validation inside Visual Studio 2022."
    ],
    tags: ["ASP.NET Web Forms", "C#", "MS SQL Server", "HTML5", "CSS3", "JavaScript", "Visual Studio 2022"]
  },
  "cli-agent": {
    category: "02 // PYTHON AUTOMATION",
    title: "Intelligent CLI Agent",
    summary:
      "A Python command-line assistant built to streamline repetitive developer and system tasks, supporting natural voice commands for hands-free productivity.",
    highlights: [
      "Automates common developer and OS workflows directly from a lightweight terminal interface.",
      "Integrates a voice-command interface so routine triggers can be executed hands-free.",
      "Modular Python command handlers make extending new automation tasks straightforward."
    ],
    tags: ["Python", "Voice Commands", "CLI", "System Automation"],
    repoUrl: "https://github.com/FarhanSohail07/Intelligent-CLI-Agent",
    repoLabel: "View Repository ↗"
  },
  "innosight": {
    category: "03 // PRODUCTION WEBSITE",
    title: "Innosight Website",
    summary:
      "A clean, user-centered responsive website designed for readability across desktop and mobile viewports and deployed to production on Vercel.",
    highlights: [
      "Structured semantic HTML5 sections paired with responsive CSS layouts.",
      "Focused on clear visual hierarchy, fast load performance, and smooth navigation.",
      "Deployed and hosted on Vercel for reliable static delivery."
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel", "Responsive Design"]
  },
  "online-quiz": {
    category: "04 // INTERACTIVE WEB APP",
    title: "Online Quiz System",
    summary:
      "An interactive browser quiz application built with vanilla JavaScript featuring timed rounds, instant feedback, and a live leaderboard.",
    highlights: [
      "Implemented countdown timer logic and real-time score calculation.",
      "Built a live leaderboard view to rank participant performance.",
      "Designed a clean, responsive UI that adapts cleanly across screen sizes."
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "DOM State", "Responsive UI"]
  },
  "responsive-quiz": {
    category: "05 // MULTI-PAGE WEB APP",
    title: "Responsive Quiz Platform",
    summary:
      "A complete multi-page responsive quiz site engineered with usability in mind, including dedicated support and policy views.",
    highlights: [
      "Built multi-page navigation connecting quiz flows with dedicated support and policy pages.",
      "Applied mobile-first CSS grid and flexbox rules for consistent layout across devices.",
      "Focused on straightforward user flows and accessible form/button controls."
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Multi-Page UI", "Accessibility"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.hidden = !matches;
      });
    });
  });

  // Project detail modal
  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalRepoLink = document.getElementById("modal-repo-link");
  let lastFocusedElement = null;

  function openModal(projectKey) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    lastFocusedElement = document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    if (modalRepoLink) {
      modalRepoLink.href = data.repoUrl || "https://github.com/FarhanSohail07";
      modalRepoLink.textContent = data.repoLabel || "Visit GitHub Profile ↗";
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".open-project-modal").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.project);
    });
  });

  if (modal) {
    modal.querySelectorAll(".modal-close, .modal-close-btn").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  // Copy email helper + toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "blacklightning693@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied: " + email);
      } catch {
        showToast("Email: " + email);
      }
    });
  });

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Active nav highlighting on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav a");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }
});
