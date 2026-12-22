---
layout: post
title: "Why do some droplets burst while others shrink?"
date: 2026-04-24 09:00:00-0400
research_highlight: true
highlight_topic: active-materials
highlight_paper: zeinalvand2026nanoscale
highlight_summary: The nanoscale organization of a droplet’s interface can determine whether it gradually dissolves or suddenly collapses.
movie_layout: paired
movie_label: Two paths to droplet dissolution
movie_caption: The clocks show experimental time. Playback is 10× for bursting and 24× for shrinkage. Both scale bars represent 500 nm.
movies:
  - file: bursting
    title: Spontaneous bursting
    number: S6
    figshare: 63998400
    seconds: 10.1
    description: A droplet remains nearly the same size, then disappears abruptly near the 35-second mark on the experimental clock.
  - file: shrinking
    title: Gradual shrinkage
    number: S7
    figshare: 63998403
    seconds: 12.375
    description: The dark droplet becomes smaller over several minutes on the experimental clock.
inline: false
related_posts: false
---

_The nanoscale organization of a droplet’s interface can determine whether it gradually dissolves or suddenly collapses._

Using liquid-phase electron microscopy, [Joe Patterson’s group](https://www.thepattersonlab.com/) at the University of California, Irvine, captured two distinct ways in which peptide droplets dissolve. Some gradually shrink. Others burst spontaneously, disappearing within a second after maintaining a nearly constant size for tens of seconds.

{% include highlight_movies.liquid microscopy="patterson" %}

What determines whether a droplet shrinks or bursts?

We investigated this question in collaboration with the Patterson group. In our joint study, published in the _Journal of the American Chemical Society_, we combined liquid-phase and cryogenic electron microscopy, optical imaging, and computational modeling to investigate the internal organization and dynamics of peptide condensates.

We found that passive droplets develop membrane-like interfaces as they age. These interfaces stabilize distinct internal phases and promote the formation of increasingly ordered structures. Droplets that readily fuse when freshly prepared can lose this ability within an hour.

Chemical driving introduces a competition between the rates of molecular conversion in the droplet interior and at its interface.

Our simulations suggest that bursting requires both a rapid conversion of the droplet interior relative to its interface and a localized disruption of the interfacial layer. When conversion occurs uniformly across the interface, the droplet can instead shrink while retaining its overall shape.

These findings suggest that controlling the spatial distribution and rates of chemical reactions could provide a means of programming the lifetimes and disassembly pathways of synthetic condensates.

## Original publication

{% include highlight_publication.liquid %}

Read more about [our research on chemically active materials]({% link _pages/research.md %}#controlling-the-dynamics-of-chemically-active-materials).
