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

  /* Keep the Lennard-Jones fluid outside the publication list and controls. */
  @media screen and (min-width: 1200px) and (min-height: 560px) {
    @supports (mask-composite: intersect) {
      main::before {
        content: "";
        position: fixed;
        top: 58px;
        bottom: 36px;
        left: 0;
        width: min(50% - 465px, 455px);
        max-height: 1080px;
        margin-block: auto;
        pointer-events: none;
        background: url("../assets/img/lennard-jones-fluid.webp") left center / cover no-repeat;
        mask-image: linear-gradient(to right, black 1%, rgba(0, 0, 0, 0.84) 31%, transparent), linear-gradient(transparent, black 18% 74%, transparent);
        mask-composite: intersect;
        mix-blend-mode: multiply;
        filter: contrast(1.24) invert(1);
        opacity: 0.25;
      }

      html[data-theme="dark"] main::before {
        mix-blend-mode: screen;
        filter: contrast(1.2);
        opacity: 0.275;
      }
    }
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
