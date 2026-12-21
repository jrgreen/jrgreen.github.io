---
layout: distill
permalink: /research/
title: Research
meta_description: Research on nonequilibrium thermodynamics, molecular self-assembly, active materials, and the physical limits of information processing.
nav: true
nav_order: 3
date: 2026-12-20

authors:
  - name: Jason R. Green
    url: "https://jasonrgreen.net"
    affiliations:
      name: UMB

toc:
  - name: Controlling the dynamics of chemically active materials
  - name: Thermodynamic speed limits on dissipation

_styles: |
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

      d-byline, d-article {
        border-image: linear-gradient(to left, transparent calc(50% - 455px), var(--global-divider-color) calc(50% - 335px)) 1;
      }
    }
  }
---

## Controlling the dynamics of chemically active materials

Several questions motivate our research: How do we design atom- and energy-efficient syntheses of dynamic forms of matter with tailored functionality?
How do the remarkable properties of living matter emerge from complex correlations of the chemical constituents and their reactions?
Can we control energy and information on the nanoscale to create new materials with a form and function comparable to living systems?

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/wave-rectangle.png" alt="Liquid-phase transmission electron micrograph showing a curved band of bright yellow and green regions against a dark purple background." class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
LPTEM image from Gibson et al.
</div>

We have made several advances to develop the theory needed to design materials out of equilibrium and we are working to drive this theory with experimental data.

### Recent research

Small fluctuations in reagent concentrations can transiently increase the amount of assembled material above its steady-state value. We have identified the conditions under which this amplification occurs and how chemical driving controls its magnitude and timing.

#### Research highlights from our group

[Highlight: When fluctuations help materials assemble]({% link _news/when-fluctuations-help-materials-assemble.md %})

#### Selected publications

<div class="publication-group">
  <article>
    <header>
      <h3 class="mt-0"><a href="https://doi.org/10.1073/pnas.2531136123">Transiently amplified fluctuations assemble dissipative materials</a></h3>
      <p>Tae Hyun Ueon, Joseph P. Patterson, Jason R. Green</p>
      <p><em>Proc. Natl. Acad. Sci. USA</em> <strong>2026</strong> 123 (12) e2531136123</p>
    </header>
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://doi.org/10.1021/jacs.6c00997">Nanoscale interfacial organization governs maturation and collapse in passive versus active condensates</a></h3>
      <p>Lilian Zeinalvand, Dipankar Barpuzary, Tae Hyun Ueon, Walter B. Lai, Yuanming Song, Zhaoxu Li, Rakia Dhaoui, Nehal S. Idris, Karthik Reddy Peddireddy, Rae M. Robertson-Anderson, Douglas J. Tobias, Zhibin Guan, Jason R. Green, Joseph P. Patterson</p>
      <p><em>J. Am. Chem. Soc.</em> <strong>2026</strong> 148 (17) p. 17967-17976</p>
    </header>
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://doi.org/10.1021/acsnano.4c01524">Observing the dynamics of an electrochemically driven active material with liquid electron microscopy</a></h3>
      <p>Wyeth S. Gibson, Justin T. Mulvey, Swetamber Das, Serxho Selmani, Jovany G. Merham, Alexander M. Rakowski, Eric Schwartz, Allon I. Hochbaum, Zhibin Guan, Jason R. Green, Joseph P. Patterson</p>
      <p><em>ACS Nano</em> <strong>2024</strong> 18 (18) p. 11898–11909</p>
    </header>
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://doi.org/10.1039/D3SC05790A" target="_blank">CryoEM reveals the complex self-assembly of a chemically driven disulfide hydrogel</a></h3>
      <p>Paul Joshua Hurst, Justin T. Mulvey, Rebecca A. Bone, Serxho Selmani, Redford F. Hudson, Zhibin Guan, Jason R. Green, Joseph P. Patterson</p>
      <p><em>Chemical Science</em> <strong>2024</strong> 15 (3), p. 1106-1116</p>
    </header>
  </article>
</div>

---

## Thermodynamic speed limits on dissipation

We are establishing a theory of thermodynamic speed limits, integrating this theory with machine learning, and beginning to guide material design with techniques that respect, and even leverage, this theory.

We have shown that thermodynamic speed limits constrain the rates of energy and entropy exchange away from equilibrium.

For example, let $$\dot{Q}$$ denote the rate of heat flow and $$\Delta\epsilon$$ the standard deviation of the system’s energy. The normalized heat flow rate satisfies

<!-- prettier-ignore -->
<div class="overflow-auto">
\begin{equation}
\tau_{Q}^{-1} := \frac{|\dot{Q}|}{\Delta\epsilon} \leq \sqrt{I_F} =: \tau^{-1}.
\end{equation}
</div>

Here, $$I_F$$ is the Fisher information with respect to time. Its square root sets the upper bound $$\tau^{-1}$$ on the normalized rate. Depending on the experimental constraints, related bounds apply to dissipated work, chemical work, and entropy production. These bounds hold during transients away from equilibrium, regardless of the system’s stochastic dynamics or function.

### Recent research

Thermodynamic speed limits provide a criterion for selecting physical models from experimental data. We have shown that apparent violations of these limits can reveal missing physics in a proposed model.

#### Research highlights from our group

[Highlight: How fast can a physical system dissipate energy?]({% link _news/how-fast-can-a-physical-system-dissipate-energy.md %})

#### Selected publications

<div class="publication-group">
  <article>
    <header>
      <h3 class="mt-0"><a href="https://doi.org/10.1088/2632-2153/ae6eb8">Violation of thermodynamic speed limits as a criterion for physical model selection</a></h3>
      <p>Shiqi Chen, Jason R. Green</p>
      <p><em>Mach. Learn.: Sci. Technol.</em> <strong>2026</strong> 7 (3) 035035</p>
    </header>
  </article>

  <article>
    {% include publication_header.liquid key="ghosal2025dissipation" %}
    {% include publication_links.liquid key="ghosal2025dissipation" compact=true %}
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://journals.aps.org/pre/abstract/10.1103/PhysRevE.109.L052104">Maximum speed of dissipation</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>Phys. Rev. E (Letter)</em> <strong>2024</strong> 109 (5) L052104</p>
    </header>
    <p><a href="https://arxiv.org/abs/2305.12047" target="_blank">arXiv</a></p>
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://link.aps.org/doi/10.1103/PhysRevResearch.5.L012016" target="_blank">Speed limits on deterministic chaos and dissipation</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>Phys. Rev. Res. (Letter)</em> <strong>2023</strong> 5 (1) L012016</p>
    </header>
    <p><a href="https://arxiv.org/abs/2110.06993" target="_blank">arXiv</a></p>
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://www.nature.com/articles/s41567-020-0981-y" target="_blank">Time-information uncertainty relations in thermodynamics</a></h3>
      <p>Schuyler B. Nicholson, Luis Pedro García-Pintos, Adolfo del Campo, Jason R. Green</p>
      <p><em>Nat. Phys. </em><strong>2020</strong> 16 (12) p. 1211-1215</p>
    </header>
    <p><a href="https://arxiv.org/abs/2001.05418" target="_blank">arXiv</a></p>
  </article>

  <article>
    <header>
      <h3 class="mt-0"><a href="https://doi.org/10.1103/PhysRevE.98.032106" target="_blank">Nonequilibrium uncertainty principle from information geometry</a></h3>
      <p>Schuyler B. Nicholson, Adolfo del Campo, Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2018</strong> 98 (3) 032106</p>
    </header>
    <p><a href="https://arxiv.org/abs/1801.02242" target="_blank">arXiv</a></p>
  </article>
</div>
