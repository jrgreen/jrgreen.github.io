// Each movie starts with its own poster and native controls if scripting is unavailable.
const figure = document.querySelector("#watch-the-experiments");
const clock = (seconds) => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");

function setupPlayer(item) {
  const video = item.querySelector("video");
  const controls = item.querySelector(".film-controls");
  const play = controls.querySelector(".play-film");
  const seek = controls.querySelector("input");
  const expand = controls.querySelector(".expand-film");
  const timer = controls.querySelector(".timer");
  const title = item.dataset.name;
  const dataStart = Number(item.dataset.start);
  let poster = true;

  function update() {
    const time = video.currentTime || 0;
    const duration = video.duration || Number(seek.max);
    seek.max = duration;
    seek.value = time;
    seek.style.setProperty("--played", (100 * time) / duration + "%");
    seek.setAttribute("aria-valuetext", clock(time) + " of " + clock(duration));
    timer.textContent = clock(time) + " / " + clock(duration);
    play.classList.toggle("on", !video.paused);
    play.title = (video.paused ? "Play " : "Pause ") + title;
    play.setAttribute("aria-label", play.title);
    // Keep the original title cards intact. Only the microscopy panels have blank outer margins.
    video.classList.toggle("data-frame", dataStart > 0 && (poster || time >= dataStart));
  }

  function nativeControls() {
    video.controls = true;
    video.classList.remove("data-frame");
    controls.hidden = true;
  }

  function togglePlay() {
    if (!video.paused) {
      video.pause();
      return;
    }
    video.play().catch((error) => {
      if (error.name !== "AbortError") nativeControls();
    });
  }

  video.addEventListener("click", () => {
    if (!video.controls) togglePlay();
  });
  play.addEventListener("click", togglePlay);
  seek.addEventListener("input", () => {
    poster = false;
    // A reader can scrub before pressing Play, even with preload="none".
    const position = Number(seek.value);
    if (video.readyState === 0 && video.preload === "none") {
      video.preload = "auto";
      video.load();
    }
    video.currentTime = position;
  });
  seek.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    seek.value = Number(seek.value) + (event.key === "ArrowRight" ? 1 : -1);
    seek.dispatchEvent(new Event("input"));
  });

  video.addEventListener("play", () => {
    poster = false;
    update();
  });
  for (const event of ["timeupdate", "loadedmetadata", "seeked", "pause"]) video.addEventListener(event, update);
  video.addEventListener("ended", () => {
    poster = true;
    video.preload = "none";
    video.load();
    update();
  });
  video.addEventListener("error", nativeControls);

  const restore = () => {
    if (!document.fullscreenElement && !video.webkitDisplayingFullscreen && !controls.hidden) {
      video.controls = false;
      update();
    }
  };
  document.addEventListener("fullscreenchange", restore);
  video.addEventListener("webkitendfullscreen", restore);
  expand.addEventListener("click", async () => {
    video.controls = true;
    if (!video.readyState) video.preload = "metadata";
    try {
      if (video.requestFullscreen) await video.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      else throw new Error("No fullscreen API");
    } catch (error) {
      restore();
      window.open(video.src, "_blank", "noopener");
    }
  });
  video.controls = false;
  controls.hidden = false;
  update();
}

for (const video of figure.querySelectorAll(".cinema video")) setupPlayer(video.closest(".cinema"));

const choices = figure.querySelector(".film-choices");
if (choices) {
  const buttons = Array.from(choices.querySelectorAll("button"));
  function selectView(selected) {
    for (const button of buttons) {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (button === selected) {
        const template = panel.querySelector("template");
        if (template) {
          // Create the player in the page document so its media URLs resolve here.
          template.replaceWith(document.importNode(template.content, true));
          setupPlayer(panel);
        }
      } else {
        const video = panel.querySelector("video");
        if (video) video.pause();
      }
      button.setAttribute("aria-pressed", String(button === selected));
      panel.hidden = button !== selected;
    }
    for (const detail of figure.querySelectorAll("[data-for]")) detail.hidden = detail.dataset.for !== selected.dataset.view;
  }
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => selectView(button));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = buttons[(index + step + buttons.length) % buttons.length];
      next.focus();
      selectView(next);
    });
  });
  selectView(buttons[0]);
  choices.hidden = false;
}
