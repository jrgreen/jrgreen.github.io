---
layout: distill
permalink: /research/
title: Research
compact_byline: true
compact_publication_authors: true
meta_description: Research on nonequilibrium thermodynamics, molecular self-assembly, active materials, and the physical limits of information processing.
nav: true
nav_order: 3
date: 2026-12-20

authors:
  - name: Jason R. Green
    url: "https://jasonrgreen.net"
    affiliations:
      name: UMass Boston

toc:
  - name: Research program
  - name: Controlling the dynamics of chemically active materials
  - name: Thermodynamic speed limits on dissipation

selected_publications:
  active-materials:
    - ueon2026fluctuations
    - zeinalvand2026nanoscale
    - gibson2024observing
    - hurst2024cryoem
  thermodynamic-speed-limits:
    - chen2026violation
    - ghosal2025dissipation
    - das2025spectral
    - das2024maximum
    - das2023chaos
    - nicholson2020uncertainty
    - nicholson2018geometry

_styles: |
  d-title .compact-byline {
    font-size: 1rem;
    font-weight: 400;
    margin: 0;
  }

  d-title .compact-byline a {
    color: var(--global-theme-color);
  }

  .compact-byline span {
    display: inline-block;
  }

  @media (min-width: 576px) {
    .compact-byline span::before {
      content: "·";
      margin-inline: 0.25em 0.5em;
    }
  }

  @media (max-width: 575px) {
    .compact-byline span {
      display: block;
    }
  }

  /* Keep the heading hierarchy and reading lists local to Research. */
  #main-content d-article {
    font-size: clamp(16px, 1.2vw, 17px);
    line-height: 1.6;
  }

  #main-content d-article > [id] {
    scroll-margin-top: 5rem;
  }

  /* Keep the equation number inside the right margin on narrow screens. */
  #main-content d-article > .heat-flow-bound {
    min-width: 100%;
    justify-self: end;
  }

  #main-content d-article > h2 {
    margin: 1.5em 0 0.6em;
    padding: 0;
    border: 0;
    font-size: clamp(25px, 4vw, 32px);
  }

  #main-content d-article > h2:first-of-type {
    margin-top: 0;
  }

  #main-content d-article > h3,
  #main-content d-contents h3 {
    margin: 1em 0 0.5em;
    font: 400 clamp(21px, 3vw, 24px) / 1.2 "Cochineal", Georgia, serif;
  }

  #main-content d-contents h3 {
    margin-top: 0;
  }

  #main-content d-contents nav div {
    font-size: 14px;
    font-weight: 400;
  }

  @media (max-width: 1024px) {
    #main-content d-contents {
      padding: 0;
      border: 0;
    }

    #main-content d-contents nav div {
      font-size: 16px;
      line-height: 1.4;
    }
  }

  d-article .research-highlights,
  d-article .publication-group {
    margin: 0 0 1em;
    padding: 0;
    border: 0;
  }

  d-article .research-highlights li {
    margin: 0;
  }

  d-article .research-highlights li + li {
    margin-top: 0.5em;
  }

  d-article .publication-group article + article {
    margin-top: 1.25em;
  }

  d-article .publication-group h4 {
    margin: 0;
    font: inherit;
    text-transform: none;
    letter-spacing: normal;
  }

  #main-content d-article .research-highlights a,
  #main-content d-article .publication-group h4 a {
    border: 0;
    font: inherit;
    font-weight: 400;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.15em;
  }

  /* Keep the contents links inside Distill's left column on smaller laptops. */
  @media (min-width: 1025px) {
    d-article d-contents {
      max-width: 100%;
      padding-inline: min(2em, 8%);
    }
  }

  /* Keep the droplet simulation in the empty margin opposite the contents. */
  @media screen and (min-width: 1200px) and (min-height: 560px) {
    @supports (mask-composite: intersect) {
      main.distill::before {
        content: "";
        position: fixed;
        top: 58px;
        right: 0;
        bottom: 36px;
        width: min(50% - 405px, 440px);
        max-height: 1080px;
        margin-block: auto;
        pointer-events: none;
        background: url("../assets/img/droplet-gradient.webp") center / cover no-repeat;
        mask-image: linear-gradient(to right, transparent, black 48%), linear-gradient(transparent, black 16% 81%, transparent);
        mask-composite: intersect;
        mix-blend-mode: multiply;
        filter: contrast(2.65) invert(1) blur(0.5px);
        opacity: 0.18;
      }

      html[data-theme="dark"] main.distill::before {
        mix-blend-mode: screen;
        filter: contrast(2.65) blur(0.5px);
        opacity: 0.225;
      }

      d-article {
        border-image: linear-gradient(to left, transparent calc(50% - 455px), var(--global-divider-color) calc(50% - 335px)) 1;
      }
    }
  }
---

## Research program

While we can synthesize a vast range of molecular structures, we have far less control over the processes that organize them into nanometer and micron scale systems that function.
Remarkably, living systems seem to have overcome this challenge. They use flows of matter and energy to create multiscale materials, drive motion, regulate reaction networks, replicate structure, and process information.
Our research develops theory for designing materials and devices that use chemical energy to perform these dynamical functions in the laboratory.

We develop theory and computational techniques for synthetic and biological materials that use reaction and transport processes to assemble, sustain, and reorganize structure or generate work.
Examples include self-assembling structures in active materials and molecular switches for neuromorphic computing.
We build coarse-grained models and theory grounded in statistical mechanics, nonlinear dynamics, and stochastic thermodynamics. Using these models and data-driven inference, we quantify tradeoffs between speed, accuracy, stability, and energy use and infer mechanisms from experimental data.
Our goal is to deliver predictive frameworks that guide experiments and enable the rational design of energy-efficient synthetic materials.

[Browse all research highlights]({% link _pages/research_highlights.md %})

## Controlling the dynamics of chemically active materials

Several questions motivate our research: How do we design atom- and energy-efficient syntheses of dynamic forms of matter with tailored functionality?
How do the remarkable properties of living matter emerge from complex correlations of the chemical constituents and their reactions?
Can we control energy and information on the nanoscale to create new materials with a form and function comparable to living systems?

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/wave-rectangle.png" alt="Liquid-phase transmission electron micrograph showing a curved band of bright yellow and green regions against a dark purple background." class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption" markdown="span">
LPTEM image from [Gibson et al.]({% link _news/can-a-material-accelerate-its-own-assembly.md %})
</div>

We have made several advances to develop the theory needed to design materials out of equilibrium and we are working to drive this theory with experimental data.

Small fluctuations in reagent concentrations can transiently increase the amount of assembled material above its steady-state value. We have identified the conditions under which this amplification occurs and how chemical driving controls its magnitude and timing.
{: #recent-research}

{% include research_reading.liquid topic="active-materials" %}

[View all publications on self-assembly and materials]({% link _pages/publications.md %}?topic=self-assembly-and-materials)

## Thermodynamic speed limits on dissipation

We are establishing a theory of thermodynamic speed limits, integrating this theory with machine learning, and beginning to guide material design with techniques that respect, and even leverage, this theory.

We have shown that thermodynamic speed limits constrain the rates of energy and entropy exchange away from equilibrium.

For example, let $$\dot{Q}$$ denote the rate of heat flow and $$\Delta\epsilon$$ the standard deviation of the system’s energy. The normalized heat flow rate satisfies

<!-- prettier-ignore -->
<div class="heat-flow-bound">
\begin{equation}
\tau_{Q}^{-1} := \frac{|\dot{Q}|}{\Delta\epsilon} \leq \sqrt{I_F} =: \tau^{-1}.
\end{equation}
</div>

Here, $$I_F$$ is the Fisher information with respect to time. Its square root sets the upper bound $$\tau^{-1}$$ on the normalized rate. Depending on the experimental constraints, related bounds apply to dissipated work, chemical work, and entropy production. These bounds hold during transients away from equilibrium, regardless of the system’s stochastic dynamics or function.

Thermodynamic speed limits provide a criterion for selecting physical models from experimental data. We have shown that apparent violations of these limits can reveal missing physics in a proposed model.
{: #recent-research-1}

{% include research_reading.liquid topic="thermodynamic-speed-limits" suffix="-1" %}

[View all publications on thermodynamic speed limits]({% link _pages/publications.md %}?topic=thermodynamic-speed-limits)
