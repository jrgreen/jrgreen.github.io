---
layout: page
permalink: /publications/
title: Publications
show_highlights: true
meta_description: Research publications from the Green Research Group at the University of Massachusetts Boston.
nav: true
nav_order: 2

_styles: |
  /* Keep each Academicon with its label, or the last word of the paper title. */
  .publication-resource, .publication-title-end {
    white-space: nowrap;
  }

  .publication-title-end {
    color: inherit;
    font: inherit;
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

  .publication-title-end .ai-doi {
    margin-inline-start: 0.32em;
    font-size: 0.78em;
    vertical-align: -0.008em;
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

{% include publication_filters.liquid %}

<!--<p><em>Review: Geometric perspective on thermodynamic uncertainty relations and speed limits</em><br>Jason R. Green
Under revision
</p>-->

<section class="publication-group">
  <h2 id="manuscripts">Manuscripts</h2>

  <article data-subjects="chemical-kinetics-and-reaction-networks stochastic-processes-and-thermodynamics">
    <header>
      <h3><em>Deterministic transient growth amplifies excess fluctuations in chemical Fokker-Planck dynamics</em></h3>
      <p>Shiqi Chen<sup>*</sup>, Tae Hyun Ueon<sup>*</sup>, Jason R. Green</p>
      <p>Submitted</p>
    </header>
    <p><sup>*</sup> These authors contributed equally.</p>
  </article>

  <article data-subjects="stochastic-processes-and-thermodynamics">
    <header>
      <h3><em>Entropy production bounds for linear Langevin dynamics with anisotropic diffusion</em></h3>
      <p>Shiqi Chen, Jason R. Green</p>
      <p>Under revision</p>
    </header>
  </article>

  <article data-subjects="chemical-kinetics-and-reaction-networks stochastic-processes-and-thermodynamics">
    {% assign manuscript = site.data.publication_citations.yadav2026hysteresis %}
    <header>
      <h3><em><a href="https://arxiv.org/abs/{{ manuscript.arxiv }}">{{ manuscript.title | escape }}</a></em></h3>
      <p>{{ manuscript.byline | escape }}</p>
      <p>{{ manuscript.status | escape }}</p>
    </header>
    <p>
      <a href="{{ manuscript.abstract_url | relative_url }}" aria-label="Abstract for {{ manuscript.title | escape }}">Abstract</a>&nbsp;·
      <a href="https://arxiv.org/abs/{{ manuscript.arxiv }}" target="_blank" rel="noopener">arXiv</a>
    </p>
  </article>

  <article data-subjects="stochastic-processes-and-thermodynamics">
    <header>
      <h3><em><a href="https://doi.org/10.48550/arXiv.2607.12093">Harvesting reshapes dynamical populations</a></em></h3>
      <p>R. K. Singh, Michael Assaf, Jason R. Green, Erez Aghion</p>
      <p>Submitted</p>
    </header>
    <p><a href="https://doi.org/10.48550/arXiv.2607.12093" target="_blank">arXiv</a></p>
  </article>

  <article data-subjects="self-assembly-and-materials">
    <header>
      <h3><em>Reciprocity-breaking via nanoscale surface asymmetries stabilizes metastable phases in metal particles</em></h3>
      <p>Andrew Martin, Jason R. Green, Martin M. Thuo</p>
      <p>Submitted</p>
    </header>
  </article>

  <article data-subjects="thermodynamic-speed-limits inference-and-model-selection">
    <header>
      <h3><em>Thermodynamic speed limits from the regression of information</em></h3>
      <p>Schuyler B. Nicholson, Jason R. Green</p>
      <p>Under revision</p>
    </header>
    <p><a href="https://arxiv.org/abs/2105.01588" target="_blank">arXiv</a></p>
{% details Summary %}
We show how thermodynamic uncertainty relations and speed limits on nonequilibrium processes derive from linear regression. Using optimal linear models, we show that physical observables give predictions of the equation of motion on statistical manifolds.
{% enddetails %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2026">2026</h2>

  <article data-subjects="inference-and-model-selection thermodynamic-speed-limits">
    {% include publication_header.liquid key="chen2026violation" %}
    {% include publication_links.liquid key="chen2026violation" %}
  </article>

  <article data-subjects="self-assembly-and-materials">
    {% include publication_header.liquid key="zeinalvand2026nanoscale" %}
    {% include publication_links.liquid key="zeinalvand2026nanoscale" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="das2026volume" %}
    {% include publication_links.liquid key="das2026volume" %}
  </article>

  <article data-subjects="self-assembly-and-materials chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="ueon2026fluctuations" %}
    {% include publication_links.liquid key="ueon2026fluctuations" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2025">2025</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="sahbani2025contraction" %}
    {% include publication_links.liquid key="sahbani2025contraction" %}
  </article>

  <article data-subjects="self-assembly-and-materials thermodynamic-speed-limits">
    {% include publication_header.liquid key="martin2025kauzmann" %}
    {% include publication_links.liquid key="martin2025kauzmann" %}
  </article>

  <article data-subjects="inference-and-model-selection thermodynamic-speed-limits">
    {% include publication_header.liquid key="ghosal2025dissipation" %}
    {% include publication_links.liquid key="ghosal2025dissipation" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems thermodynamic-speed-limits">
    {% include publication_header.liquid key="das2025spectral" %}
    {% include publication_links.liquid key="das2025spectral" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2024">2024</h2>

  <article data-subjects="thermodynamic-speed-limits chaos-and-dynamical-systems">
    {% include publication_header.liquid key="das2024maximum" %}
    {% include publication_links.liquid key="das2024maximum" %}
  </article>

  <article data-subjects="self-assembly-and-materials chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="gibson2024observing" %}
    {% include publication_links.liquid key="gibson2024observing" %}
  </article>

  <article data-subjects="self-assembly-and-materials chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="hurst2024cryoem" %}
    {% include publication_links.liquid key="hurst2024cryoem" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2023">2023</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="sahbani2023fisher" %}
    {% include publication_links.liquid key="sahbani2023fisher" %}
  </article>

  <article data-subjects="chemical-kinetics-and-reaction-networks chaos-and-dynamical-systems">
    {% include publication_header.liquid key="nicolaou2023multistability" %}
    {% include publication_links.liquid key="nicolaou2023multistability" %}
  </article>

  <article data-subjects="thermodynamic-speed-limits stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="aghion2023timescales" %}
    {% include publication_links.liquid key="aghion2023timescales" %}
  </article>

  <article data-subjects="thermodynamic-speed-limits stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="aghion2023mechanical" %}
    {% include publication_links.liquid key="aghion2023mechanical" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems thermodynamic-speed-limits">
    {% include publication_header.liquid key="das2023chaos" %}
    {% include publication_links.liquid key="das2023chaos" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2022">2022</h2>

  <article data-subjects="stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="bone2022optimizing" %}
    {% include publication_links.liquid key="bone2022optimizing" %}
  </article>

  <article data-subjects="stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="bone2022paths" %}
    {% include publication_links.liquid key="bone2022paths" %}
  </article>

  <article data-subjects="chemical-kinetics-and-reaction-networks stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="mondal2022scaling" %}
    {% include publication_links.liquid key="mondal2022scaling" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="das2022density" %}
    {% include publication_links.liquid key="das2022density" %}
  </article>

  <article data-subjects="thermodynamic-speed-limits">
    {% include publication_header.liquid key="garciapintos2022unifying" %}
    {% include publication_links.liquid key="garciapintos2022unifying" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2020">2020</h2>

  <article data-subjects="chemical-kinetics-and-reaction-networks combustion">
    {% include publication_header.liquid key="nicolaou2020nonnormality" %}
    {% include publication_links.liquid key="nicolaou2020nonnormality" %}
  </article>

  <article data-subjects="thermodynamic-speed-limits stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="nicholson2020uncertainty" %}
    {% include publication_links.liquid key="nicholson2020uncertainty" %}
  </article>

  <article data-subjects="combustion">
    {% include publication_header.liquid key="bertels2020reaxff" %}
    {% include publication_links.liquid key="bertels2020reaxff" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2019">2019</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="das2019critical" %}
    {% include publication_links.liquid key="das2019critical" %}
    <!-- It is well known that cooling a fluid to its liquid-vapor critical point will cause a striking transformation -- the fluid will suddenly appear cloudy. But, what happens to the degree of chaos in the molecular motion as the fluid approaches the critical point and begins to practice splitting into liquid and gas? -->
  </article>

  <article data-subjects="self-assembly-and-materials stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="nicholson2019transient" %}
    {% include publication_links.liquid key="nicholson2019transient" %}
    <p><strong><em>Invited submission to the "Deciphering Molecular Complexity in Dynamics and Kinetics - From the Single Molecule to the Single Cell Level" </em></strong><a href="https://pubs.acs.org/page/jpcbfk/vsi/molecular-complexity" target="_blank">issue</a></p>
  </article>
</section>

<section class="publication-group">
  <h2 id="2018">2018</h2>

  <article data-subjects="thermodynamic-speed-limits stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="nicholson2018geometry" %}
    {% include publication_links.liquid key="nicholson2018geometry" %}
  </article>

  <article data-subjects="combustion chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="newcomb2018explosion" %}
    {% include publication_links.liquid key="newcomb2018explosion" %}
    <p><strong><em>Selected as a 2018 PCCP HOT Article.</em></strong></p>
  </article>

  <article data-subjects="stochastic-processes-and-thermodynamics">
    {% include publication_header.liquid key="nicholson2018entrance" %}
    {% include publication_links.liquid key="nicholson2018entrance" %}
  </article>

  <article data-subjects="combustion inference-and-model-selection">
    {% include publication_header.liquid key="nicholson2018sequences" %}
    {% include publication_links.liquid key="nicholson2018sequences" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2017">2017</h2>

  <article data-subjects="chemical-kinetics-and-reaction-networks ion-chemistry-and-mass-spectrometry">
    {% include publication_header.liquid key="alaghemandi2017nonexponential" %}
    {% include publication_links.liquid key="alaghemandi2017nonexponential" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="das2017averaging" %}
    {% include publication_links.liquid key="das2017averaging" %}
    <p><strong><em>Featured on </em></strong><a href="https://web.archive.org/web/20171024185725/http://physicsbuzz.physicscentral.com:80/2017/10/quantifying-chaos-to-understand-liquids.html" target="_blank"><strong><em>Physics Buzz</em></strong></a></p>
  </article>

  <article data-subjects="combustion chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="newcomb2017coexistence" %}
    {% include publication_links.liquid key="newcomb2017coexistence" %}
  </article>

  <article data-subjects="combustion chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="alaghemandi2017ignition" %}
    {% include publication_links.liquid key="alaghemandi2017ignition" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="das2017extensivity" %}
    {% include publication_links.liquid key="das2017extensivity" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2016">2016</h2>

  <article data-subjects="inference-and-model-selection combustion">
    {% include publication_header.liquid key="nicholson2016mechanisms" %}
    {% include publication_links.liquid key="nicholson2016mechanisms" %}
  </article>

  <article data-subjects="combustion chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="alaghemandi2016reactive" %}
    {% include publication_links.liquid key="alaghemandi2016reactive" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2015">2015</h2>

  <article data-subjects="chemical-kinetics-and-reaction-networks inference-and-model-selection">
    {% include publication_header.liquid key="nichols2015order" %}
    {% include publication_links.liquid key="nichols2015order" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2014">2014</h2>

  <article data-subjects="chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="flynn2014disorder" %}
    {% include publication_links.liquid key="flynn2014disorder" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2013">2013</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="green2013relationship" %}
    {% include publication_links.liquid key="green2013relationship" %}
  </article>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="costa2013extending" %}
    {% include publication_links.liquid key="costa2013extending" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2012">2012</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="green2012chaotic" %}
    {% include publication_links.liquid key="green2012chaotic" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2011">2011</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="green2011motion" %}
    {% include publication_links.liquid key="green2011motion" %}
  </article>

  <article data-subjects="ion-chemistry-and-mass-spectrometry">
    {% include publication_header.liquid key="green2011bowls" %}
    {% include publication_links.liquid key="green2011bowls" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2009">2009</h2>

  <article data-subjects="chaos-and-dynamical-systems">
    {% include publication_header.liquid key="green2009vectors" %}
    {% include publication_links.liquid key="green2009vectors" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2005">2005</h2>

  <article data-subjects="ion-chemistry-and-mass-spectrometry">
    {% include publication_header.liquid key="gologan2005ions" %}
    {% include publication_links.liquid key="gologan2005ions" %}
  </article>

  <article data-subjects="ion-chemistry-and-mass-spectrometry chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="green2005correction" %}
    {% include publication_links.liquid key="green2005correction" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2004">2004</h2>

  <article data-subjects="ion-chemistry-and-mass-spectrometry chemical-kinetics-and-reaction-networks">
    {% include publication_header.liquid key="green2004inverse" %}
    {% include publication_links.liquid key="green2004inverse" %}
  </article>

  <article data-subjects="ion-chemistry-and-mass-spectrometry">
    {% include publication_header.liquid key="cooks2004collisions" %}
    {% include publication_links.liquid key="cooks2004collisions" %}
  </article>
</section>
