# Green Research Group website handoff

The cleanup stopped after **09c, Streamline search**. The remaining work is numbered **1–11** below. All eleven tasks are open. Start with a read-only styling audit when the owner is ready to resume.

## Start here

1. Run `git status --short --branch`, `git log -5 --oneline` and `git remote -v`. Check whether this checkpoint has reached `main`. A branch push alone does not publish the site. If the handoff is missing from `main`, locate its branch before starting work.
2. Check for other agents working in this checkout and agree on file ownership. Preserve existing changes and staging. Use an isolated copy for builds and comparisons.
3. Work on one numbered task at a time. Show the findings, proposed scope and risks before editing. Get approval for wording, design changes and the next task. Keep a full numbered checklist in each progress report. Use no emojis.
4. Show review files in Finder with `open -R`. Report what changed, what passed and what remains uncertain. Confirm the intended Git and deployment actions separately. A push to `main` triggers publication.

## What to preserve

- The first phase archived obsolete content, organized design sources and previews, standardized Team entries, removed template pages, audited and reorganized images, added responsive images, optimized media and streamlined search.
- PR #91 includes the work through 09b and the illustrated Research entry. PRs #92 and #93 cover iPhone Replay and the one-time homepage introduction. Preserve the transparent handwritten G, arrow, selected figure, reduced-motion behavior and stationary Replay. The down arrow must move focus to the main content without outlining the whole page. Keep visible keyboard focus on interactive controls.
- Search opens with seven navigation links and six projects in Research card order. The full index had 124 entries at handoff. Typing finds papers, people, news, highlights, archives, research topics and commands. Clearing or reopening restores the shortcuts. The Publications filters are separate. Do not restore the retired bibliography filter.
- Keep local originals, archives, design sources, private notes and review material out of commits and generated pages. Check `_originals/`, `_archive/`, `_branding/`, `_docs/` and `readme_preview/` before staging. Some theme screenshots are tracked. The local checkout had two pre-existing missing screenshots, `al-folio-preview.png` and `blog.png`. The README still uses the first. Resolve their disposition during task 4.

## Remaining checklist

- [ ] **1. Consolidate styling** (formerly 10). Trace the imports from `assets/css/main.scss` through `_sass/`, including the home cover imported by `_base.scss`. Inventory repeated selectors, inline styles, overrides and responsive rules. Identify the pages and states each affects. Present a small first group with before-and-after checks. Preserve cascade order and both color themes.
- [ ] **2. Simplify the theme** (formerly 11). Map enabled features in `_config.yml` to layouts, includes, scripts, plugins and assets. Separate active dependencies from unused template features. Check dynamically inserted content and conditional loads before proposing removal.
- [ ] **3. Review deployment workflows** (formerly 12). Map triggers, permissions and outputs under `.github/workflows/`. Identify which checks run on pull requests and which steps publish. Review duplicate jobs and version drift. Retain publication validation, the custom domain and a recovery path.
- [ ] **4. Update documentation** (formerly 13). Replace outdated template instructions with site-specific setup, preview, editing, testing and release instructions. Reconcile README screenshots and links. Retain license and attribution. Link to `.github/PUBLICATIONS.md` for publication maintenance.
- [ ] **5. Review About and Research** (formerly 14). Check the homepage and `/research/projects/`, all six project pages and their links to highlights, papers and reading lists. Retain the essay and anchors at `/research/`. Keep the illustrated cards distinct from the microscopy on project pages.
- [ ] **6. Review News and Highlights** (formerly 15). Compare `_news/`, the About excerpts, `/news/` and `/research-highlights/`. Check dates, ordering, duplicate items, related papers, media and archive links. Preserve published URLs.
- [ ] **7. Review Team** (formerly 16). Check `_pages/profiles.md`, `_layouts/profiles.liquid` and `/people/`. Verify portraits, anchors, publication links and search aliases. Keep Zack, Shrabani, Sky and Rebecca under Alumni and start their bios with first names. Walter Lai is archived. Keep Jadavpur University as plain text pending approval. Show exact proposed bio edits for approval.
- [ ] **8. Review Join, Funding and Contact** (formerly 17). Check the three pages for consistent navigation, accurate affiliations, funding acknowledgments, accessible logos, contact details and working links. Verify factual updates with the owner.
- [ ] **9. Check accessibility and mobile behavior** (formerly 18). Test keyboard, focus, contrast, zoom, touch, reduced motion, light and dark themes and small screens. Include the homepage introduction, Replay, down arrow, search, filters, navigation, figures and videos. Distinguish browser emulation from real-device testing.
- [ ] **10. Verify site integrity** (formerly 19). Run the production build and checks below. Verify internal and external links, fragments, redirects, canonical URLs, sitemap, downloads and missing assets. Distinguish broken destinations from remote certificate or rate-limit failures.
- [ ] **11. Complete the repository audit** (formerly 20). Review tracked files, large assets, generated output, stale dependencies, unresolved local changes and the final diff. Record remaining issues, verification results and the last published revision. Confirm release scope before publishing and verify the public site after any approved deployment.

## Verification

Use the repository's current build workflow and `.github/PUBLICATIONS.md` as the reference. In a clean test copy with Ruby 3.2, Bundler, ImageMagick, PurgeCSS and the project dependencies available, save the last released publication catalog before making changes. Use the actual released revision in place of `origin/main` if they differ.

```sh
previous=$(mktemp)
git show origin/main:_data/publication_citations.yml > "$previous"
JEKYLL_ENV=production bundle exec jekyll build
purgecss -c purgecss.config.js
bundle exec ruby .github/scripts/check_publications.rb _site "$previous"
npx prettier . --check
git diff --check
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

In a second terminal, open the local preview with Playwright CLI. Run the scripts in `.github/scripts/` with `playwright-cli run-code --filename`. Use Chrome for `check_search.js`, `check_publications_browser.js` and `check_responsive_images.js`. Use WebKit for `check_home_cover.js`. Read each result and close the session and server afterward.

At handoff the build contained 100 HTML pages, 53 publication records, 106 downloads and 99 canonical URLs. These are comparison points. Investigate unexpected losses as the site evolves. Keep this file out of the generated website.
