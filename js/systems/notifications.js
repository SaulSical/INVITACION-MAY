let toastContainer;
let hideTimer;

// Muestra un aviso temporal accesible sin depender de estilos adicionales.
export function showToast(message) {
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.setAttribute("role", "status");
    toastContainer.setAttribute("aria-live", "polite");
    Object.assign(toastContainer.style, {
      position: "fixed",
      bottom: "20px",
      left: "50%",
      zIndex: "1000",
      padding: "10px 16px",
      borderRadius: "4px",
      background: "#2c0c16",
      color: "#fff7e9",
      font: "500 14px/1.4 sans-serif",
      textAlign: "center",
      transform: "translate(-50%, 12px)",
      opacity: "0",
      transition: "opacity 180ms ease, transform 180ms ease",
      pointerEvents: "none"
    });
    document.body.append(toastContainer);
  }

  toastContainer.textContent = message;
  toastContainer.style.opacity = "1";
  toastContainer.style.transform = "translate(-50%, 0)";
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    toastContainer.style.opacity = "0";
    toastContainer.style.transform = "translate(-50%, 12px)";
  }, 2400);
}
