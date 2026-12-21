---
layout: post
title: "What happens when we erase information faster?"
date: 2018-09-05 09:00:00-0400
research_highlight: true
highlight_topic: thermodynamic-speed-limits
highlight_paper: nicholson2018geometry
highlight_summary: The speed at which information is erased influences both the rate of heat dissipation and the geometric uncertainty associated with the erasure process.
inline: false
related_posts: false
---

_The speed at which information is erased influences both the rate of heat dissipation and the geometric uncertainty associated with the erasure process._

Consider a memory device capable of storing a single bit of information. Initially, the device is equally likely to occupy either of two states. Erasing the bit requires driving the device into a prescribed state, regardless of its initial configuration.

Landauer’s principle establishes a minimum amount of heat that must be dissipated to erase one bit of information.

What additional constraints arise when the erasure must be completed in a finite amount of time?

In a study published in _Physical Review E_, we investigated this question using information geometry, a mathematical framework that allows us to measure distances between probability distributions.

As the memory device evolves, the probabilities of occupying its two states trace a path through a space of probability distributions. We introduced a measure of geometric uncertainty that quantifies fluctuations in the speed at which this path is traversed.

We derived a nonequilibrium uncertainty principle relating this geometric uncertainty to rates of entropy production and exchange.

In a model memory device, we found that accelerating the erasure process increased both the maximum rate of heat dissipation and the geometric uncertainty. Doubling the driving rate approximately doubled the peak rate of heat release.

These findings suggest that the timing of a thermodynamic process provides an additional means of controlling dissipation, with implications for the design of energy-efficient information processing devices.

**Original publication**

[Nonequilibrium uncertainty principle from information geometry](https://doi.org/10.1103/PhysRevE.98.032106)<br>
Schuyler B. Nicholson, Adolfo del Campo, Jason R. Green<br>
_Phys. Rev. E_ **2018** 98 (3) 032106

[Open-access preprint](https://arxiv.org/abs/1801.02242)

Read more about [our research on thermodynamic speed limits]({% link _pages/research.md %}#thermodynamic-speed-limits-on-dissipation).
