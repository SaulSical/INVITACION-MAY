let toastContainer;
let hideTimer;

function getOverlay() {
  const overlay = document.createElement("div");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "1100",
    display: "grid",
    placeItems: "center",
    padding: "20px",
    background: "rgba(25, 7, 13, .72)",
    backdropFilter: "blur(4px)",
    opacity: "0",
    transition: "opacity 180ms ease"
  });
  return overlay;
}

function getDialog(title, message) {
  const dialog = document.createElement("section");
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "invitation-dialog-title");
  Object.assign(dialog.style, {
    boxSizing: "border-box",
    width: "min(100%, 410px)",
    padding: "30px 26px 24px",
    border: "1px solid rgba(222, 194, 139, .62)",
    borderRadius: "16px",
    background: "linear-gradient(145deg, #741b32, #3c101e)",
    boxShadow: "0 22px 65px rgba(0, 0, 0, .4)",
    color: "#f8efe1",
    font: "500 15px/1.5 'DM Sans', sans-serif",
    textAlign: "center",
    transform: "translateY(12px)",
    transition: "transform 180ms ease"
  });

  const ornament = document.createElement("div");
  ornament.textContent = "✦";
  Object.assign(ornament.style, { color: "#e5cb91", fontSize: "18px", marginBottom: "7px" });

  const heading = document.createElement("h2");
  heading.id = "invitation-dialog-title";
  heading.textContent = title;
  Object.assign(heading.style, {
    margin: "0 0 9px",
    color: "#fff7e9",
    font: "400 32px/1.2 'Great Vibes', cursive"
  });

  const description = document.createElement("p");
  description.textContent = message;
  Object.assign(description.style, { margin: "0 0 19px", color: "#f0e4d4" });
  dialog.append(ornament, heading, description);
  return dialog;
}

// Muestra avisos breves con colores y tipografía acordes a la invitación.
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
      maxWidth: "calc(100vw - 32px)",
      padding: "12px 20px",
      border: "1px solid rgba(222, 194, 139, .62)",
      borderRadius: "999px",
      background: "linear-gradient(135deg, #741b32, #3c101e)",
      boxShadow: "0 10px 30px rgba(23, 5, 11, .35)",
      color: "#fff7e9",
      font: "500 14px/1.4 'DM Sans', sans-serif",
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

// Presenta un formulario accesible y devuelve su contenido o null al cancelar.
export function showInputDialog({ title, message, placeholder, submitLabel, cancelLabel, autocomplete = "off", validate }) {
  return new Promise((resolve) => {
    const overlay = getOverlay();
    const dialog = getDialog(title, message);
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = placeholder;
    input.autocomplete = autocomplete;
    input.setAttribute("aria-label", placeholder);
    Object.assign(input.style, {
      boxSizing: "border-box",
      width: "100%",
      minHeight: "46px",
      padding: "10px 13px",
      border: "1px solid rgba(222, 194, 139, .72)",
      borderRadius: "8px",
      outline: "none",
      background: "rgba(255, 250, 240, .1)",
      color: "#fff7e9",
      font: "500 15px/1.4 'DM Sans', sans-serif"
    });

    const error = document.createElement("p");
    error.setAttribute("aria-live", "polite");
    Object.assign(error.style, { minHeight: "20px", margin: "6px 0 0", color: "#f2c7b9", fontSize: "13px" });
    input.addEventListener("input", () => {
      error.textContent = "";
      input.removeAttribute("aria-invalid");
    });

    const actions = document.createElement("div");
    Object.assign(actions.style, { display: "flex", justifyContent: "center", gap: "10px", marginTop: "16px" });
    const makeButton = (label, primary) => {
      const button = document.createElement("button");
      button.type = primary ? "submit" : "button";
      button.textContent = label;
      Object.assign(button.style, {
        minHeight: "42px",
        padding: "0 20px",
        border: primary ? "1px solid #e8d29b" : "1px solid rgba(244, 224, 192, .46)",
        borderRadius: "999px",
        background: primary ? "linear-gradient(135deg, #e6d09b, #b89250)" : "rgba(255, 250, 240, .08)",
        color: primary ? "#3d1b20" : "#f8efe1",
        font: "600 12px/1 'DM Sans', sans-serif",
        letterSpacing: ".08em",
        cursor: "pointer"
      });
      return button;
    };

    const submit = makeButton(submitLabel, true);
    const cancel = makeButton(cancelLabel, false);
    const cleanup = (value) => {
      document.removeEventListener("keydown", onKeyDown);
      overlay.remove();
      resolve(value);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") cleanup(null);
    };

    cancel.addEventListener("click", () => cleanup(null));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim().replace(/\s+/g, " ");
      const validationMessage = validate ? validate(value) : "";
      if (validationMessage) {
        error.textContent = validationMessage;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      cleanup(value);
    });
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) cleanup(null);
    });

    form.append(input, error);
    actions.append(cancel, submit);
    dialog.append(form, actions);
    overlay.append(dialog);
    document.body.append(overlay);
    document.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => {
      overlay.style.opacity = "1";
      dialog.style.transform = "translateY(0)";
      input.focus();
    });
  });
}
