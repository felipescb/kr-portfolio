const button = document.querySelector(".menu-button");
const panel = document.querySelector("#site-menu");
const topbar = document.querySelector(".topbar");

function setMenu(open, { restoreFocus = true } = {}) {
  document.body.classList.toggle("is-menu-open", open);
  document.body.classList.toggle("is-locked", open);
  button.setAttribute("aria-expanded", String(open));
  panel.inert = !open;

  if (open) {
    panel.querySelector("a")?.focus();
    return;
  }

  if (restoreFocus) button.focus();
}

button.addEventListener("click", () => {
  setMenu(!document.body.classList.contains("is-menu-open"));
});

panel.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false, { restoreFocus: false });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("is-menu-open")) {
    setMenu(false);
  }
});

function onScroll() {
  topbar.classList.toggle("is-scrolled", window.scrollY > 12);
}

onScroll();
document.addEventListener("scroll", onScroll, { passive: true });
