const sectionFiles = ["html/hero.html", "html/gallery-date.html", "html/countdown.html", "html/cards-info.html", "html/rsvp.html"];
const sectionsRoot = document.querySelector("#invitation-sections");

if (sectionsRoot) {
  Promise.all(sectionFiles.map(async (path) => {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) throw new Error(`No se pudo cargar ${path}`);
    const template = document.createElement("template");
    template.innerHTML = await response.text();
    template.content.querySelectorAll("script").forEach((script) => script.remove());
    return template.innerHTML;
  }))
    .then((sections) => {
      sectionsRoot.innerHTML = sections.slice(0, 4).join("");
      sectionsRoot.querySelector(".rsvp-card-slot")?.insertAdjacentHTML("beforeend", sections[4]);
      document.dispatchEvent(new CustomEvent("invitation:ready"));
    })
    .catch(() => {
      sectionsRoot.innerHTML = '<p class="load-note">Abre esta invitación desde un servidor local para ver todos sus detalles.</p>';
    });
}