---
layout: null
sitemap: false
---
// Keep the paper and profile index in one cacheable file across the site.
(() => {
  const menu = document.querySelector("ninja-keys");
  const entries = [
    {% for record in site.data.publication_citations %}
      {% assign paper = record[1] %}
      {% if paper.abstract_url %}
        {
          id: "paper-{{ record[0] }}",
          title: {{ paper.title | escape_once | jsonify }},
          description: [
            {{ paper.byline | jsonify }},
            {{ paper.journal | jsonify }},
            {{ paper.year | jsonify }},
            {{ paper.doi | prepend: 'https://doi.org/' | jsonify }},
            {{ paper.arxiv | jsonify }},
          ].join(" "),
          section: "Publications",
          parent: "nav-publications",
          url: {{ paper.abstract_url | relative_url | jsonify }},
        },
      {% endif %}
    {% endfor %}
    {% assign team = site.pages | where: 'layout', 'profiles' | first %}
    {% for group in team.groups %}
      {% for member in group.profiles %}
        {% assign anchor = member.name | slugify %}
        {
          id: "profile-{{ anchor }}",
          title: {{ member.name | escape_once | jsonify }},
          description: {{ member.role | append: ' ' | append: group.title | jsonify }},
          section: "Team",
          parent: "nav-team",
          url: {{ team.url | relative_url | append: '#' | append: anchor | jsonify }},
        },
      {% endfor %}
    {% endfor %}
  ];
  // Parent IDs keep long lists out of the initial view until the reader types.
  entries.forEach(entry => {
    entry.handler = () => { window.location.href = entry.url; };
  });
  const all = menu.data.concat(entries);
  menu.data = all;

  // The menu scores scattered letters across entire articles. Prefer results
  // containing the actual words and keep fuzzy matching for abbreviations.
  const index = all.map(item => (item.title + " " + (item.description || "")).toLowerCase());
  function filterResults(event) {
    const input = event.composedPath()[0];
    if (input.tagName !== "INPUT") return;
    const query = input.value.trim().toLowerCase();
    const terms = query.split(/\s+/);
    const matches = query ? all.filter((_, i) => terms.every(term => index[i].includes(term))) : all;
    menu.data = matches.length ? matches : all;
  }
  menu.addEventListener("input", filterResults, true);
  menu.addEventListener("focusin", filterResults);
})();
