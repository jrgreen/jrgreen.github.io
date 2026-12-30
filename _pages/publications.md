---
layout: page
permalink: /publications/
title: Publications
show_highlights: true
meta_description: Research publications from the Green Research Group at the University of Massachusetts Boston.
nav: true
nav_order: 2

_styles: |
  /* Keep each Academicon with its resource label. */
  .publication-resource {
    white-space: nowrap;
  }

  .publication-resource .ai {
    margin-inline-end: 0.22em;
    font-size: 1.04em;
    vertical-align: -0.092em;
  }

  .publication-resource .ai-arxiv {
    font-size: 1.08em;
    vertical-align: -0.098em;
  }

  .publication-resource .ai-open-access {
    margin-inline-end: 0.2em;
    font-size: 1.19em;
  }
---

Browse preprints on [arXiv](https://arxiv.org/a/0000-0003-2572-2838.html) and published articles on [ORCID](https://orcid.org/0000-0003-2572-2838).
{% if site.scholar_userid %}View [Jason Green’s Google Scholar profile](https://scholar.google.com/citations?user={{ site.scholar_userid | url_encode }}).{% endif %}

{% include publication_filters.liquid %}

<!--<p><em>Review: Geometric perspective on thermodynamic uncertainty relations and speed limits</em><br>Jason R. Green
Under revision
</p>-->

{% for group in site.data.publication_groups %}

<section class="publication-group">
  <h2 id="{{ group.id }}">{{ group.title }}</h2>
  {% for row in group.rows %}
    <article data-subjects="{{ row.subjects | join: ' ' | escape }}">
      {% if row.submission %}
        {% include publication_submission.liquid submission=row.submission %}
      {% elsif row.preprint %}
        {% include manuscript_entry.liquid key=row.key %}
      {% else %}
        {% include publication_header.liquid key=row.key %}
        {% include publication_links.liquid key=row.key %}
        {{ row.list_note_html }}
      {% endif %}
    </article>
  {% endfor %}
</section>
{% endfor %}
