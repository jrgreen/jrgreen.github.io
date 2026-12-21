---
layout: page
title: Research highlights
meta_title: Research highlights | Green Research Group
meta_description: Read short accounts of discoveries from the Green Research Group at UMass Boston and explore the papers behind them.
permalink: /research-highlights/

_styles: |
  .post-description:empty {
    margin-bottom: 0.75rem;
  }

  #highlight-topics:not([hidden]) {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    column-gap: 1.5rem;
    margin-bottom: 1.25rem;
  }

  #highlight-topics a {
    padding-block: 0.4rem;
    color: var(--global-theme-color);
    text-decoration: none;
    text-underline-offset: 0.3em;
  }

  #highlight-topics a[aria-current], #highlight-topics a:hover {
    text-decoration: underline;
  }

  #highlight-topics a:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  @media (max-width: 575.98px) {
    #highlight-topics {
      flex-direction: column;
    }

    #highlight-topics a {
      min-width: 2.75rem;
      padding-block: 0.625rem;
    }
  }
---

{% assign highlights = site.news | where: 'research_highlight', true %}
{% include research_highlights.liquid items=highlights heading="h2" show_dates=true show_icons=true filter_topics=true %}
