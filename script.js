// Pequeno reforco de usabilidade: avisa quando o link do formulario ainda esta como placeholder.
document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("[data-confirm-button]");
  const musicButton = document.querySelector("[data-music-button]");
  const musicPlayer = document.querySelector("[data-music-player]");

  if (!button) {
    return;
  }

  button.addEventListener("click", (event) => {
    const href = button.getAttribute("href") || "";

    if (href.includes("LINK_DO_GOOGLE_FORMS")) {
      event.preventDefault();
      window.alert("Troque LINK_DO_GOOGLE_FORMS pelo link real do Google Forms antes de publicar.");
    }
  });

  if (!musicButton || !musicPlayer) {
    return;
  }

  musicButton.addEventListener("click", () => {
    const iframe = musicPlayer.querySelector("iframe");

    if (!iframe) {
      return;
    }

    if (!iframe.getAttribute("src")) {
      iframe.setAttribute("src", iframe.dataset.youtubeSrc || "");
    }

    musicPlayer.hidden = false;
    musicButton.textContent = "Música tocando";
    musicButton.setAttribute("aria-expanded", "true");
  });
});
