/* ============================================
   script.js — Portfolio Site by Shahzair Hussain
   Complete Interactive System (2025 Edition)
   ============================================ */
// ========== Theme Toggle ==========
const toggle = document.getElementById("mode-toggle");
toggle?.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  document.body.classList.toggle("bg-white");
  document.body.classList.toggle("text-gray-900");
  localStorage.theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
});
if (localStorage.theme === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

// ========== AOS Init ==========
AOS.init({
  duration: 1000,
  once: true,
  offset: 120
});

// ========== Smooth Scrolling ==========
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target?.scrollIntoView({ behavior: "smooth" });
  });
});

// ========== Active Link Highlight ==========
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.classList.remove("text-blue-500");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("text-blue-500");
    }
  });
});

// ========== Mobile Menu Toggle ==========
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("mobile-menu");
menuBtn?.addEventListener("click", () => {
  navMenu?.classList.toggle("hidden");
});

// ========== Hero Fade-In ==========
window.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector("#home");
  if (hero) {
    hero.style.opacity = 0;
    hero.style.transform = "translateY(50px)";
    setTimeout(() => {
      hero.style.transition = "all 1.2s ease";
      hero.style.opacity = 1;
      hero.style.transform = "translateY(0)";
    }, 300);
  }
});

// ========== Skills Animation ==========
function animateSkills() {
  const section = document.querySelector("#skills");
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    const skillCards = section.querySelectorAll(".skill-card");
    skillCards.forEach(card => {
      const progressEl = card.querySelector(".progress");
      const counterEl = card.querySelector(".counter");
      if (!progressEl || !counterEl) return;
      if (progressEl.dataset.animated) return;
      const target = parseInt(progressEl.getAttribute("data-width") || "0", 10);
      progressEl.dataset.animated = "true";

      let count = 0;
      const duration = 1000;
      const stepTime = Math.max(20, Math.floor(duration / target));
      const timer = setInterval(() => {
        count++;
        progressEl.style.width = count + "%";
        counterEl.textContent = count + "%";
        if (count >= target) clearInterval(timer);
      }, stepTime);
    });

    window.removeEventListener("scroll", animateSkills);
  }
}
window.addEventListener("scroll", animateSkills);
window.addEventListener("DOMContentLoaded", animateSkills);

// ========== Project Filter (if used) ==========
const filterBtns = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove("bg-blue-600"));
    btn.classList.add("bg-blue-600");
    projectCards.forEach(card => {
      const category = card.dataset.category;
      card.classList.toggle("hidden", !(filter === "all" || category === filter));
    });
  });
});

// ========== Services Hover Effects ==========
const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("shadow-lg", "shadow-blue-500/40", "scale-105");
  });
  card.addEventListener("mouseleave", () => {
    card.classList.remove("shadow-lg", "shadow-blue-500/40", "scale-105");
  });
});

// ========== Contact Form ==========
const contactForm = document.getElementById("contact-form");
const contactMsg = document.getElementById("contact-msg");
const contactBtn = document.getElementById("contact-btn");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = contactForm.querySelector("#name")?.value.trim();
    const email = contactForm.querySelector("#email")?.value.trim();
    const message = contactForm.querySelector("#message")?.value.trim();

    if (!name || !email || !message) {
      if (contactMsg) {
        contactMsg.textContent = "⚠️ Please fill in all fields";
        contactMsg.classList.add("text-yellow-400");
      }
      return;
    }
    if (contactMsg) {
      contactMsg.textContent = "Sending...";
    }
    if (contactBtn) {
      contactBtn.disabled = true;
      contactBtn.textContent = "Sending...";
    }

    setTimeout(() => {
      if (contactMsg) {
        contactMsg.textContent = "✅ Message sent successfully!";
        contactMsg.classList.remove("text-yellow-400");
        contactMsg.classList.add("text-green-400");
      }
      contactForm.reset();
      if (contactBtn) {
        contactBtn.disabled = false;
        contactBtn.textContent = "Send Message";
      }
    }, 1200);
  });
}

// ========== Typed Text (if used) ==========
const typedText = document.getElementById("typed-text");
if (typedText) {
  const words = ["Web Developer", "Designer", "Problem Solver", "Freelancer"];
  let wordIndex = 0, charIndex = 0, deleting = false;
  function type() {
    const currentWord = words[wordIndex];
    typedText.textContent = currentWord.substring(0, charIndex);
    if (!deleting) {
      charIndex++;
      if (charIndex > currentWord.length + 5) deleting = true;
    } else {
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 80 : 120);
  }
  type();
}

