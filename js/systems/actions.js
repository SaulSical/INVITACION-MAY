import { config } from "./config.js";
import { showToast } from "./notifications.js";

const openWhatsApp = (message, phoneNumber = "") => {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

async function copyAlias() {
  if (!config.bankAlias) {
    showToast(config.messages.aliasUnavailable);
    return;
  }
  try {
    await navigator.clipboard.writeText(config.bankAlias);
    showToast(config.messages.copied);
  } catch {
    showToast(config.messages.copyFailed);
  }
}

// Enlaza las acciones de ubicación, playlist, asistencia y copia de alias.
export function initActions(root = document) {
  root.addEventListener("click", async (event) => {
    const target = event.target.closest("[data-action], [data-copy-alias]");
    if (!target) return;

    if (target.hasAttribute("data-copy-alias")) {
      await copyAlias();
      return;
    }
    switch (target.dataset.action) {
      case "location":
        window.open(config.mapsUrl, "_blank", "noopener,noreferrer");
        showToast(config.messages.locationOpened);
        break;
      case "recommend-song": {
        const song = window.prompt(config.messages.songPrompt);
        if (song?.trim()) {
          openWhatsApp(
            `Hola, recomiendo esta canción para la playlist de los XV de ${config.celebrantName}: ${song.trim()}`,
            config.whatsappNumber
          );
          showToast(config.messages.songShared);
        }
        break;
      }
      case "rsvp": {
        const fullName = window.prompt(config.messages.rsvpNamePrompt)?.trim();
        if (!fullName) {
          showToast(config.messages.rsvpNameRequired);
          break;
        }
        if (fullName.split(/\s+/).length < 2) {
          showToast(config.messages.rsvpNameNeedsSurname);
          break;
        }
        const message = config.messages.rsvp
          .replace("{fullName}", fullName)
          .replace("{name}", config.celebrantName);
        openWhatsApp(message, config.whatsappNumber);
        showToast(config.messages.rsvpOpened);
        break;
      }
      default:
        break;
    }
  });
}
