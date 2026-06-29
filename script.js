(function () {
  "use strict";

  // --- GESTION DES PAGES (SPA) ---
  const loader = document.getElementById("loaderOverlay");
  const pages = document.querySelectorAll(".page");
  const navLinks = document.querySelectorAll(".nav-link");
  const pageBtns = document.querySelectorAll(".page-btn");
  const logoHome = document.getElementById("logoHome");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navLinks");

  function navigateTo(pageId) {
    const activePage = document.querySelector(".page.active");
    if (activePage && activePage.id === pageId) return;

    loader.classList.add("show");
    const delay = 400 + Math.random() * 400;

    setTimeout(() => {
      pages.forEach((p) => p.classList.remove("active"));

      const target = document.getElementById(pageId);
      if (target) {
        target.classList.add("active");
        target.style.animation = "none";
        requestAnimationFrame(() => {
          target.style.animation = "";
        });
      }

      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.dataset.page === pageId) link.classList.add("active");
      });

      if (history.pushState) history.pushState(null, "", "#" + pageId);

      loader.classList.remove("show");
      navMenu.classList.remove("open");
    }, delay);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const page = this.dataset.page;
      if (page) navigateTo(page);
    });
  });

  pageBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const page = this.dataset.page;
      if (page) navigateTo(page);
    });
  });

  logoHome.addEventListener("click", () => navigateTo("home"));

  function handleHash() {
    const hash = window.location.hash.replace("#", "");
    if (hash && document.getElementById(hash)) navigateTo(hash);
    else navigateTo("home");
  }

  window.addEventListener("hashchange", handleHash);

  window.addEventListener("load", function () {
    if (window.location.hash) handleHash();
    else navigateTo("home");
    initCarousel();
  });

  // Menu hamburger
  hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
  });

  // Formulaire contact
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("✅ Merci ! Votre message a bien été envoyé.");
    this.reset();
  });

  // --- CARROUSEL ---
  function initCarousel() {
    const slides = document.getElementById("carouselSlides");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const dotsContainer = document.getElementById("carouselDots");

    let currentIndex = 0;
    const totalSlides = slides.children.length;

    // Créer les dots
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("div");
      dot.classList.add("carousel-dot");
      if (i === 0) dot.classList.add("active");
      dot.dataset.index = i;
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll(".carousel-dot");

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;

      currentIndex = index;
      slides.style.transform = `translateX(-${currentIndex * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
      });
    }

    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    // Auto-play toutes les 5 secondes
    let autoPlay = setInterval(() => goToSlide(currentIndex + 1), 5000);

    // Pause au survol
    const container = document.querySelector(".carousel-container");
    container.addEventListener("mouseenter", () => clearInterval(autoPlay));
    container.addEventListener("mouseleave", () => {
      autoPlay = setInterval(() => goToSlide(currentIndex + 1), 5000);
    });

    // Exposer goToSlide pour d'éventuels appels
    window.goToSlide = goToSlide;
  }
})();

