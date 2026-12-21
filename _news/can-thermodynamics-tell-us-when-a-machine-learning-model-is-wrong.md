---
layout: post
title: "Can thermodynamics tell us when a machine learning model is wrong?"
date: 2026-05-28 09:00:00-0400
pin: true
research_highlight: true
highlight_topic: thermodynamic-speed-limits
highlight_paper: chen2026violation
highlight_summary: Apparent violations of thermodynamic speed limits can reveal when a model learned from experimental data is missing essential physics.
inline: false
related_posts: false
---

_Apparent violations of thermodynamic speed limits can reveal when a model learned from data is missing essential physics._

Machine learning is increasingly used to discover equations of motion from experimental measurements. One of the challenges in this approach is determining whether the resulting equations capture the physical mechanisms responsible for the observed dynamics.

In a study published in _Machine Learning: Science and Technology_, we showed how the laws of thermodynamics provide an independent criterion for evaluating physical models.

Thermodynamic speed limits constrain how rapidly physical quantities can change. These limits depend on the underlying dynamics through a statistical quantity known as the Fisher information. When a model neglects an essential degree of freedom, it can underestimate the speed at which a physical system can evolve.

We demonstrated this effect in two systems. Neglecting inertia in a damped harmonic oscillator and neglecting self-propulsion in an active Brownian particle can both produce apparent violations of thermodynamic speed limits. Under certain conditions, these violations persist indefinitely.

An apparent violation provides sufficient grounds for rejecting a proposed model. Satisfying the speed limit, however, does not guarantee that a model is correct.

This distinction opens a route to incorporating fundamental physical constraints into the automated discovery of equations from experimental data.

**Original publication**

[Violation of thermodynamic speed limits as a criterion for physical model selection](https://doi.org/10.1088/2632-2153/ae6eb8)<br>
Shiqi Chen, Jason R. Green<br>
_Mach. Learn.: Sci. Technol._ **2026** 7 (3) 035035

[Open-access article](https://iopscience.iop.org/article/10.1088/2632-2153/ae6eb8)

Read more about [our research on thermodynamic speed limits]({% link _pages/research.md %}#thermodynamic-speed-limits-on-dissipation).
