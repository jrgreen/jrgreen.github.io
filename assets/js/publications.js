const filters = document.getElementById("publication-filters");
const search = filters.querySelector("input");
const year = filters.querySelector("select");
const status = filters.querySelector('[role="status"]');
const clear = filters.querySelector("button");

// Match accented names and journal abbreviations with or without punctuation.
function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

// Use the headings and citations already on the page as the search index.
const groups = Array.from(document.querySelectorAll(".publication-group"), (section) => {
  const label = section.querySelector("h2").textContent.trim();
  year.add(new Option(label, label));
  const entries = Array.from(section.querySelectorAll("article"), (article) => ({
    article,
    text: normalize(Array.from(article.querySelector("header").children, (line) => line.textContent).join(" ")),
  }));
  return { section, label, entries };
});

function updateResults() {
  const query = normalize(search.value);
  const terms = query.split(" ");
  let count = 0;
  for (const { section, label, entries } of groups) {
    const inYear = !year.value || year.value === label;
    let matches = 0;
    for (const { article, text } of entries) {
      article.hidden = !inYear || !terms.every((term) => text.includes(term));
      if (!article.hidden) matches++;
    }
    section.hidden = matches === 0;
    count += matches;
  }
  status.textContent = count ? `${count} ${count === 1 ? "entry" : "entries"}` : "No matches. Try another search or year.";
  clear.hidden = !search.value && !year.value;
  status.classList.toggle("sr-only", clear.hidden);
}

filters.addEventListener("submit", (event) => event.preventDefault());
search.addEventListener("input", updateResults);
year.addEventListener("change", updateResults);
clear.addEventListener("click", () => {
  filters.reset();
  updateResults();
  search.focus();
});
updateResults();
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
