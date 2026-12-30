import { initActions } from "./actions.js";
import { initAudioPlayer } from "./audio-player.js";
import { initCarousel } from "./carousel.js";
import { initCountdown } from "./countdown.js";

let initialized = false;

// Inicializa cada módulo una vez, después de que include-sections inyecte los fragmentos.
function initializeInvitation() {
  const root = document.querySelector("#invitation-sections");
  if (initialized || !root?.querySelector(".hero")) return;
  initialized = true;
  initAudioPlayer(root);
  initCarousel(root);
  initCountdown(root);
  initActions(root);
}

document.addEventListener("invitation:ready", initializeInvitation);
initializeInvitation();
