// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  const isExpanded = mobileMenu.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isExpanded);
});

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    }
  });
});

// ===== FADE / SLIDE-IN ON SCROLL (Menggunakan IntersectionObserver) =====
const animatedElements = document.querySelectorAll(".fade-in, .slide-in-left, .slide-in-right, .fade-in-section");

const animationObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

animatedElements.forEach((el) => animationObserver.observe(el));

// ===== PARTICLE BACKGROUND (HERO SECTION) =====
const canvas = document.getElementById("particleCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let particlesArray = [];

  // ✅ PERBAIKAN: Pindahkan deklarasi class dan function ke atas sebelum dipanggil.
  class Particle {
    constructor(x, y, size, directionX, directionY) {
      this.x = x; this.y = y; this.size = size; this.directionX = directionX; this.directionY = directionY;
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fill();
    }
    update() {
      if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
      if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
      this.x += this.directionX; this.y += this.directionY; this.draw();
    }
  }

  function initParticles() {
    particlesArray = [];
    const numberOfParticles = Math.min(Math.floor(canvas.width / 15), 80);
    for (let i = 0; i < numberOfParticles; i++) {
      const size = Math.random() * 2 + 1;
      const x = Math.random() * (canvas.width - size * 2) + size;
      const y = Math.random() * (canvas.height - size * 2) + size;
      const directionX = (Math.random() - 0.5) * 0.5;
      const directionY = (Math.random() - 0.5) * 0.5;
      particlesArray.push(new Particle(x, y, size, directionX, directionY));
    }
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = document.querySelector(".hero").offsetHeight;
    initParticles();
  }
  
  function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach((particle) => particle.update());
  }

  // Sekarang aman untuk memanggil fungsi-fungsi ini
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animateParticles();
}

// ===== YEAR AUTO UPDATE =====
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// === Accordion Functionality + Dynamic Image ===
document.addEventListener("DOMContentLoaded", () => {
  const accordionItems = document.querySelectorAll(".accordion-item");
  const trainingImage = document.getElementById("trainingImage");
  const mockupFrame = document.querySelector(".mockup-frame");

  if (accordionItems.length && trainingImage && mockupFrame) {
    accordionItems.forEach(item => {
      const header = item.querySelector(".accordion-header");

      header.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        accordionItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".accordion-content").style.maxHeight = null;
          }
        });

        if (!isActive) {
          item.classList.add("active");
          const content = item.querySelector(".accordion-content");
          content.style.maxHeight = content.scrollHeight + "px";
          
          const newImage = item.getAttribute("data-image");
          mockupFrame.classList.add("fade");
          setTimeout(() => {
            trainingImage.src = newImage;
            mockupFrame.classList.remove("fade");
          }, 300);
        } else {
          item.classList.remove("active");
          item.querySelector(".accordion-content").style.maxHeight = null;
        }
      });
    });
  }
});

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.getElementById("backToTopBtn");

if (backToTopBtn) {
  // Tampilkan/sembunyikan tombol berdasarkan posisi scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) { // Tombol muncul setelah scroll 400px
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  // Aksi saat tombol diklik: scroll ke atas dengan mulus
  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Mencegah 'jump' ke #top
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Premium Mobile Accordion STS
document.querySelectorAll(".mobile-accordion-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");

    const panel = btn.nextElementSibling;

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});
