import { config } from "./config.js";

// Sincroniza las seis fotos con tres indicadores, uno por cada pareja de imágenes.
export function initCarousel(root = document) {
  const track = root.querySelector("[data-carousel-track]");
  const dots = Array.from(root.querySelectorAll("[data-carousel-dot]"));
  if (!track || !dots.length) return;

  const photos = Array.from(track.children).filter((photo) => !photo.hasAttribute("aria-hidden"));
  if (!photos.length) return;

  track.style.animation = "none";
  track.style.transition = "transform 450ms ease";
  dots.forEach((dot) => {
    dot.style.animation = "none";
    dot.addEventListener("click", () => {
      currentIndex = Math.min(Number(dot.dataset.carouselDot) * 2, photos.length - 1);
      render();
    });
    dot.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      dot.click();
    });
  });

  let currentIndex = 0;
  let timer;
  let paused = false;
  const cloneIndex = track.children.length - 1;

  const render = () => {
    track.style.transform = `translateX(-${currentIndex * (100 / track.children.length)}%)`;
    const activeDot = Math.floor(currentIndex / 2);
    dots.forEach((dot, index) => {
      dot.setAttribute("aria-pressed", String(index === activeDot));
    });
  };

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      if (paused) return;
      currentIndex += 1;
      render();
      if (currentIndex === cloneIndex) {
        track.addEventListener("transitionend", () => {
          currentIndex = 0;
          track.style.transition = "none";
          render();
          requestAnimationFrame(() => {
            track.style.transition = "transform 450ms ease";
          });
        }, { once: true });
      }
    }, config.carouselInterval);
  };

  const carousel = track.closest(".polaroid");
  carousel?.addEventListener("pointerenter", () => { paused = true; });
  carousel?.addEventListener("pointerleave", () => { paused = false; });
  carousel?.addEventListener("focusin", () => { paused = true; });
  carousel?.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) paused = false;
  });
  render();
  start();
}
