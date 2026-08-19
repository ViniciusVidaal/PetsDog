const WHATSAPP_URL =
  "https://wa.me/5561992204378?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20para%20meu%20pet.";

document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  link.href = WHATSAPP_URL;
});

document.querySelectorAll(".gallery-slide img").forEach((image) => {
  image.addEventListener("error", () => {
    image.closest(".gallery-slide")?.classList.add("has-image-error");
    image.removeAttribute("src");
  });
});

const preloader = document.querySelector(".preloader");
window.addEventListener("load", () => {
  window.setTimeout(() => {
    preloader?.classList.add("is-hidden");
  }, 650);
});

window.setTimeout(() => {
  preloader?.classList.add("is-hidden");
}, 1900);

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", Boolean(isOpen));
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const heroSlides = Array.from(document.querySelectorAll(".hero__slide"));
let heroIndex = 0;

window.setInterval(() => {
  if (!heroSlides.length) return;
  heroSlides[heroIndex].classList.remove("is-active");
  heroIndex = (heroIndex + 1) % heroSlides.length;
  heroSlides[heroIndex].classList.add("is-active");
}, 5200);

function setupDotsCarousel(cardsSelector, dotsSelector, interval = 4600) {
  const cards = Array.from(document.querySelectorAll(cardsSelector));
  const dotsContainer = document.querySelector(dotsSelector);
  if (!cards.length || !dotsContainer) return;

  let index = 0;
  let timer;

  function setActive(nextIndex) {
    cards.forEach((card, cardIndex) => {
      card.classList.toggle("is-active", cardIndex === nextIndex);
    });

    dotsContainer.querySelectorAll("button").forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === nextIndex);
      dot.setAttribute("aria-current", dotIndex === nextIndex ? "true" : "false");
    });

    index = nextIndex;
  }

  function restart() {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      setActive((index + 1) % cards.length);
    }, interval);
  }

  cards.forEach((_, cardIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver item ${cardIndex + 1}`);
    dot.addEventListener("click", () => {
      setActive(cardIndex);
      restart();
    });
    dotsContainer.appendChild(dot);
  });

  setActive(0);
  restart();
}

setupDotsCarousel(".care-card", ".care-dots");

const gallerySlides = Array.from(document.querySelectorAll(".gallery-slide"));
const galleryDots = document.querySelector(".gallery-dots");
let galleryIndex = 0;
let galleryTimer;

function setGallery(index) {
  galleryIndex = index % gallerySlides.length;

  gallerySlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === galleryIndex);
  });

  galleryDots?.querySelectorAll("button").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === galleryIndex);
    dot.setAttribute("aria-current", dotIndex === galleryIndex ? "true" : "false");
  });
}

function startGalleryTimer() {
  window.clearInterval(galleryTimer);
  galleryTimer = window.setInterval(() => {
    setGallery((galleryIndex + 1) % gallerySlides.length);
  }, 4200);
}

if (gallerySlides.length && galleryDots) {
  for (let index = 0; index < gallerySlides.length; index += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver foto ${index + 1}`);
    dot.addEventListener("click", () => {
      setGallery(index);
      startGalleryTimer();
    });
    galleryDots.appendChild(dot);
  }

  setGallery(0);
  startGalleryTimer();
}

const testimonialCards = Array.from(document.querySelectorAll(".testimonial-card"));
const testimonialDots = document.querySelector(".testimonial-dots");
let testimonialIndex = 0;
let testimonialTimer;

function setTestimonial(index) {
  testimonialCards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === index);
  });

  testimonialDots?.querySelectorAll("button").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
    dot.setAttribute("aria-current", dotIndex === index ? "true" : "false");
  });

  testimonialIndex = index;
}

function startTestimonialTimer() {
  window.clearInterval(testimonialTimer);
  testimonialTimer = window.setInterval(() => {
    setTestimonial((testimonialIndex + 1) % testimonialCards.length);
  }, 5200);
}

testimonialCards.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Ver depoimento ${index + 1}`);
  dot.addEventListener("click", () => {
    setTestimonial(index);
    startTestimonialTimer();
  });
  testimonialDots?.appendChild(dot);
});

if (testimonialCards.length) {
  setTestimonial(0);
  startTestimonialTimer();
}
