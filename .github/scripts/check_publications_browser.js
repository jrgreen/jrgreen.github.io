// Run with playwright-cli against a locally served production build. See ../PUBLICATIONS.md.
async function checkPublications(page) {
  const root = new URL(page.url());
  if (!["localhost", "127.0.0.1", "[::1]"].includes(root.hostname)) throw Error("Open the local preview first");
  const p = await page.context().newPage();
  const errors = [];
  const check = (ok, message) => {
    if (!ok) throw Error(message);
  };
  try {
    p.setDefaultTimeout(10000);
    await p.route(/googletagmanager|google-analytics/, (route) => route.abort());
    p.on("pageerror", (error) => errors.push(String(error)));
    p.on("response", (res) => {
      if (res.url().startsWith(root.origin + "/") && res.status() >= 400) errors.push(res.url());
    });
    const open = async (path) => {
      await p.goto(root.origin + path);
      await p.evaluate(() => document.fonts.ready);
    };
    const checkFocus = async (selector) => {
      const visible = await p.evaluate((s) => {
        const e = document.activeElement;
        const box = e.getBoundingClientRect();
        const atCenter = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        return e.matches(s) && e.matches(":focus-visible") && e.contains(atCenter);
      }, selector);
      check(visible, "Expected visible keyboard focus on " + selector);
    };
    const rows = p.locator(".publication-group article:visible");
    const search = p.locator("#publication-search");
    const pilot = "10.1073/pnas.2531136123";
    const paper = p.locator(".publication-group article:visible").filter({ has: p.locator('[data-doi="' + pilot + '"]') });
    const sizes = [320, 390, 1366];
    for (const width of sizes) {
      await p.setViewportSize({ width, height: width < 390 ? 640 : 844 });
      await open("/publications/");
      await search.waitFor();
      const total = await rows.count();
      check(total > 0, "Missing publication rows");
      check((await p.evaluate(() => document.documentElement.scrollWidth)) <= width, "Wide index at " + width);
      await search.focus();
      await p.keyboard.type(pilot);
      check((await rows.count()) === 1 && (await paper.count()) === 1, "Pilot DOI search");
      for (const control of ["#publication-subject", "#publication-year", "#publication-filters button"]) {
        await p.keyboard.press("Tab");
        await checkFocus(control);
      }
      await p.keyboard.press("Enter");
      await checkFocus("#publication-search");
      check((await rows.count()) === total, "Clear filters");
      for (const doi of ["10.5281/zenodo.6823319", "10.5281/zenodo.6823402"]) {
        await search.fill(doi);
        check((await rows.count()) === 1 && (await rows.locator('a[href="https://doi.org/' + doi + '"]').count()) === 1, doi);
      }
      await search.fill("");
      await p.selectOption("#publication-year", "2026");
      await p.selectOption("#publication-subject", "self-assembly-and-materials");
      await p.reload();
      await search.waitFor();
      check((await paper.count()) === 1 && (await rows.count()) < total, "Saved year and subject");
      await paper.locator("h3 a").focus();
      await p.keyboard.press("Enter");
      await p.locator("article#article .publication-abstract").waitFor();
      check((await p.evaluate(() => document.documentElement.scrollWidth)) <= width, "Wide article at " + width);
      const summary = p.locator("main details summary").first();
      await summary.focus();
      await p.keyboard.press("Enter");
      await p.keyboard.press("Tab");
      await checkFocus("main details[open] a");
    }
    await open("/people/");
    await p.locator('#tae-hyun-ueon a[href*="?author="]').click();
    await search.waitFor();
    const bylines = await rows.locator("header > p:first-of-type").allTextContents();
    check(bylines.length >= 3 && bylines.every((s) => s.includes("Tae Hyun Ueon")), "Team author filter");
    check(errors.length === 0, errors.join(", "));
    return { passed: true, widths: sizes, authorResults: bylines.length };
  } finally {
    await p.close();
  }
}
