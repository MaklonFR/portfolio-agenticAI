/* -------------------------------------------------------------------------- */
/*  Utility Functions                                                         */
/* -------------------------------------------------------------------------- */
const select = (selector, scope = document) => scope.querySelector(selector);
const selectAll = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/* -------------------------------------------------------------------------- */
/*  Dark Mode Toggle with localStorage                                        */
/* -------------------------------------------------------------------------- */
const themeToggle = () => {
  const toggleBtn = select("#themeToggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const savedTheme = localStorage.getItem("theme");
  const isDark = savedTheme ? savedTheme === "dark" : prefersDark;

  document.body.classList.toggle("dark", isDark);

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
  });
};

/* -------------------------------------------------------------------------- */
/*  Typing Effect                                                             */
/* -------------------------------------------------------------------------- */
const typingEffect = () => {
  const typingText = select("#typingText");
  const phrases = ["Fullstack Developer", "Web Designer", "AI Enthusiast"];
  let currentPhrase = 0;
  let currentChar = 0;
  let isDeleting = false;

  const type = () => {
    const phrase = phrases[currentPhrase];
    const displayText = isDeleting ? phrase.slice(0, currentChar--) : phrase.slice(0, currentChar++);
    typingText.textContent = displayText;

    if (!isDeleting && currentChar === phrase.length) {
      isDeleting = true;
      setTimeout(type, 1500);
      return;
    }

    if (isDeleting && currentChar === 0) {
      isDeleting = false;
      currentPhrase = (currentPhrase + 1) % phrases.length;
    }

    const delay = isDeleting ? 80 : 120;
    setTimeout(type, delay);
  };

  type();
};

/* -------------------------------------------------------------------------- */
/*  Smooth Scroll                                                             */
/* -------------------------------------------------------------------------- */
const smoothScroll = () => {
  selectAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        event.preventDefault();
        select(targetId)?.scrollIntoView({ behavior: "smooth" });
        select("#mainNav")?.classList.remove("open");
      }
    });
  });
};

/* -------------------------------------------------------------------------- */
/*  Scroll Reveal                                                             */
/* -------------------------------------------------------------------------- */
const scrollReveal = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  selectAll(".reveal").forEach((element) => observer.observe(element));
};

/* -------------------------------------------------------------------------- */
/*  Navigation Toggle                                                         */
/* -------------------------------------------------------------------------- */
const navigationToggle = () => {
  const navToggle = select("#navToggle");
  const mainNav = select("#mainNav");

  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
};

/* -------------------------------------------------------------------------- */
/*  Progress Bars                                                             */
/* -------------------------------------------------------------------------- */
const animateSkills = () => {
  const bars = selectAll(".bar span");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progress = entry.target.dataset.progress;
          entry.target.style.width = `${progress}%`;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  bars.forEach((bar) => observer.observe(bar));
};

/* -------------------------------------------------------------------------- */
/*  Projects Modal                                                            */
/* -------------------------------------------------------------------------- */
const projectDetails = {
  p1: {
    title: "AI Operations Dashboard",
    description:
      "Centralized observability layer for ML pipelines, featuring model health, anomaly detection, and proactive alerting.",
    image: "assets/img/project1.jpg",
    highlights: ["Live model metrics", "Configurable alerting", "Role-based access"],
    demo: "#",
    source: "#",
  },
  p2: {
    title: "Smart Commerce Platform",
    description:
      "Composable commerce backend powering multi-brand storefronts with contextual recommendations and analytics.",
    image: "assets/img/project2.jpg",
    highlights: ["Headless architecture", "Personalization engine", "Realtime dashboards"],
    demo: "#",
    source: "#",
  },
  p3: {
    title: "Adaptive Learning App",
    description:
      "AI-assisted LMS delivering personalized learning paths across web and mobile with gamified progress tracking.",
    image: "assets/img/project3.jpg",
    highlights: ["Dynamic curriculum", "Gamification", "Offline-first"],
    demo: "#",
    source: "#",
  },
  p4: {
    title: "Fintech Insights Suite",
    description:
      "Secure analytics platform for fintech institutions including risk scoring, AML automation, and executive dashboards.",
    image: "assets/img/project4.jpg",
    highlights: ["Risk scoring models", "Automated reporting", "Multi-tenant"],
    demo: "#",
    source: "#",
  },
  p5: {
    title: "Telehealth Collaboration",
    description:
      "HIPAA-compliant telehealth solution with integrated EHR, AI triage, and collaboration tools for providers.",
    image: "assets/img/project5.jpg",
    highlights: ["EHR integration", "AI triage", "Secure messaging"],
    demo: "#",
    source: "#",
  },
  p6: {
    title: "Productivity OS",
    description:
      "Unified productivity workspace that combines notes, tasks, automations, and knowledge graph search.",
    image: "assets/img/project6.jpg",
    highlights: ["Linked knowledge graph", "Custom automations", "Cross-platform sync"],
    demo: "#",
    source: "#",
  },
};

const projectModal = () => {
  const cards = selectAll(".project-card");
  const modal = select("#projectModal");
  const overlay = select("#overlay");
  const closeBtn = select("#modalClose");

  const openModal = (projectId) => {
    const data = projectDetails[projectId];
    if (!data) return;

    select("#modalImage").src = data.image;
    select("#modalImage").alt = data.title;
    select("#modalTitle").textContent = data.title;
    select("#modalDescription").textContent = data.description;

    const highlightsList = select("#modalHighlights");
    highlightsList.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");

    select("#modalDemo").href = data.demo;
    select("#modalSource").href = data.source;

    modal.classList.add("active");
    overlay.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    modal.classList.remove("active");
    overlay.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project));
  });

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
};

/* -------------------------------------------------------------------------- */
/*  Contact Form Validation                                                   */
/* -------------------------------------------------------------------------- */
const contactFormValidation = () => {
  const form = select("#contactForm");

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = select("#name").value.trim();
    const email = select("#email").value.trim();
    const message = select("#message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email.");
      return;
    }

    alert("Message sent successfully!");
    window.location.href = `mailto:hello@alexpratama.dev?subject=New inquiry from ${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(message)}%0A%0AContact: ${email}`;
    form.reset();
  });
};

/* -------------------------------------------------------------------------- */
/*  Footer Year                                                               */
/* -------------------------------------------------------------------------- */
const updateYear = () => {
  const yearSpan = select("#year");
  yearSpan.textContent = new Date().getFullYear();
};

/* -------------------------------------------------------------------------- */
/*  Init                                                                      */
/* -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  themeToggle();
  typingEffect();
  smoothScroll();
  scrollReveal();
  navigationToggle();
  animateSkills();
  projectModal();
  contactFormValidation();
  updateYear();
});

