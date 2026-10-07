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

function startReels() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll("[data-reel]").forEach((reel, reelIndex) => {
    const frames = [...reel.querySelectorAll("img")];
    if (frames.length < 2) return;

    let index = 0;
    let timer;

    const step = () => {
      frames[index].classList.remove("is-on");
      index = (index + 1) % frames.length;
      frames[index].classList.add("is-on");
    };

    const play = () => {
      clearInterval(timer);
      timer = setInterval(step, 3600);
    };

    reel.addEventListener("mouseenter", () => clearInterval(timer));
    reel.addEventListener("mouseleave", play);
    setTimeout(play, 800 + reelIndex * 900);
  });
}

startReels();
