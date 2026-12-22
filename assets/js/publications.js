const filters = document.getElementById("publication-filters");
const search = filters.querySelector("input");
const subject = filters.querySelector("#publication-subject");
const year = filters.querySelector("#publication-year");
const status = filters.querySelector('[role="status"]');
const clear = filters.querySelector("button");
const params = new URLSearchParams(window.location.search);
let linkedAuthor = params.get("author");
search.value = linkedAuthor || params.get("q") || "";
const topic = params.get("topic");
if (Array.from(subject.options).some((option) => option.value === topic)) subject.value = topic;

// Match accented names and journal abbreviations with or without punctuation.
function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

// Match short journal names exactly so "PRE" doesn't also find "preprint".
const journalNames = new Map([
  ["pnas", "Proceedings of the National Academy of Sciences"],
  ["jacs", "Journal of the American Chemical Society"],
  ["pre", "Physical Review E"],
  ["prl", "Physical Review Letters"],
  ["prr", "Physical Review Research"],
  ["prx", "Physical Review X"],
  ["jcp", "The Journal of Chemical Physics"],
  ["jpca", "The Journal of Physical Chemistry A"],
  ["jpcb", "The Journal of Physical Chemistry B"],
  ["pccp", "Physical Chemistry Chemical Physics"],
  ["mlst", "Machine Learning: Science and Technology"],
]);

// Manuscripts can link directly to arXiv or through an arXiv DOI.
function indexArticle(article) {
  const header = Array.from(article.querySelector("header").children, (line) => line.textContent);
  const links = article.querySelector(".publication-links");
  const { doi, journal } = links ? links.dataset : {};
  if (journal) journalNames.set(normalize(journal), journal);
  const preprint = article.querySelector('a[href*="arxiv.org/abs/"], a[href*="doi.org/10.48550/"]');
  const identifiers = normalize([doi, preprint ? preprint.href : ""].join(" "));
  const text = normalize([...header, journal].join(" "));
  // Both manuscripts and published papers list authors. Ignore equal-contribution marks.
  const authors = header[1].split(",").map((name) => name.replace(/\*/g, "").trim());
  const subjects = (article.dataset.subjects || "").split(/\s+/);
  return { article, journal, identifiers, text, authors, subjects };
}

const groups = Array.from(document.querySelectorAll(".publication-group"), (section) => {
  const label = section.querySelector("h2").textContent.trim();
  year.add(new Option(label, label));
  const entries = Array.from(section.querySelectorAll("article"), indexArticle);
  return { section, label, entries };
});
if (groups.some(({ label }) => label === params.get("year"))) year.value = params.get("year");

function makeMatcher(value) {
  if (linkedAuthor) return ({ authors }) => authors.includes(linkedAuthor);
  const input = value
    .trim()
    .replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i, "")
    .replace(/^(?:https?:\/\/arxiv\.org\/(?:abs|pdf)\/|10\.48550\/arxiv\.|arxiv:\s*)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/i, "$1");
  const query = normalize(input);
  // A DOI can itself contain a journal abbreviation, such as "jcp".
  if (/^(?:10\.\d+\/|\d{4}\.\d+)/.test(input)) return ({ identifiers }) => identifiers.includes(query);
  if (journalNames.has(query)) return ({ journal }) => journal === journalNames.get(query);
  const terms = query.split(" ");
  return ({ text, journal, identifiers }) =>
    terms.every((term) => (journalNames.has(term) ? journal === journalNames.get(term) : text.includes(term) || identifiers.includes(term)));
}

function updateResults() {
  const matchesQuery = makeMatcher(search.value);
  let count = 0;
  for (const { section, label, entries } of groups) {
    const inYear = !year.value || year.value === label;
    let matches = 0;
    for (const entry of entries) {
      const inSubject = !subject.value || entry.subjects.includes(subject.value);
      entry.article.hidden = !inYear || !inSubject || !matchesQuery(entry);
      if (!entry.article.hidden) matches++;
    }
    section.hidden = matches === 0;
    count += matches;
  }
  status.textContent = count ? `${count} ${count === 1 ? "entry" : "entries"}` : "No matches. Try another search, subject or year.";
  clear.hidden = !search.value && !subject.value && !year.value;
  status.classList.toggle("sr-only", clear.hidden);
}

// Keep shared searches reproducible without adding a history entry for every keystroke.
function applyFilters() {
  updateResults();
  const url = new URL(window.location.href);
  const values = { author: linkedAuthor, q: linkedAuthor ? "" : search.value.trim(), topic: subject.value, year: year.value };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== window.location.href) history.replaceState(history.state, "", url);
}

filters.addEventListener("submit", (event) => event.preventDefault());
search.addEventListener("input", () => {
  linkedAuthor = null;
  applyFilters();
});
subject.addEventListener("change", applyFilters);
year.addEventListener("change", applyFilters);
clear.addEventListener("click", () => {
  linkedAuthor = null;
  filters.reset();
  applyFilters();
  search.focus();
});
applyFilters();
filters.hidden = false;

// Decorate existing links without changing their text, accessible names, or tab order.
function academicon(name) {
  const icon = document.createElement("i");
  icon.classList.add("ai", name);
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

const resourceIcons = new Map([
  ["arXiv", "ai-arxiv"],
  ["ORCID", "ai-orcid"],
  ["Open access", "ai-open-access"],
  ["Open access (PDF)", "ai-open-access"],
]);
for (const link of document.querySelectorAll("#main-content p a")) {
  const icon = resourceIcons.get(link.textContent.trim());
  if (!icon) continue;
  link.classList.add("publication-resource");
  link.prepend(academicon(icon));
}

// Only published papers have a DOI mark. Keep it off a line of its own on narrow screens.
for (const link of document.querySelectorAll(".publication-group > h2:not(#manuscripts) ~ article h3 a")) {
  const text = link.lastChild;
  if (!text || text.nodeType !== Node.TEXT_NODE) continue;
  const start = text.data.search(/\S+\s*$/);
  if (start < 0) continue;
  const end = document.createElement("span");
  end.className = "publication-title-end";
  end.append(text.splitText(start), academicon("ai-doi"));
  link.append(end);
}
