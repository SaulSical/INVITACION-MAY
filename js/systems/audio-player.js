import { config } from "./config.js";
import { showToast } from "./notifications.js";

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};

// Conecta el reproductor nativo con el control de reproducción y la barra de progreso.
export function initAudioPlayer(root = document) {
  const player = root.querySelector("[data-audio-player]");
  const playButton = player?.querySelector(".music-card__play");
  const progress = player?.querySelector("[data-audio-progress]");
  const progressFill = progress?.querySelector("i");
  const currentTime = player?.querySelector("[data-audio-current]");
  const durationTime = player?.querySelector("[data-audio-duration]");
  if (!player || !playButton || !progress || !progressFill) return;

  const audio = new Audio(config.audioPath);
  audio.preload = "none";
  const playIcon = playButton.querySelector(".music-card__play-icon");
  progressFill.style.animation = "none";
  progressFill.style.transform = "none";
  let errorNotified = false;
  let firstPlay = true;

  const notifyUnavailable = () => {
    if (errorNotified) return;
    errorNotified = true;
    showToast(config.messages.songUnavailable);
  };

  const updateProgress = () => {
    const percentage = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progressFill.style.width = `${percentage}%`;
    progress.setAttribute("aria-valuenow", String(Math.round(percentage)));
    if (currentTime) currentTime.textContent = formatTime(audio.currentTime);
    if (durationTime) durationTime.textContent = formatTime(audio.duration);
  };

  const seek = (clientX) => {
    if (!Number.isFinite(audio.duration) || !audio.duration) return;
    const bounds = progress.getBoundingClientRect();
    const position = Math.min(1, Math.max(0, (clientX - bounds.left) / bounds.width));
    audio.currentTime = position * audio.duration;
    updateProgress();
  };

  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      errorNotified = false;
      if (firstPlay) audio.currentTime = config.audioStartSecond;
      try {
        await audio.play();
        firstPlay = false;
      } catch {
        notifyUnavailable();
      }
      return;
    }
    audio.pause();
  });
  audio.addEventListener("play", () => {
    playButton.setAttribute("aria-label", "Pausar");
    if (playIcon) playIcon.textContent = "Ⅱ";
  });
  audio.addEventListener("pause", () => {
    playButton.setAttribute("aria-label", "Reproducir");
    if (playIcon) playIcon.textContent = "▶";
  });
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("loadedmetadata", updateProgress);
  audio.addEventListener("error", notifyUnavailable);
  progress.addEventListener("click", (event) => seek(event.clientX));
  progress.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    if (!Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + (event.key === "ArrowRight" ? 5 : -5)));
    updateProgress();
  });

  player.addEventListener("keydown", (event) => {
    if (event.target !== player && event.target !== playButton) return;
    const key = event.key.toLowerCase();
    if (key === "m") {
      audio.muted = !audio.muted;
      showToast(audio.muted ? config.messages.audioMuted : config.messages.audioEnabled);
    } else if (key === "l") {
      audio.loop = !audio.loop;
      showToast(audio.loop ? config.messages.audioRepeatOn : config.messages.audioRepeatOff);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      audio.volume = Math.min(1, Math.max(0, audio.volume + (event.key === "ArrowUp" ? 0.1 : -0.1)));
      audio.muted = audio.volume === 0;
      showToast(config.messages.audioVolume.replace("{volume}", String(Math.round(audio.volume * 100))));
    } else if (key === "s") {
      showToast(config.messages.audioShuffleUnavailable);
    } else {
      return;
    }
    event.preventDefault();
  });

  player.addEventListener("click", (event) => {
    const control = event.target.closest("[data-audio-mute], [data-audio-loop], [data-audio-shuffle]");
    if (!control) return;
    if (control.matches("[data-audio-mute]")) {
      audio.muted = !audio.muted;
      control.setAttribute("aria-pressed", String(audio.muted));
    } else if (control.matches("[data-audio-loop]")) {
      audio.loop = !audio.loop;
      control.setAttribute("aria-pressed", String(audio.loop));
      showToast(audio.loop ? config.messages.audioRepeatOn : config.messages.audioRepeatOff);
    } else {
      showToast(config.messages.audioShuffleUnavailable);
    }
  });

  player.addEventListener("input", (event) => {
    if (!event.target.matches("[data-audio-volume]")) return;
    audio.volume = Math.min(1, Math.max(0, Number(event.target.value)));
    audio.muted = audio.volume === 0;
  });

  updateProgress();
}
