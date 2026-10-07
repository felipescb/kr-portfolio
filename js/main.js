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
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = document.documentElement.lang.toLowerCase().startsWith("pt") ? "pt" : "en";

  document.querySelectorAll("[data-reel]").forEach((reel, reelIndex) => {
    const frames = [...reel.querySelectorAll("img")];
    if (frames.length < 2) return;

    const nav = document.createElement("div");
    nav.className = "reel-nav";
    nav.setAttribute("role", "group");
    nav.dataset.i18nAria = "reel.nav";
    nav.setAttribute("aria-label", copy[lang]["reel.nav"]);

    const dots = frames.map((_, frameIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "reel-dot";
      dot.textContent = String(frameIndex + 1);
      dot.dataset.i18nAria = "reel." + (frameIndex + 1);
      dot.setAttribute("aria-label", copy[lang]["reel." + (frameIndex + 1)]);
      nav.append(dot);
      return dot;
    });

    reel.append(nav);

    let index = 0;
    let timer;

    const show = (next) => {
      if (next === index) return;
      frames[index].classList.remove("is-on");
      dots[index].classList.remove("is-on");
      dots[index].removeAttribute("aria-current");
      index = next;
      frames[index].classList.add("is-on");
      dots[index].classList.add("is-on");
      dots[index].setAttribute("aria-current", "true");
    };

    dots[0].classList.add("is-on");
    dots[0].setAttribute("aria-current", "true");

    dots.forEach((dot, frameIndex) => {
      dot.addEventListener("click", () => {
        show(frameIndex);
        if (!reduce) play();
      });
    });

    const step = () => show((index + 1) % frames.length);

    function play() {
      clearInterval(timer);
      timer = setInterval(step, 6200);
    }

    if (reduce) return;

    reel.addEventListener("mouseenter", () => clearInterval(timer));
    reel.addEventListener("mouseleave", play);
    setTimeout(play, 1200 + reelIndex * 900);
  });
}

startReels();
