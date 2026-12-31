// Match accented names and journal abbreviations with or without punctuation.
export function normalize(text) {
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

export function registerJournal(journal, label) {
  if (!journal) return;
  journalNames.set(normalize(journal), journal);
  // Recognize abbreviated citations without reserving ordinary topic words like "Chaos".
  if (label && label.includes(".")) journalNames.set(normalize(label.replace(/\s*\(Letter\)$/i, "")), journal);
}

export function makeMatcher(value) {
  const input = value
    .trim()
    .replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i, "")
    .replace(/^(?:https?:\/\/arxiv\.org\/(?:abs|pdf)\/|10\.48550\/arxiv\.|arxiv:\s*)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/i, "$1");
  const query = normalize(input);
  if (value.trim() && !query) return () => false;
  // A DOI can itself contain a journal abbreviation, such as "jcp".
  if (/^(?:10\.\d+\/|\d{4}\.\d+)/.test(input)) return ({ identifiers }) => identifiers.includes(query);
  if (journalNames.has(query)) return ({ journal }) => journal === journalNames.get(query);
  const terms = query.split(" ");
  return ({ text, journal, identifiers }) =>
    terms.every((term) => (journalNames.has(term) ? journal === journalNames.get(term) : text.includes(term) || identifiers.includes(term)));
}
