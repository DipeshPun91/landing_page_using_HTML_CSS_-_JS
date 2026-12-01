// ============================================================
// Brainwave.io — Landing Page Interactions
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  // ----------------------------------------------------------
  // Mobile menu
  // ----------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  const headerBtn = document.querySelector(".header-btn");

  function openMobileMenu() {
    mainNav.classList.add("active");
    document.body.classList.add("menu-open");
    mobileMenuBtn.setAttribute("aria-expanded", "true");

    const icon = mobileMenuBtn.querySelector("i");
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");

    // Add mobile CTA once
    if (!mainNav.querySelector(".header-btn.mobile-visible")) {
      const mobileBtn = document.createElement("button");
      mobileBtn.type = "button";
      mobileBtn.className = "header-btn mobile-visible";
      mobileBtn.textContent = "Get started a project";
      mobileBtn.addEventListener("click", () => {
        closeMobileMenu();
        alert(
          "Thank you for your interest! This would navigate to the project page in a real implementation.",
        );
      });
      mainNav.appendChild(mobileBtn);
    }
  }

  function closeMobileMenu() {
    mainNav.classList.remove("active");
    document.body.classList.remove("menu-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");

    const icon = mobileMenuBtn.querySelector("i");
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");

    const mobileBtn = mainNav.querySelector(".header-btn.mobile-visible");
    if (mobileBtn) mobileBtn.remove();
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      if (mainNav.classList.contains("active")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (
      mainNav.classList.contains("active") &&
      !e.target.closest("#mainNav") &&
      !e.target.closest("#mobileMenuBtn")
    ) {
      closeMobileMenu();
    }
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mainNav.classList.contains("active")) {
      closeMobileMenu();
    }
  });

  // Close on resize to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && mainNav.classList.contains("active")) {
      closeMobileMenu();
    }
  });

  // ----------------------------------------------------------
  // Header scroll effect
  // ----------------------------------------------------------
  const header = document.querySelector("header");
  window.addEventListener(
    "scroll",
    () => {
      if (header) {
        header.classList.toggle("scrolled", window.pageYOffset > 100);
      }
    },
    { passive: true },
  );

  // ----------------------------------------------------------
  // Nav items — smooth scroll + keyboard support
  // ----------------------------------------------------------
  const navMap = {
    Demos: ".hero-section",
    Pages: ".services-section",
    Support: ".contact-section",
    Contact: ".contact-section",
  };

  document.querySelectorAll("nav ul li").forEach((item) => {
    item.addEventListener("click", () => {
      closeMobileMenu();
      const target = document.querySelector(navMap[item.textContent.trim()]);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });

    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.click();
      }
    });
  });

  // ----------------------------------------------------------
  // Service card links
  // ----------------------------------------------------------
  document.querySelectorAll(".card-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const card = link.closest(".service-card");
      const title =
        card?.querySelector(".card-title")?.textContent || "service";
      alert(`Navigating to detailed ${title} service page`);
    });
  });

  // ----------------------------------------------------------
  // Pricing buttons
  // ----------------------------------------------------------
  document.querySelectorAll(".plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan =
        btn.closest(".pricing-card")?.querySelector(".plan-badge span")
          ?.textContent || "plan";
      alert(`You selected the ${plan} plan. Redirecting to checkout...`);
    });
  });

  // ----------------------------------------------------------
  // Play button
  // ----------------------------------------------------------
  const playButton = document.querySelector(".play-button");
  if (playButton) {
    playButton.addEventListener("click", () => {
      alert("Video would play here in a real implementation.");
    });
  }

  // ----------------------------------------------------------
  // Main CTA buttons
  // ----------------------------------------------------------
  document
    .querySelectorAll(".hero-btn, .footer-cta-btn, .header-btn")
    .forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        alert(
          "Thank you for your interest! This would navigate to the project page in a real implementation.",
        );
      });
    });

  // ----------------------------------------------------------
  // Social icons
  // ----------------------------------------------------------
  document.querySelectorAll(".social-icon").forEach((icon) => {
    icon.addEventListener("click", (e) => {
      e.preventDefault();
      const label = icon.getAttribute("aria-label") || "social";
      alert(`Opening Brainwave.io ${label} page`);
    });
  });

  // ----------------------------------------------------------
  // Footer links
  // ----------------------------------------------------------
  document.querySelectorAll(".footer-column ul li").forEach((item) => {
    item.addEventListener("click", () => {
      alert(`Navigating to ${item.textContent} page`);
    });
  });

  // ----------------------------------------------------------
  // Contact form
  // ----------------------------------------------------------
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector(".submit-btn");
      const original = btn.textContent;
      btn.textContent = "Sending...";
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        contactForm.reset();
        alert("Thank you for your message! We will get back to you soon.");
      }, 800);
    });
  }
});
