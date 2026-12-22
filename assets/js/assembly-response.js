(() => {
  "use strict";
  const fig = document.getElementById("assembly-4c");
  const el = (selector) => fig.querySelector(selector);
  const interactive = el(".assembly-interactive");
  const data = JSON.parse(interactive.dataset.curves);
  const plot = el(".assembly-plot"),
    stage = el(".assembly-stage");
  const play = el(".assembly-play"),
    zoom = el(".assembly-zoom"),
    seek = el(".assembly-time");
  const status = el(".assembly-status");
  let selected = data[data.length - 1],
    limit = 800,
    playing = false;
  let t = selected.peakTime * 1000,
    atPeak = true,
    request = 0,
    lastWidth = 0,
    x,
    y,
    left,
    span;
  const clamp = (ms) => Math.min(limit, Math.max(ms, 0));
  const value = (row, ms) => Math.abs(row.rates.reduce((sum, rate, k) => sum + row.weights[k] * Math.exp((rate * ms) / 1000), 0));
  function announce() {
    status.textContent =
      "R₁ equals " +
      selected.r1 +
      " molar. Peak response " +
      selected.peak.toFixed(3) +
      " at " +
      (selected.peakTime * 1000).toFixed(1) +
      " milliseconds. Showing the first " +
      limit +
      " milliseconds.";
  }
  data.forEach((row) => {
    const label = document.createElement("label"),
      radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "assembly-r1";
    radio.value = row.r1;
    radio.checked = row === selected;
    const num = document.createElement("span");
    num.textContent = row.r1;
    radio.addEventListener("change", () => {
      selected = row;
      if (atPeak) t = row.peakTime * 1000;
      draw();
      announce();
    });
    label.append(radio, num);
    el(".assembly-values").append(label);
  });

  function draw() {
    const w = stage.getBoundingClientRect().width;
    if (!w) return;
    lastWidth = w;
    const compact = w < 490,
      h = Math.round(Math.min(336, Math.max(269, w * 0.45)));
    const right = w - (compact ? 14 : 21),
      top = 40,
      bottom = h - 49;
    left = compact ? 55 : 66;
    span = right - left;
    x = (ms) => left + (ms / limit) * span;
    y = (val) => bottom - (val / 0.22) * (bottom - top);
    const px = x(selected.peakTime * 1000),
      py = y(selected.peak);
    const labelX = Math.min(right - (compact ? 137 : 154), Math.max(px + 22, left + span * 0.16));
    const f = (n) => n.toFixed(2);
    const path = (row) => {
      // Densely sample the early response even when showing the full interval.
      let d = "";
      for (let i = 0; i <= 900; i++) {
        const ms = limit * (i / 900) ** 2;
        d += (i ? "L" : "M") + f(x(ms)) + " " + f(y(value(row, ms)));
      }
      return d;
    };
    const axis = [0, 0.05, 0.1, 0.15, 0.2]
      .map(
        (v) => `
      <path d="M${left} ${y(v)} H${right}" stroke="${v ? "var(--faint)" : "var(--axis)"}"/>
      <text text-anchor="end" x="${left - 8}" y="${y(v) + 4}">${v ? v.toFixed(2) : "0"}</text>`
      )
      .join("");
    const interval = limit === 800 ? (compact ? 200 : 100) : 20;
    let ticks = "";
    for (let i = 0; i <= limit; i += interval) {
      ticks += `<path d="M${x(i)} ${bottom}v4" stroke="var(--axis)"/>
        <text x="${x(i)}" y="${bottom + 20}" text-anchor="middle">${i}</text>`;
    }
    const main = path(selected);
    const comparisons = data
      .filter((row) => row !== selected)
      .map((row) => `<path d="${path(row)}" fill="none" stroke="var(--trace)" stroke-width="1.5"/>`)
      .join("");
    const peakTime = (selected.peakTime * 1000).toFixed(1);
    plot.setAttribute("viewBox", `0 0 ${w} ${h}`);
    plot.innerHTML = `
      <title id="plot-name">Transient growth of the assembly product</title>
      <desc id="plot-summary">
        The five responses rise to a peak and then decline.
        At R₁ = ${selected.r1} M and R₂ = 10 M, the selected curve peaks at ${selected.peak.toFixed(3)} after ${peakTime} milliseconds.
        The vertical scale is normalized to the initial perturbation norm.
      </desc>
      <defs>
        <clipPath id="elapsed-4c"><rect x="0" y="0" height="${h}" class="elapsed-mask"/></clipPath>
        <linearGradient id="fill-4c" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="var(--blue)" stop-opacity=".10"/><stop offset="1" stop-color="var(--blue)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${axis}${ticks}
      <text class="label" text-anchor="middle" x="${left + span / 2}" y="${h - 3}">Time (ms)</text>
      <text class="label" text-anchor="middle" transform="translate(${compact ? 14 : 16},${(bottom + top) / 2}) rotate(-90)">
        Assembly response |δA<tspan dy="3" font-size="10">2</tspan><tspan dx="-5.5" dy="-6" font-size="11">*</tspan><tspan dy="3">|</tspan>
      </text>
      <path d="${main}L${right} ${bottom}H${left}Z" fill="url(#fill-4c)"/>
      ${comparisons}
      <path d="${main}" fill="none" stroke="var(--blue)" opacity=".36" stroke-width="2.2"/>
      <path clip-path="url(#elapsed-4c)" d="${main}" fill="none" stroke="var(--blue)" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M${px} ${py} L${labelX - 10} 19 H${labelX - 4}" stroke="var(--blue)" opacity=".7" fill="none"/>
      <text class="peak-label" x="${labelX}" y="23">Peak ${selected.peak.toFixed(3)} at ${peakTime} ms</text>
      <line class="time-guide" y2="${bottom}" stroke="var(--blue)" opacity=".62" stroke-dasharray="3 3"/>
      <circle cx="${px}" cy="${py}" r="4" fill="var(--paper)" stroke="var(--blue)" stroke-width="2"/>
      <circle class="cursor" r="5.5" stroke="var(--paper)" stroke-width="2" fill="var(--blue)"/>`;
    paint(t);
  }

  function paint(ms) {
    const response = value(selected, ms),
      cx = x(ms),
      cy = y(response);
    el(".cursor").setAttribute("cx", cx);
    el(".cursor").setAttribute("cy", cy);
    const guide = el(".time-guide");
    guide.setAttribute("x1", cx);
    guide.setAttribute("x2", cx);
    guide.setAttribute("y1", cy);
    el(".elapsed-mask").setAttribute("width", playing ? cx : lastWidth);
    seek.value = ms;
    seek.style.setProperty("--played", (ms / limit) * 100 + "%");
    seek.setAttribute("aria-valuetext", ms.toFixed(1) + " milliseconds, response " + response.toFixed(3));
    el(".read-time").textContent = ms.toFixed(1) + " ms";
    el(".read-quantity strong").textContent = response.toFixed(3);
  }
  function setPlaying(state) {
    playing = state;
    cancelAnimationFrame(request);
    play.setAttribute("aria-label", (play.title = state ? "Pause response" : "Play response"));
    play.querySelector("path").setAttribute("d", state ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 2.5 17 10 5 17.5Z");
    paint(t);
  }
  play.onclick = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (atPeak || t >= limit) t = 0;
    atPeak = false;
    setPlaying(true);
    const start = performance.now(),
      initial = t;
    function tick(now) {
      t = clamp(initial + (Math.max(0, now - start) / 9000) * limit);
      if (t >= limit) {
        setPlaying(false);
        return;
      }
      paint(t);
      request = requestAnimationFrame(tick);
    }
    request = requestAnimationFrame(tick);
  };
  zoom.onclick = () => {
    setPlaying(false);
    limit = limit === 800 ? 100 : 800;
    seek.max = limit;
    zoom.setAttribute("aria-label", limit === 100 ? "Show full 800 ms" : "Zoom to first 100 ms");
    zoom.classList.toggle("zoomed", limit === 100);
    zoom.querySelector("span").textContent = limit === 100 ? "Full 800 ms" : "First 100 ms";
    if (t > limit) {
      atPeak = true;
      t = selected.peakTime * 1000;
    }
    draw();
    announce();
  };
  function inspect(ms) {
    atPeak = false;
    t = clamp(ms);
    setPlaying(false);
  }
  seek.addEventListener("input", () => inspect(Number(seek.value)));
  const pointerTime = (evt) => clamp(((evt.clientX - stage.getBoundingClientRect().left - left) / span) * limit);
  stage.addEventListener("pointermove", (evt) => {
    if (evt.buttons === 1 && evt.pointerType === "mouse") inspect(pointerTime(evt));
    else if (!playing && evt.pointerType === "mouse") paint(pointerTime(evt));
  });
  stage.addEventListener("pointerleave", () => {
    if (!playing) paint(t);
  });
  stage.addEventListener("click", (evt) => inspect(pointerTime(evt)));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) setPlaying(false);
  });
  interactive.hidden = false;
  draw();
  el(".assembly-peaks").hidden = true;
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      if (stage.getBoundingClientRect().width !== lastWidth) draw();
    }).observe(stage);
  } else {
    window.addEventListener("resize", draw);
  }
})();
