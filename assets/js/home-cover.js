(() => {
  const cover = document.querySelector(".home-cover");
  const navigation = document.querySelector(".cover-navigation");
  const title = cover.querySelector(".cover-title");
  const opening = cover.querySelector(".cover-opening");
  const drawings = opening.querySelectorAll("template");

  // Choose a starting point once per tab, then show all three in turn.
  // Only the selected SVG is requested. Its own animation runs once.
  let index = Math.floor(Math.random() * drawings.length);
  try {
    const saved = sessionStorage.getItem("group-next-drawing");
    if (saved !== null && drawings[saved]) index = Number(saved);
    sessionStorage.setItem("group-next-drawing", (index + 1) % drawings.length);
  } catch (error) {
    // Storage may be unavailable in private browsing.
  }
  const source = drawings[index].content.querySelector("img");
  const replay = opening.querySelector(".cover-replay");
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  let drawing = source;
  let replayTimer;

  function showReplay() {
    title.classList.remove("is-writing");
    replay.hidden = !motion.matches;
    replay.removeAttribute("aria-disabled");
  }

  function showStill() {
    clearTimeout(replayTimer);
    if (drawing !== source) drawing.replaceWith(source);
    drawing = source;
    showReplay();
  }

  function playDrawing() {
    if (!motion.matches || replay.hasAttribute("aria-disabled")) return;
    title.classList.add("is-writing");
    // A fresh document restarts the same SVG, even when it is cached.
    const player = document.createElement("object");
    player.className = "cover-art";
    player.type = "image/svg+xml";
    player.tabIndex = -1;
    player.setAttribute("role", "img");
    player.setAttribute("aria-label", source.alt);
    player.data = source.getAttribute("src") + "#play";
    player.append(source.cloneNode());
    replay.setAttribute("aria-disabled", "true");
    player.addEventListener("load", () => {
      // The last contour finishes at 3.57 s. This also works in a local file preview.
      if (player.isConnected) replayTimer = setTimeout(showReplay, 3600);
    });
    drawing.replaceWith(player);
    drawing = player;
  }

  opening.prepend(source);
  replay.addEventListener("click", playDrawing);
  motion.addEventListener("change", showStill);
  playDrawing();

  const slides = cover.querySelectorAll(".cover-slide");
  const controls = cover.querySelector(".cover-controls");
  const [previous, next] = controls.querySelectorAll("button");
  let current = 0;

  function showSlide(step) {
    // Returning from a highlight should show the finished figure.
    if (current === 0) showStill();
    slides[current].setAttribute("inert", "");
    current = (current + step + slides.length) % slides.length;
    slides[current].removeAttribute("inert");
  }

  if (slides.length > 1) {
    previous.hidden = next.hidden = false;
    previous.addEventListener("click", () => showSlide(-1));
    next.addEventListener("click", () => showSlide(1));
    controls.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showSlide(-1);
      if (event.key === "ArrowRight") showSlide(1);
    });
  }

  navigation.querySelector('a[href="#main-content"]').addEventListener("click", () => {
    const toggle = navigation.querySelector(".navbar-toggler");
    if (toggle.getAttribute("aria-expanded") === "true") toggle.click();
  });

  // Native scrolling and the About link both reveal the ordinary homepage.
  function updateCover() {
    const progress = Math.min(1, Math.max(0, window.scrollY / cover.offsetHeight));
    navigation.classList.toggle("past-cover", progress >= 1);
    cover.style.setProperty("--figure-opacity", Math.max(0, 1 - progress * 1.5));
  }
  window.addEventListener("scroll", updateCover, { passive: true });
  window.addEventListener("resize", updateCover);
  window.addEventListener("pageshow", updateCover);
  updateCover();
})();
