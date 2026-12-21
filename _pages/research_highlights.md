---
layout: page
title: Research highlights
meta_title: Research highlights | Green Research Group
meta_description: Read short accounts of discoveries from the Green Research Group at UMass Boston and explore the papers behind them.
permalink: /research-highlights/
---

{% assign highlights = site.news | where: 'research_highlight', true %}
{% include research_highlights.liquid items=highlights heading="h2" show_dates=true show_icons=true %}
