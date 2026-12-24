/* ==========================================================================
   Shinzo Group of Technologies — Interactive UI Logic
   Clean, modular vanilla JavaScript for navigation, modals, carousels, and forms
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Sticky Header Shadow & Active Nav Highlight on Scroll
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  const handleScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);

    const scrollPos = window.scrollY + 140;
    let activeLink = sections[0]?.link;
    for (const item of sections) {
      if (item.target.offsetTop <= scrollPos) {
        activeLink = item.link;
      }
    }
    navLinks.forEach((l) => l.classList.toggle("active", l === activeLink));
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const setDrawerOpen = (open) => {
    mobileDrawer.classList.toggle("open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  };

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.contains("open");
    setDrawerOpen(!isOpen);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     3. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3400);
  };

  /* ------------------------------------------------------------------------
     4. Sign Up / Log In Modal (Top-Right Corner)
     ------------------------------------------------------------------------ */
  const authModal = document.getElementById("authModal");
  const authForm = document.getElementById("authForm");
  const authTabs = document.querySelectorAll(".auth-tab");
  const authTitle = document.getElementById("authModalTitle");
  const authSubtitle = document.getElementById("authModalSubtitle");
  const authSubmitBtn = document.getElementById("authSubmitBtn");
  const authError = document.getElementById("authError");
  let authMode = "signup";

  const setAuthMode = (mode) => {
    authMode = mode;
    authError.textContent = "";
    authForm.classList.toggle("login-mode", mode === "login");
    authTabs.forEach((tab) => {
      const active = tab.dataset.authMode === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (mode === "signup") {
      authTitle.textContent = "Create your account";
      authSubtitle.textContent = "Get early access to Shinzo products and platforms.";
      authSubmitBtn.innerHTML = 'Create Account <span aria-hidden="true">→</span>';
    } else {
      authTitle.textContent = "Welcome back";
      authSubtitle.textContent = "Sign in to your Shinzo Group workspace.";
      authSubmitBtn.innerHTML = 'Log In <span aria-hidden="true">→</span>';
    }
  };

  const openModal = (modalEl) => {
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modalEl) => {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const openSignup = (mode = "signup") => {
    setDrawerOpen(false);
    setAuthMode(mode);
    openModal(authModal);
    setTimeout(() => {
      const firstInput = mode === "signup"
        ? document.getElementById("authName")
        : document.getElementById("authEmail");
      firstInput?.focus();
    }, 120);
  };

  document.getElementById("openSignupBtn").addEventListener("click", () => openSignup("signup"));
  document.getElementById("mobileSignupBtn").addEventListener("click", () => openSignup("signup"));
  document.getElementById("closeAuthModal").addEventListener("click", () => closeModal(authModal));

  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) closeModal(authModal);
  });

  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("authName").value.trim();
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;

    if (authMode === "signup" && !name) {
      authError.textContent = "Please enter your full name.";
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      authError.textContent = "Please enter a valid email address.";
      return;
    }
    if (!password || password.length < 6) {
      authError.textContent = "Password must be at least 6 characters.";
      return;
    }

    authError.textContent = "";
    authForm.reset();
    closeModal(authModal);
    showToast(
      authMode === "signup"
        ? `Welcome aboard, ${name}! Your demo sign-up is saved.`
        : `Signed in as ${email} (demo preview).`
    );
  });

  /* ------------------------------------------------------------------------
     5. Product Detail Modal (Starter content — easy to customize)
     ------------------------------------------------------------------------ */
  const productData = {
    cloud: {
      badge: "01 · Infrastructure",
      title: "Shinzo Cloud Core",
      desc: "High-availability cloud platforms designed for teams shipping mission-critical software without infrastructure friction.",
      features: [
        "Automated multi-region deployment workflows",
        "Real-time health metrics and alert pipelines",
        "Role-based access controls and audit logging",
      ],
    },
    digital: {
      badge: "02 · Product Suite",
      title: "Digital Products & Design Systems",
      desc: "Customer-ready web and mobile applications built with consistent, modular UI components for fast iteration.",
      features: [
        "Responsive web and cross-platform architecture",
        "Reusable component libraries and brand tokens",
        "Fast onboarding and intuitive user workflows",
      ],
    },
    data: {
      badge: "03 · Analytics",
      title: "Unified Analytics Suite",
      desc: "Consolidate product metrics, partner activity, and operational telemetry in one clean, reliable platform.",
      features: [
        "Structured event ingestion and clean schemas",
        "Custom KPI views built for decision-makers",
        "Secure export APIs for BI and downstream tools",
      ],
    },
    gateway: {
      badge: "04 · Integrations",
      title: "SGT Connect Hub",
      desc: "Connect internal systems, third-party SaaS services, and partner APIs through a single resilient integration layer.",
      features: [
        "Standardized REST and webhook management",
        "Retry policies and delivery observability",
        "Partner onboarding templates and sandbox keys",
      ],
    },
  };

  const productModal = document.getElementById("productModal");
  const productModalBadge = document.getElementById("productModalBadge");
  const productModalTitle = document.getElementById("productModalTitle");
  const productModalDesc = document.getElementById("productModalDesc");
  const productModalFeatures = document.getElementById("productModalFeatures");

  const openProductModal = (key) => {
    const info = productData[key];
    if (!info) return;
    productModalBadge.textContent = info.badge;
    productModalTitle.textContent = info.title;
    productModalDesc.textContent = info.desc;
    productModalFeatures.innerHTML = info.features
      .map((item) => `<li><span class="check-icon" aria-hidden="true">✓</span>${item}</li>`)
      .join("");
    openModal(productModal);
  };

  document.querySelectorAll("[data-product]").forEach((btn) => {
    btn.addEventListener("click", () => openProductModal(btn.dataset.product));
  });

  document.getElementById("showcaseViewAllBtn").addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("closeProductModal").addEventListener("click", () => closeModal(productModal));
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) closeModal(productModal);
  });

  document.getElementById("productModalSignup").addEventListener("click", () => {
    closeModal(productModal);
    openSignup("signup");
  });

  // Escape closes any open modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (authModal.classList.contains("open")) closeModal(authModal);
      if (productModal.classList.contains("open")) closeModal(productModal);
    }
  });

  /* ------------------------------------------------------------------------
     6. Testimonials Stacked Carousel
     ------------------------------------------------------------------------ */
  const testimonials = [
    {
      initials: "RM",
      name: "Rohan Mehta",
      role: "Co-Founder, Nexa Labs",
      quote:
        '"Shinzo Group of Technologies brought remarkable clarity to our platform roadmap. Their products integrated cleanly into our workflow and cut deployment overhead right away."',
    },
    {
      initials: "AK",
      name: "Ananya Kulkarni",
      role: "Head of Engineering, Velor Systems",
      quote:
        '"Working with the SGT team felt like extending our own core engineering group. Dependable architecture, clear communication, and fast iteration every sprint."',
    },
    {
      initials: "DP",
      name: "David Patel",
      role: "Director of Operations, Celio Cloud",
      quote:
        '"From initial architecture planning through launch support, every milestone landed cleanly. Their modular platforms give us room to keep adding new products."',
    },
  ];

  let activeSlide = 0;
  const cardEl = document.getElementById("testimonialCard");
  const avatarEl = document.getElementById("testimonialAvatar");
  const nameEl = document.getElementById("testimonialName");
  const roleEl = document.getElementById("testimonialRole");
  const quoteEl = document.getElementById("testimonialQuote");
  const dotsWrap = document.getElementById("testimonialDots");

  testimonials.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot-btn${idx === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Show testimonial ${idx + 1}`);
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-selected", String(idx === 0));
    dot.addEventListener("click", () => renderTestimonial(idx));
    dotsWrap.appendChild(dot);
  });

  const renderTestimonial = (index) => {
    activeSlide = (index + testimonials.length) % testimonials.length;
    const item = testimonials[activeSlide];
    cardEl.classList.add("fade");

    setTimeout(() => {
      avatarEl.textContent = item.initials;
      nameEl.textContent = item.name;
      roleEl.textContent = item.role;
      quoteEl.textContent = item.quote;
      cardEl.classList.remove("fade");
    }, 170);

    Array.from(dotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === activeSlide);
      dot.setAttribute("aria-selected", String(i === activeSlide));
    });
  };

  document.getElementById("prevTestimonialBtn").addEventListener("click", () => renderTestimonial(activeSlide - 1));
  document.getElementById("nextTestimonialBtn").addEventListener("click", () => renderTestimonial(activeSlide + 1));

  /* ------------------------------------------------------------------------
     7. Insights Horizontal Scroll Controls
     ------------------------------------------------------------------------ */
  const insightsTrack = document.getElementById("insightsTrack");
  const scrollInsights = (dir) => {
    const step = Math.max(280, Math.round(insightsTrack.clientWidth * 0.48));
    insightsTrack.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  document.getElementById("insightPrevBtn").addEventListener("click", () => scrollInsights(-1));
  document.getElementById("insightNextBtn").addEventListener("click", () => scrollInsights(1));

  /* ------------------------------------------------------------------------
     8. Support Form Handler
     ------------------------------------------------------------------------ */
  const supportForm = document.getElementById("supportForm");
  supportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("supportName").value.trim();
    const email = document.getElementById("supportEmail").value.trim();
    const msg = document.getElementById("supportMsg").value.trim();

    if (!name || !email || !msg) {
      showToast("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Please enter a valid email address.");
      return;
    }

    supportForm.reset();
    showToast(`Thanks, ${name}! Your message has been received (demo preview).`);
  });
});
