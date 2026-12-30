document.addEventListener("invitation:ready", () => {
  document.querySelectorAll(".visual-button").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.add("is-pressed");
      window.setTimeout(() => button.classList.remove("is-pressed"), 220);
    });
  });

});