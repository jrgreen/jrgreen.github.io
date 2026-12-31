// Run with playwright-cli run-code --filename .github/scripts/check_home_cover.js from a local WebKit preview.
async function checkHomeCover(page) {
  const root = new URL(page.url());
  if (!["localhost", "127.0.0.1", "[::1]"].includes(root.hostname)) throw Error("Open the local preview first");
  const sizes = [
    [390, 844],
    [375, 667],
    [430, 932],
  ];
  const results = [];

  async function visit(index, reducedMotion) {
    const [width, height] = sizes[index];
    const p = await page
      .context()
      .browser()
      .newPage({
        viewport: { width, height },
        isMobile: true,
        hasTouch: true,
        reducedMotion,
        colorScheme: index === 1 ? "light" : "dark",
      });
    try {
      p.setDefaultTimeout(10000);
      await p.route(/googletagmanager|google-analytics/, (r) => r.abort());
      await p.addInitScript((i) => sessionStorage.setItem("group-next-drawing", String(i)), index);
      await p.goto(root.origin + "/", { waitUntil: "domcontentloaded" });
      const replay = p.getByRole("button", { name: "Replay" });
      const playing = async () =>
        p.waitForFunction(() => {
          const figure = document.querySelector(".cover-opening > svg");
          return (
            figure &&
            figure.getAnimations({ subtree: true }).length &&
            document.querySelector(".cover-writing").getAnimations({ subtree: true }).length
          );
        });
      const still = () => p.locator(".cover-replay:not([aria-disabled])").waitFor();
      await playing();
      await still();
      await p.evaluate(() => document.fonts.ready);
      const figure = p.locator(".cover-opening > svg");
      const name = await figure.locator("title").textContent();
      if (await p.evaluate(() => window.scrollY !== 0)) throw Error("Autoplay scrolled the page");
      const before = await figure.boundingBox();
      if (before.y < 0 || before.y + before.height > height) throw Error("Artwork clipped");
      await p.evaluate(() => {
        window.coverMoved = false;
        const moved = () => {
          window.coverMoved = true;
        };
        window.addEventListener("scroll", moved);
        visualViewport.addEventListener("scroll", moved);
        window.addEventListener("hashchange", moved);
      });
      await replay.tap();
      await playing();
      const during = await figure.boundingBox();
      await still();
      const after = await figure.boundingBox();
      if ((await p.evaluate(() => window.coverMoved)) || [during, after].some((box) => box.y !== before.y || box.height !== before.height))
        throw Error("Replay shifted " + name);
      if (await figure.evaluate((svg) => svg.getAnimations({ subtree: true }).length)) throw Error("Animation did not stop");
      await p.getByRole("button", { name: "Next highlight" }).tap();
      await p.getByRole("button", { name: "Previous highlight" }).tap();
      if (!(await replay.isVisible()) || !(await replay.isEnabled())) throw Error("Replay unavailable on return");

      await p.getByRole("link", { name: "About the group" }).tap();
      const main = p.locator("#main-content:target:focus");
      await main.waitFor();
      if (await main.evaluate((element) => getComputedStyle(element).outlineStyle !== "none")) throw Error("Down arrow outlined the whole page");
      results.push({ name, width, reducedMotion });
    } finally {
      await p.close();
    }
  }

  for (const preference of ["reduce", "no-preference"]) await Promise.all(sizes.map((_, i) => visit(i, preference)));
  return results;
}
