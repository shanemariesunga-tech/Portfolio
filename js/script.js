/* Shane Marie Sunga Portfolio — interactions and editable settings */
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const navCollapse = document.getElementById("mainNav");
  const navLinks = [...document.querySelectorAll('.navbar-nav .nav-link[href^="#"]')];
  const backToTop = document.getElementById("backToTop");
  const sections = [...document.querySelectorAll("main section[id]")];

  // Sticky navigation shadow and back-to-top visibility.
  const handleScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("visible", y > 450);
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Close the Bootstrap mobile menu after a navigation choice.
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (window.bootstrap && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Highlight the nav link for the section currently in view.
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Reveal elements as they enter the viewport.
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("is-visible"));
  }

  // Animate skill bars once the skills area is visible. Edit data-level values in index.html.
  const skillBars = document.querySelectorAll(".skill-track span[data-level]");
  const animateSkills = () => {
    skillBars.forEach(bar => {
      const value = Math.max(0, Math.min(100, Number(bar.dataset.level) || 0));
      bar.style.width = `${value}%`;
    });
  };
  const skillsArea = document.querySelector(".skills-area");
  if (skillsArea && "IntersectionObserver" in window) {
    const skillsObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        animateSkills();
        skillsObserver.disconnect();
      }
    }, { threshold: 0.15 });
    skillsObserver.observe(skillsArea);
  } else {
    animateSkills();
  }

  // Certificate image lightbox.
  const lightbox = document.getElementById("certificateLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxButton = lightbox.querySelector(".lightbox-close");
  let lastFocusedElement = null;

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  };
  document.querySelectorAll(".certificate-item").forEach(item => {
    item.addEventListener("click", () => {
      lastFocusedElement = item;
      lightboxImage.src = item.dataset.full;
      lightboxCaption.textContent = item.dataset.title || "Certificate";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeLightboxButton.focus();
    });
  });
  closeLightboxButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  // Front-end validation only. No message is sent without a configured backend.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...contactForm.querySelectorAll("input, textarea")];
    let valid = true;
    fields.forEach(field => {
      const value = field.value.trim();
      let fieldValid = field.checkValidity() && value.length > 0;
      if (field.type === "text" && field.id === "fullName") fieldValid = fieldValid && value.length >= 2;
      if (field.id === "subject") fieldValid = fieldValid && value.length >= 3;
      if (field.id === "message") fieldValid = fieldValid && value.length >= 10;
      field.classList.toggle("is-invalid", !fieldValid);
      field.classList.toggle("is-valid", fieldValid);
      valid = valid && fieldValid;
    });
    if (!valid) {
      formStatus.textContent = "Please check the highlighted fields and try again.";
      formStatus.style.color = "#b42318";
      const firstInvalid = contactForm.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    formStatus.textContent = "Your details look good! This demo is not connected to a message service, so nothing has been sent.";
    formStatus.style.color = "#7046c8";
  });
  contactForm.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid") && field.checkValidity() && field.value.trim()) {
        field.classList.remove("is-invalid");
      }
    });
  });

  // Back to top.
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Automatically update copyright year.
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // The resume link downloads the PDF once the named file is added to /documents.
  // Keep the link as a normal anchor so browser download behavior remains reliable.
});
