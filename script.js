const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTag = document.getElementById("lightbox-tag");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxClose = document.getElementById("lightbox-close");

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
  });
});

// Lightbox Preview
function openLightbox(card) {
  const img = card.querySelector("img");
  lightboxTag.textContent = card.querySelector(".tag").textContent;
  lightboxTitle.textContent = card.querySelector("h3").textContent;
  lightboxDesc.textContent = card.querySelector("p").textContent;

  if (img && img.getAttribute("src") && img.style.display !== "none") {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxImg.style.display = "block";
  } else {
    lightboxImg.style.display = "none";
  }

  lightbox.showModal();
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

lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});