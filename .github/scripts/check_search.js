// Run with playwright-cli run-code --filename .github/scripts/check_search.js on a local production build.
async function checkSearch(page) {
  const root = new URL(page.url());
  if (!["localhost", "127.0.0.1", "[::1]"].includes(root.hostname)) throw Error("Open the local preview first");
  const p = await page.context().newPage();
  const grid = "/research/projects/";
  const highlight = "/news/what-happens-when-we-erase-information-faster/";
  const queries = ["projects", "research overview", "growth fronts", "chemically active materials", "thermodynamic speed limits"];
  const check = (ok, message) => {
    if (!ok) throw Error(message);
  };
  try {
    p.setDefaultTimeout(10000);
    await p.route(/googletagmanager|google-analytics/, (route) => route.abort());
    const input = p.locator("ninja-keys input");
    await p.goto(root.origin + grid);
    const projectPaths = await p.locator(".project-card").evaluateAll((links) => links.map((link) => link.pathname));
    check(projectPaths.length > 0, "Missing project cards");
    const baseline = new Map();
    for (const path of ["/", highlight, grid, "/research/", "/people/", "/publications/"]) {
      await p.goto(root.origin + path);
      await p.keyboard.press("Control+k");
      await input.waitFor();
      for (const query of queries) {
        await input.fill(query);
        const results = await p.locator("ninja-action").evaluateAll((rows) => rows.map((row) => row.action.url));
        if (path === "/") baseline.set(query, results);
        check(JSON.stringify(results) === JSON.stringify(baseline.get(query)), "Different results for " + query + " on " + path);
      }
      await p.keyboard.press("Escape");
    }
    const projects = baseline.get("projects");
    check(projects[0] === grid && projectPaths.every((url) => projects.includes(url)), "Expected the grid and all its projects");
    check(baseline.get("research overview")[0] === "/research/", "Missing Research overview");
    check(baseline.get("growth fronts")[0]?.includes("/news/can-a-material-accelerate-its-own-assembly/"), "Missing movie highlight");
    for (const theme of ["chemically active materials", "thermodynamic speed limits"]) {
      check(baseline.get(theme)[0]?.startsWith("/research/#"), "Missing overview section for " + theme);
    }

    await p.keyboard.press("Control+k");
    const search = async (query) => {
      await input.fill(query);
      return p.locator("ninja-action").evaluateAll((rows) => rows.map(({ action }) => ({ url: action.url, title: action.title })));
    };
    const prl = await search("PRL");
    check(prl.length === 1 && prl[0].url.includes("self-averaging"), "PRL should select the journal");
    check(JSON.stringify(prl) === JSON.stringify(await search("Phys. Rev. Lett.")), "Journal label");
    const accented = await search("García-Pintos");
    check(accented.length > 0 && JSON.stringify(accented) === JSON.stringify(await search("Garcia-Pintos")), "Author accents");
    for (const [name, slug] of [
      ["Zack Nicolaou", "zachary-nicolaou"],
      ["Schuyler Nicholson", "sky-nicholson"],
    ]) {
      const hits = await search(name);
      check(hits[0]?.url === "/people/#" + slug && hits.some((row) => row.url.startsWith("/publications/")), name);
    }
    const pair = await search("chloroalkanes");
    check(pair.length === 2 && pair.filter((row) => row.title.startsWith("Correction")).length === 1, "Article and correction");
    const code = await search("https://doi.org/10.5281/zenodo.6823319");
    check(code.length === 1 && code[0].url.startsWith("/publications/"), "Related resource DOI");
    const empty = p.locator("ninja-keys [role=status]");
    check((await search("zzzzzzzxyz")).length === 0 && (await empty.isVisible()), "No matches");
    await input.press("Enter");
    check(new URL(p.url()).pathname === "/publications/", "Empty results must not navigate");
    await search("");
    check(!(await empty.isVisible()), "Clear the empty state");
    await p.keyboard.press("Escape");

    await p.setViewportSize({ width: 390, height: 844 });
    await p.getByRole("button", { name: "Toggle navigation" }).click();
    await p.locator("#search-toggle").click();
    await input.fill("projects");
    await input.press("Enter");
    await p.waitForURL(root.origin + grid);
    return { passed: true, projects: projectPaths.length, queries: queries.length };
  } finally {
    await p.close();
  }
}
