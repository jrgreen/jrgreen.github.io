// Run with playwright-cli run-code --filename .github/scripts/check_responsive_images.js on a local production build.
async function checkResponsiveImages(page) {
  const root = new URL(page.url());
  if (!["localhost", "127.0.0.1", "[::1]"].includes(root.hostname)) throw Error("Open the local preview first");
  const p = await page.context().newPage();
  try {
    await p.route(/googletagmanager|google-analytics/, (route) => route.abort());
    const results = {};
    for (const path of ["/", "/people/", "/research/", "/contact/", "/funding/"]) {
      await p.setViewportSize({ width: 390, height: 844 });
      await p.goto(root.origin + path);
      const pictures = p.locator('picture:has(source[type="image/webp"])');
      if (!(await pictures.count())) throw Error("No WebP sources on " + path);
      results[path] = await pictures.evaluateAll(async (items) => {
        const verify = async (picture) => {
          const source = picture.querySelector('source[type="image/webp"]');
          const img = picture.querySelector("img");
          img.loading = "eager";
          await img.decode();
          if (!img.currentSrc.endsWith(".webp") || !source.sizes) throw Error("No responsive image for " + img.src);
          const widths = new Set();
          for (const entry of source.srcset.split(",")) {
            const [src, descriptor] = entry.trim().split(/\s+/);
            const probe = new Image();
            probe.src = src;
            await probe.decode();
            if (descriptor !== probe.naturalWidth + "w" || widths.has(descriptor)) throw Error("Incorrect or repeated width for " + src);
            widths.add(descriptor);
          }
          if (widths.size < 2) throw Error("Expected multiple widths for " + img.src);
          if (img.closest(".funding") && img.offsetWidth > 60) throw Error("Logo exceeds its mobile column");
        };
        await Promise.all(items.map(verify));
        return items.length;
      });
    }

    // A missing variant should affect just its own picture.
    await p.route("**/jrg-circle-*.webp", (route) => route.abort());
    await p.goto(root.origin + "/people/");
    await p.waitForFunction(
      () => {
        const img = document.querySelector(".team-portrait img");
        return img.complete && img.naturalWidth > 0 && img.currentSrc === img.src;
      },
      null,
      { timeout: 5000 }
    );
    const remaining = await p.locator('.team-portrait source[type="image/webp"]').count();
    if (remaining !== results["/people/"] - 1) throw Error("Unexpected fallback on other portraits");
    return { pictures: results, fallback: "passed" };
  } finally {
    await p.close();
  }
}
