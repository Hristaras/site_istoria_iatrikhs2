/* ==========================================================================
   Ιστορία της Ιατρικής | Διαδραστικότητα & Πλοήγηση
   ========================================================================== */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");

  /* ------------------------------------------------------------------------
     1. Εμφάνιση σκιάς & φόντου στο Sticky Header κατά το scroll
     ------------------------------------------------------------------------ */
  function updateHeaderState() {
    if (!header) return;
    const hasScrolled = window.scrollY > 18;
    header.classList.toggle("is-scrolled", hasScrolled);
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     2. Μενού κινητών συσκευών (Hamburger Menu)
     ------------------------------------------------------------------------ */
  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav || !header) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Κλείσιμο μενού πλοήγησης" : "Άνοιγμα μενού πλοήγησης"
    );
    mobileNav.hidden = !isOpen;
    header.classList.toggle("is-menu-open", isOpen);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileNav.hidden) {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && !mobileNav.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Ενεργός σύνδεσμος πλοήγησης (μόνο σε σελίδες με εσωτερικές ενότητες)
     ------------------------------------------------------------------------ */
  function setActiveLink(sectionId) {
    const targetHash = "#" + sectionId;
    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        link.classList.toggle("is-active", href === targetHash);
      }
    });
    mobileNavLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        link.classList.toggle("is-active", href === targetHash);
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     4. Ομαλά animations εμφάνισης κατά το scroll (προς τα κάτω & προς τα πάνω)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealElements = document.querySelectorAll(".reveal");

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealElements.length > 0) {
    document.documentElement.classList.add("js-ready");

    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("from-top");
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
            if (entry.boundingClientRect.top < 0) {
              entry.target.classList.add("from-top");
            } else {
              entry.target.classList.remove("from-top");
            }
          }
        });
      },
      {
        rootMargin: "-4% 0px -4% 0px",
        threshold: 0.03
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
