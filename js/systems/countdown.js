import { config } from "./config.js";

const pad = (value) => String(value).padStart(2, "0");

// Actualiza los campos de tiempo hasta el evento y los deja en cero al terminar.
export function initCountdown(root = document) {
  const clock = root.querySelector("[data-countdown]");
  const days = clock?.querySelector("[data-countdown-days]");
  const hours = clock?.querySelector("[data-countdown-hours]");
  const minutes = clock?.querySelector("[data-countdown-minutes]");
  if (!clock || !days || !hours || !minutes) return;

  const update = () => {
    const remaining = Math.max(0, config.eventDate.getTime() - Date.now());
    const totalMinutes = Math.floor(remaining / 60000);
    days.textContent = pad(Math.floor(totalMinutes / 1440));
    hours.textContent = pad(Math.floor((totalMinutes % 1440) / 60));
    minutes.textContent = pad(totalMinutes % 60);
    if (remaining === 0) clock.setAttribute("aria-label", "El evento ha comenzado");
  };

  update();
  window.setInterval(update, 1000);
}
