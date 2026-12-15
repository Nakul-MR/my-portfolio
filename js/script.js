/**
 * Nakul Krishna MR — Interactive Developer Portfolio
 * Pure Vanilla JavaScript (no external libraries or frameworks)
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const init = () => {
    document.documentElement.classList.add("js-ready");

    setupIntroLoader();
    setupCurrentYear();
    setupScrollProgressAndHeader();
    setupMobileNavigation();
    setupSmoothScrolling();
    setupActiveSectionTracking();
    setupScrollReveal();
    setupSkillsInteraction();
    setupProjectExpanders();
    setupCopyEmail();
    setupContactForm();
    setupBackToTop();
    setupCustomCursor();
  };

  /* ------------------------------------------------------------------------
     1. Subtle Intro Loader
     ------------------------------------------------------------------------ */
  function setupIntroLoader() {
    const loader = document.getElementById("intro-loader");
    if (!loader) return;

    if (prefersReducedMotion.matches) {
      loader.classList.add("is-done");
      return;
    }

    document.documentElement.classList.add("js-loading");

    const dismiss = () => {
      loader.classList.add("is-done");
      window.setTimeout(() => {
        document.documentElement.classList.remove("js-loading");
      }, 500);
    };

    window.setTimeout(dismiss, 550);
  }

  /* ------------------------------------------------------------------------
     2. Footer Current Year
     ------------------------------------------------------------------------ */
  function setupCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     3. Scroll Progress Bar & Sticky Header State
     ------------------------------------------------------------------------ */
  function setupScrollProgressAndHeader() {
    const progressBar = document.getElementById("scroll-progress-bar");
    const header = document.getElementById("site-header");
    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`;
      }

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 24);
      }

      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setupMobileNavigation() {
    const toggleBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) return;

    const mobileLinks = mobileNav.querySelectorAll(".mobile-nav__link");

    const setMenuState = (open) => {
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobileNav.setAttribute("aria-hidden", String(!open));
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && mobileNav.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Smooth Scrolling for Internal Links
     ------------------------------------------------------------------------ */
  function setupSmoothScrolling() {
    const header = document.getElementById("site-header");
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        const headerOffset = header ? header.offsetHeight : 0;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });

        // Update URL hash cleanly without jumping
        if (window.history && window.history.pushState) {
          window.history.pushState(null, "", targetId);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Active Section Tracking & Animated Desktop Nav Indicator
     ------------------------------------------------------------------------ */
  function setupActiveSectionTracking() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav__link"));
    const indicator = document.getElementById("nav-indicator");
    const navList = document.getElementById("desktop-nav-list");

    const trackedIds = ["home", "about", "skills", "experience", "projects", "contact"];
    const sections = trackedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const moveIndicator = (activeLink) => {
      if (!indicator || !navList || !activeLink) return;
      const listRect = navList.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();

      if (listRect.width === 0 || linkRect.width === 0) return;

      indicator.style.width = `${linkRect.width}px`;
      indicator.style.transform = `translateX(${linkRect.left - listRect.left}px)`;
      indicator.style.opacity = "1";
    };

    const setActiveSection = (sectionId) => {
      let activeDesktopLink = null;

      navLinks.forEach((link) => {
        const isMatch = link.dataset.section === sectionId;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) activeDesktopLink = link;
      });

      mobileLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === sectionId);
      });

      if (activeDesktopLink) {
        moveIndicator(activeDesktopLink);
      }
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -50% 0px",
          threshold: 0,
        }
      );

      sections.forEach((section) => observer.observe(section));
    }

    // Initialize indicator position and keep aligned on resize
    const initialActive = navLinks.find((link) => link.classList.contains("is-active")) || navLinks[0];
    if (initialActive) {
      window.requestAnimationFrame(() => moveIndicator(initialActive));
    }

    window.addEventListener("resize", () => {
      const currentActive = navLinks.find((link) => link.classList.contains("is-active"));
      if (currentActive) moveIndicator(currentActive);
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll-Triggered Reveal Animations & Animated Timelines
     ------------------------------------------------------------------------ */
  function setupScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const timelines = Array.from(document.querySelectorAll(".reveal-timeline"));

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      timelines.forEach((tl) => tl.classList.add("is-animated"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        let batchDelay = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.min(batchDelay, 240)}ms`;
            entry.target.classList.add("is-revealed");
            batchDelay += 60;
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const timelineObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-animated");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    timelines.forEach((tl) => timelineObserver.observe(tl));
  }

  /* ------------------------------------------------------------------------
     8. Interactive Technical Skills Filter & Tag Selection
     ------------------------------------------------------------------------ */
  function setupSkillsInteraction() {
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const categories = Array.from(document.querySelectorAll(".skill-category"));
    const skillTags = Array.from(document.querySelectorAll(".skill-tag"));

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedFilter = btn.dataset.filter;

        filterButtons.forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle("is-active", isActive);
          other.setAttribute("aria-selected", String(isActive));
        });

        categories.forEach((category) => {
          const matches = selectedFilter === "all" || category.dataset.category === selectedFilter;
          category.classList.toggle("is-hidden", !matches);
          if (matches) {
            category.classList.add("is-revealed");
          }
        });
      });
    });

    skillTags.forEach((tag) => {
      tag.setAttribute("aria-pressed", "false");
      tag.addEventListener("click", () => {
        const pressed = tag.getAttribute("aria-pressed") === "true";
        tag.setAttribute("aria-pressed", String(!pressed));
        tag.classList.toggle("is-selected", !pressed);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Expandable Project Details
     ------------------------------------------------------------------------ */
  function setupProjectExpanders() {
    const toggleButtons = Array.from(document.querySelectorAll("[data-project-toggle]"));

    toggleButtons.forEach((btn) => {
      const card = btn.closest(".project-card");
      const detailsId = btn.getAttribute("aria-controls");
      const detailsPanel = detailsId ? document.getElementById(detailsId) : null;
      const labelEl = btn.querySelector(".project-toggle__label");

      if (!card || !detailsPanel) return;

      const toggleDetails = () => {
        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        const nextState = !isExpanded;

        btn.setAttribute("aria-expanded", String(nextState));
        card.classList.toggle("is-expanded", nextState);
        detailsPanel.hidden = !nextState;

        if (labelEl) {
          labelEl.textContent = nextState ? "HIDE DETAILS" : "VIEW DETAILS";
        }
      };

      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleDetails();
      });

      const summary = card.querySelector(".project-card__summary");
      if (summary) {
        summary.addEventListener("click", (event) => {
          if (event.target.closest("a, button")) return;
          toggleDetails();
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for non-HTTPS local file previews
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const success = document.execCommand("copy");
    document.body.removeChild(helper);
    return success;
  }

  function setupCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");
    if (!copyBtn || !feedback) return;

    const btnText = copyBtn.querySelector("span");
    const email = copyBtn.dataset.email || "nakulmr289@gmail.com";
    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      try {
        await copyTextToClipboard(email);
        feedback.textContent = `Copied ${email} to clipboard.`;
        if (btnText) btnText.textContent = "COPIED";
      } catch (_err) {
        feedback.textContent = `Clipboard unavailable. Email: ${email}`;
      }

      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (btnText) btnText.textContent = "COPY EMAIL";
      }, 2400);
    });
  }

  /* ------------------------------------------------------------------------
     11. Contact Form Validation, Mailto Launch & Honest Fallback
     ------------------------------------------------------------------------ */
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    if (!form || !statusBox) return;

    const recipient = "nakulmr289@gmail.com";

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const subjectInput = document.getElementById("contact-subject");
      const messageInput = document.getElementById("contact-message");

      const fields = [nameInput, emailInput, subjectInput, messageInput];
      let firstInvalid = null;

      fields.forEach((field) => {
        if (!field) return;
        const valid = field.checkValidity() && field.value.trim().length > 0;
        field.classList.toggle("is-invalid", !valid);
        if (!valid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        statusBox.hidden = false;
        statusBox.textContent = "Please complete all required fields with a valid email address before sending.";
        firstInvalid.focus();
        return;
      }

      const name = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      const formattedBody = [
        `Name: ${name}`,
        `Email: ${senderEmail}`,
        "",
        message,
      ].join("\n");

      const mailtoHref =
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;

      // Build honest status & fallback UI safely without innerHTML injection
      statusBox.hidden = false;
      statusBox.replaceChildren();

      const notice = document.createElement("p");
      notice.textContent =
        "Opening your default email client with your drafted message. If no email app opens, use the fallback options below:";

      const actions = document.createElement("div");
      actions.className = "form-status__actions";

      const mailLink = document.createElement("a");
      mailLink.href = mailtoHref;
      mailLink.className = "btn btn--secondary";
      mailLink.textContent = "OPEN EMAIL CLIENT";

      const copyDraftBtn = document.createElement("button");
      copyDraftBtn.type = "button";
      copyDraftBtn.className = "btn btn--secondary";
      copyDraftBtn.textContent = "COPY MESSAGE DRAFT";
      copyDraftBtn.addEventListener("click", async () => {
        try {
          await copyTextToClipboard(`To: ${recipient}\nSubject: ${subject}\n\n${formattedBody}`);
          copyDraftBtn.textContent = "DRAFT COPIED";
        } catch (_err) {
          copyDraftBtn.textContent = "COPY FAILED";
        }
      });

      actions.appendChild(mailLink);
      actions.appendChild(copyDraftBtn);
      statusBox.appendChild(notice);
      statusBox.appendChild(actions);

      // Trigger mailto handler
      window.location.href = mailtoHref;
    });

    form.addEventListener("input", (event) => {
      const target = event.target;
      if (target && target.classList && target.classList.contains("is-invalid")) {
        if (target.checkValidity() && target.value.trim().length > 0) {
          target.classList.remove("is-invalid");
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Back to Top Button
     ------------------------------------------------------------------------ */
  function setupBackToTop() {
    const backToTopBtn = document.getElementById("back-to-top");
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      });
    });
  }

  /* ------------------------------------------------------------------------
     13. Subtle Custom Cursor (Desktop Pointer Only)
     ------------------------------------------------------------------------ */
  function setupCustomCursor() {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 960px)");
    if (!finePointer.matches || prefersReducedMotion.matches) return;

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = null;

    const render = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;

      rafId = window.requestAnimationFrame(render);
    };

    document.addEventListener(
      "mousemove",
      (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!visible) {
          visible = true;
          ringX = mouseX;
          ringY = mouseY;
          dot.classList.add("is-visible");
          ring.classList.add("is-visible");
          if (!rafId) rafId = window.requestAnimationFrame(render);
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      visible = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    const interactiveSelector = "a, button, input, textarea, .info-card, .project-card";
    document.addEventListener("mouseover", (event) => {
      if (event.target.closest(interactiveSelector)) {
        ring.classList.add("is-hovering");
      }
    });

    document.addEventListener("mouseout", (event) => {
      if (event.target.closest(interactiveSelector)) {
        ring.classList.remove("is-hovering");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
