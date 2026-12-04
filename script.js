// 1. Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 2. Initialize Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

// 3. Synchronize Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");
const copyEmailBtn = document.getElementById("copy-email");

const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightbox-media");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxTag = document.getElementById("lightbox-tag");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxClose = document.getElementById("lightbox-close");

let currentGallery = [];
let currentIndex = 0;

// Category Filtering
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selected = btn.dataset.filter;
    cards.forEach((card) => {
      const match = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !match);
    });

    ScrollTrigger.refresh();
  });
});

// Render Active Lightbox Slide
function renderLightboxSlide() {
  const hasMultiple = currentGallery.length > 1;
  lightboxPrev.classList.toggle("hidden", !hasMultiple);
  lightboxNext.classList.toggle("hidden", !hasMultiple);
  lightboxCounter.textContent = hasMultiple
    ? `${currentIndex + 1} / ${currentGallery.length}`
    : "";

  if (currentGallery.length === 0) {
    lightboxMedia.classList.add("hidden");
    return;
  }

  lightboxMedia.classList.remove("hidden");
  lightboxImg.style.display = "block";
  lightboxImg.src = currentGallery[currentIndex];
}

lightboxImg.addEventListener("error", () => {
  lightboxImg.style.display = "none";
});

// Open Lightbox Modal
function openLightbox(card) {
  const img = card.querySelector("img");
  lightboxTag.textContent = card.querySelector(".tag").textContent;
  lightboxTitle.textContent = card.querySelector("h3").textContent;
  lightboxDesc.textContent = card.querySelector("p").textContent;
  lightboxImg.alt = img ? img.alt : "";

  const galleryAttr = card.dataset.gallery;
  if (galleryAttr) {
    currentGallery = galleryAttr
      .split(",")
      .map((src) => src.trim())
      .filter(Boolean);
  } else if (img && img.getAttribute("src")) {
    currentGallery = [img.getAttribute("src")];
  } else {
    currentGallery = [];
  }

  currentIndex = 0;
  renderLightboxSlide();
  lightbox.showModal();
  lenis.stop();
}

function stepGallery(direction) {
  if (currentGallery.length <= 1) return;
  currentIndex =
    (currentIndex + direction + currentGallery.length) % currentGallery.length;
  renderLightboxSlide();
}

cards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(card);
    }
  });
});

lightboxPrev.addEventListener("click", () => stepGallery(-1));
lightboxNext.addEventListener("click", () => stepGallery(1));
lightboxClose.addEventListener("click", () => lightbox.close());

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

lightbox.addEventListener("close", () => {
  lenis.start();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  if (e.key === "ArrowLeft") stepGallery(-1);
  if (e.key === "ArrowRight") stepGallery(1);
});

// One-Click Copy Email
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
      copyEmailBtn.classList.add("copied");
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
        copyEmailBtn.classList.remove("copied");
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Subtle Header Entrance
gsap.from("header > *", {
  y: 20,
  opacity: 0,
  duration: 0.85,
  stagger: 0.1,
  ease: "power3.out",
  clearProps: "transform"
});

// Portfolio Cards Scroll Reveal
cards.forEach((card) => {
  gsap.from(card, {
    y: 28,
    opacity: 0,
    duration: 0.75,
    ease: "power2.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: card,
      start: "top 88%",
      once: true
    }
  });
});