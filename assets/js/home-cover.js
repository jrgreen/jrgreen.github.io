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
  let drawing;
  let loading;
  let replayTimer;

  function showStill() {
    clearTimeout(replayTimer);
    if (loading) {
      loading.abort();
      loading = null;
    }
    document.removeEventListener("visibilitychange", startWhenVisible);
    if (drawing) drawing.classList.remove("is-playing");
    else if (!source.isConnected) opening.prepend(source);
    title.classList.remove("is-writing");
    replay.removeAttribute("aria-disabled");
  }

  // Keep one inline drawing in place. Navigating an embedded document to a
  // fragment can scroll the surrounding page in mobile Safari.
  async function prepareDrawing() {
    const request = new AbortController();
    loading = request;
    replayTimer = setTimeout(showStill, 6000);
    try {
      const response = await fetch(source.getAttribute("src"), { mode: "same-origin", signal: request.signal });
      if (!response.ok) throw Error("Drawing unavailable");
      const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml").documentElement;
      if (request.signal.aborted) return;
      if (svg.localName !== "svg") throw Error("Invalid drawing");
      drawing = document.importNode(svg, true);
      drawing.classList.add("cover-art");
      drawing.setAttribute("aria-label", source.alt);
      if (source.isConnected) source.replaceWith(drawing);
      else opening.prepend(drawing);
    } catch (error) {
      // The ordinary image remains available if fetching or parsing fails.
      if (!request.signal.aborted) showStill();
      return;
    }
    loading = null;
    clearTimeout(replayTimer);
    startWhenVisible();
  }

  function playDrawing() {
    if (replay.hasAttribute("aria-disabled")) return;
    replay.setAttribute("aria-disabled", "true");
    if (drawing) startWhenVisible();
    else prepareDrawing();
  }

  function startWhenVisible() {
    if (document.hidden) {
      document.addEventListener("visibilitychange", startWhenVisible, { once: true });
      return;
    }
    title.classList.add("is-writing");
    drawing.classList.add("is-playing");
    // The last contour finishes at 3.57 s.
    replayTimer = setTimeout(showStill, 3600);
  }

  replay.addEventListener("click", playDrawing);
  replay.hidden = false;
  // Play the short introduction once on arrival, then only on request.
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
