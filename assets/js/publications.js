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
