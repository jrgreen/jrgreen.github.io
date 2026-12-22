---
layout: post
title: "Can a material accelerate its own assembly?"
date: 2024-04-22 09:00:00-0400
research_highlight: true
highlight_topic: active-materials
highlight_paper: gibson2024observing
highlight_summary: As molecular fibers form, they can create local conditions that favor further growth.
movie_layout: wide
movie_label: Fiber growth in a hydrogel
movies:
  - file: growth-fronts
    title: Growth fronts
    number: "4"
    figshare: 45796641
    seconds: 25.7
    data_start: 6.15
    description: The same field appears in three panels. At right, a bright arc moves outward from the electrode.
    caption: Watch the bright band in the right panel move away from the electrode as new fibers form.
  - file: fiber-density
    title: Fiber density
    number: "3"
    figshare: 45796638
    seconds: 40.5
    data_start: 8.65
    description: A microscopy image and a color map accompany four curves showing changes in density at different distances from the electrode.
    caption: Each curve tracks fiber density in one of the colored regions at increasing distances from the electrode.
inline: false
related_posts: false
---

_As molecular fibers form, they can create local conditions that favor further growth._

Consider a hydrogel in which competing chemical reactions drive the assembly and disassembly of a network of molecular fibers. An electrical current drives the reaction that produces the molecules that assemble into fibers. A second reaction converts these molecules back into their precursors, causing the fibers to disassemble.

How does the presence of existing fibers influence the growth of new ones?

To investigate how the fiber network grows in response to an electrical current, [Joe Patterson’s group](https://www.thepattersonlab.com/) at the University of California, Irvine, used liquid-phase electron microscopy to follow its assembly in real time.

Their experiments revealed two distinct waves of self-assembly. The first propagated at a nearly constant speed. The second accelerated as it moved away from the electrode.

{% include highlight_movies.liquid microscopy="patterson" %}

What caused this acceleration?

The microscopy images offered a clue. The second wave began in a region where the fibers appeared more densely packed. To investigate how the existing network might influence growth, our group at UMass Boston simulated the chemical reactions, molecular diffusion, and assembly of the fibers.

In the simulations, increasing the rate of self-assembly increased the speed of the wave. Together, the experiments and simulations suggest that fibers can change their surroundings in ways that accelerate further assembly.

This feedback could give us a way to direct growth. By controlling where fibers form initially, we may be able to influence where the material grows next.

## Original publication

{% include highlight_publication.liquid %}

[Published correction](https://doi.org/10.1021/acsnano.4c13820){: data-publication-resource="article" data-doi="10.1021/acsnano.4c13820"}

Read more about [our research on chemically active materials]({% link _pages/research.md %}#controlling-the-dynamics-of-chemically-active-materials).
