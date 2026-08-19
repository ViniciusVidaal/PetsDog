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

function setupGsapAnimations() {
  if (!window.gsap) return;

  const { gsap } = window;
  const ScrollTrigger = window.ScrollTrigger;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.defaults({
    ease: "power3.out",
    duration: 0.9
  });

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);

  gsap.from(".site-header", {
    y: -24,
    opacity: 0,
    duration: 0.7,
    delay: 0.2
  });

  gsap.from(".hero .eyebrow, .hero h1, .hero p, .hero__actions", {
    y: 34,
    opacity: 0,
    stagger: 0.12,
    delay: 0.35
  });

  if (!ScrollTrigger) return;

  gsap.to(progress, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.25
    }
  });

  gsap.to(".site-header", {
    minHeight: 58,
    paddingTop: 8,
    paddingBottom: 8,
    boxShadow: "0 14px 42px rgba(21,21,18,.2)",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "120 top",
      end: "260 top",
      scrub: 0.35
    }
  });

  gsap.to(".hero__copy", {
    yPercent: -16,
    opacity: 0.45,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 0.7
    }
  });

  gsap.utils.toArray("section").forEach((section) => {
    const head = section.querySelector(".section-head");
    if (!head) return;

    gsap.from(head.children, {
      y: 54,
      opacity: 0,
      filter: "blur(8px)",
      stagger: 0.1,
      scrollTrigger: {
        trigger: section,
        start: "top 72%",
        once: true
      }
    });
  });

  [
    ".service-card",
    ".check-grid span",
    ".method-grid article"
  ].forEach((selector) => {
    gsap.utils.toArray(selector).forEach((element, index) => {
      gsap.from(element, {
        y: 70,
        opacity: 0,
        scale: 0.94,
        rotateX: 8,
        transformOrigin: "center bottom",
        duration: 0.85,
        delay: (index % 4) * 0.06,
        scrollTrigger: {
          trigger: element,
          start: "top 82%",
          once: true
        }
      });
    });
  });

  gsap.utils.toArray(".split, .contact__grid").forEach((row) => {
    gsap.from(row.children, {
      x: (index) => (index === 0 ? -70 : 70),
      opacity: 0,
      filter: "blur(7px)",
      stagger: 0.16,
      scrollTrigger: {
        trigger: row,
        start: "top 76%",
        once: true
      }
    });
  });

  gsap.utils
    .toArray(".service-card img, .split__media img")
    .forEach((image) => {
      gsap.fromTo(
        image,
        { yPercent: -7, scale: 1.12 },
        {
          yPercent: 7,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8
          }
        }
      );
    });

  gsap.utils.toArray(".btn, .header-cta, .fab").forEach((button) => {
    button.addEventListener("mouseenter", () => {
      gsap.to(button, { scale: 1.06, duration: 0.22, ease: "power2.out" });
    });

    button.addEventListener("mouseleave", () => {
      gsap.to(button, { scale: 1, duration: 0.22, ease: "power2.out" });
    });
  });

  gsap.from(".fab", {
    scale: 0.65,
    opacity: 0,
    stagger: 0.1,
    delay: 0.8
  });

  ScrollTrigger.refresh();

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });
}

setupGsapAnimations();
