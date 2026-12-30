import { config } from "./config.js";
import { showInputDialog, showToast } from "./notifications.js";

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
        const song = await showInputDialog({
          title: config.messages.songDialogTitle,
          message: config.messages.songPrompt,
          placeholder: config.messages.songPlaceholder,
          submitLabel: config.messages.songSubmit,
          cancelLabel: config.messages.dialogCancel,
          validate: (value) => value ? "" : config.messages.songRequired
        });
        if (song) {
          const message = config.messages.songRecommendation
            .replace("{name}", config.celebrantName)
            .replace("{song}", song);
          openWhatsApp(message, config.whatsappNumber);
          showToast(config.messages.songShared);
        }
        break;
      }
      case "rsvp": {
        const fullName = await showInputDialog({
          title: config.messages.rsvpDialogTitle,
          message: config.messages.rsvpNamePrompt,
          placeholder: config.messages.rsvpNamePlaceholder,
          submitLabel: config.messages.rsvpSubmit,
          cancelLabel: config.messages.dialogCancel,
          autocomplete: "name",
          validate: (value) => {
            if (!value) return config.messages.rsvpNameRequired;
            if (value.split(/\s+/).length < 2) return config.messages.rsvpNameNeedsSurname;
            return "";
          }
        });
        if (!fullName) break;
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
