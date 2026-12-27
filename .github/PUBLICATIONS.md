# Maintaining the publication catalog

Run these commands from the repository root with the project's Ruby bundle. Jekyll builds from local files. The DOI lookup runs only when you request it.

## Review a DOI

```sh
bundle exec ruby .github/scripts/review_doi.rb 10.1073/pnas.2531136123
bundle exec ruby .github/scripts/review_doi.rb singh2026harvesting
```

Use a bare DOI, a DOI link or an existing catalog key. The script prints JSON to standard output and leaves the site untouched. It queries [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) for journal papers. For modern arXiv DOIs it compares the [DataCite record](https://support.datacite.org/docs/api-get-doi) with [arXiv](https://info.arxiv.org/help/api/user-manual.html).

- `candidate` means a DOI is new to the catalog. Check its title, publication type, author order, venue, dates, volume, issue and pages or article identifier against the publisher.
- `review` lists each difference under `catalog` and `source`. Check the linked source and publication itself. Registries can omit pages or dates, abbreviate journals or split a name incorrectly. A missing source value is no reason to delete an existing value.
- `match` covers the returned bibliographic fields. Check the abstract, access rights, resources and author identities separately.

Record the source links, date and rationale for any editorial choice in the change review. Live lookups give the UTC retrieval time. To repeat a comparison offline, use `--from DIR` with the raw response in `DIR/KEY.json` and, for arXiv, `DIR/ARXIV_ID.xml`. This mode reports the snapshot modification time. Keep snapshots outside the website.

## Edit the reviewed data

1. For a public work, copy a similar record in [publication_citations.yml](../_data/publication_citations.yml). Use a new stable key and slug. Preserve both after publication, even if the title changes. The key determines the citation filenames and the slug determines the permanent URL. Use a bare DOI. Set `doi_checked_on` to the date you compared the record.
2. Follow `ueon2026fluctuations` for journal papers. Use family name first in each author string and keep volume, issue and pages quoted. The lookup proposes a full print date when available. Verify the actual publication date before setting `published_on`. When both dates are documented, put the issue date there and the earlier online date in `first_published_on`. The PNAS pilot uses March 24 and March 18, 2026, respectively. Never infer a day from a month or year.
3. Supply the verified abstract and a short description. Confirm permission to reproduce text or files. Use a stable, lawful full-text link and label the version. Add verified `code_url`, `data_url` and `supplement_url` where available. Keep external PDFs as visible links. The [Scholar inclusion guidelines](https://scholar.google.com/intl/en/scholar/inclusion.html) require a tagged PDF to be in the abstract's directory.
4. Choose one or more values from [publication_subjects.yml](../_data/publication_subjects.yml). Use a distinct integer `display_order` within each year. Preprints and [submissions](../_data/publication_submissions.yml) share the Manuscripts group. Remove the submission row when a public record replaces it. Preserve existing preprint pages when the journal version appears. For a correction, follow `gibson2024correction` and set `correction_of` to the original key.
5. Verify names, paper-specific affiliations and ORCID evidence in [publication_authors.yml](../_data/publication_authors.yml). Add relevant [related works](../_data/related_publications.yml) by key. Check Team, Research and news links. A Google Scholar profile link is optional and remains disabled.

## Verify before release

Save the committed baseline while your changes are still in the working tree. Use the last released revision instead of HEAD if necessary. Use the same Ruby, ImageMagick and PurgeCSS setup as the [build workflow](workflows/deploy.yml).

```sh
previous=$(mktemp)
git show HEAD:_data/publication_citations.yml > "$previous"
JEKYLL_ENV=production bundle exec jekyll build
purgecss -c purgecss.config.js
bundle exec ruby .github/scripts/check_publications.rb _site "$previous"
```

The checker reads the generated pages, metadata, sitemap, internal links, fragments and downloads. The second argument also checks earlier keys and slugs. The workflow supplies the first parent's catalog. A failure blocks publication. Run the same checks after editing templates.

For a keyboard and layout check, start a local preview in one terminal.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

In a second terminal use Playwright CLI with Chrome installed.

```sh
playwright-cli open http://127.0.0.1:8000/robots.txt --browser chrome
playwright-cli run-code --filename .github/scripts/check_publications_browser.js
playwright-cli close
```

Look for `"passed":true` at widths 320, 390 and 1366. Check the Result output even if the CLI exits successfully. The test covers keyboard focus, clearing filters, both software DOIs, the saved subject and year, the PNAS page and the Team link for Tae Hyun Ueon. Also inspect changed equations, light and dark themes, and the abstract with scripting disabled. For dynamically injected equations or grids, set `math: true` or `masonry: true` on the page.

After release, verify public HTTP responses and investigate Google Search and Google Scholar separately. A successful build does not confirm indexing.
