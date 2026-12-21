---
layout: page
permalink: /publications/
title: Publications
meta_description: Research publications from the Green Research Group at the University of Massachusetts Boston.
nav: true
nav_order: 2

_styles: |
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

  <article>
    <header>
      <h3><em>Deterministic transient growth amplifies excess fluctuations in chemical Fokker-Planck dynamics</em></h3>
      <p>Shiqi Chen<sup>*</sup>, Tae Hyun Ueon<sup>*</sup>, Jason R. Green</p>
      <p>Submitted</p>
    </header>
    <p><sup>*</sup> These authors contributed equally.</p>
  </article>

  <article>
    <header>
      <h3><em>Entropy production bounds for linear Langevin dynamics with anisotropic diffusion</em></h3>
      <p>Shiqi Chen, Jason R. Green</p>
      <p>Under revision</p>
    </header>
  </article>

  <article>
    <header>
      <h3><em><a href="https://arxiv.org/abs/2607.24163">Dynamic hysteresis in an autocatalytic reaction network</a></em></h3>
      <p>Sheela Yadav, Jason R. Green, Moupriya Das</p>
      <p>Submitted</p>
    </header>
    <p><a href="https://arxiv.org/abs/2607.24163" target="_blank">arXiv</a></p>
  </article>

  <article>
    <header>
      <h3><em><a href="https://doi.org/10.48550/arXiv.2607.12093">Harvesting reshapes dynamical populations</a></em></h3>
      <p>R. K. Singh, Michael Assaf, Jason R. Green, Erez Aghion</p>
      <p>Submitted</p>
    </header>
    <p><a href="https://doi.org/10.48550/arXiv.2607.12093" target="_blank">arXiv</a></p>
  </article>

  <article>
    <header>
      <h3><em>Reciprocity-breaking via nanoscale surface asymmetries stabilizes metastable phases in metal particles</em></h3>
      <p>Andrew Martin, Jason R. Green, Martin M. Thuo</p>
      <p>Submitted</p>
    </header>
  </article>

  <article>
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

  <article>
    <header>
      <h3><a href="https://doi.org/10.1088/2632-2153/ae6eb8">Violation of thermodynamic speed limits as a criterion for physical model selection</a></h3>
      <p>Shiqi Chen, Jason R. Green</p>
      <p><em>Mach. Learn.: Sci. Technol.</em> <strong>2026</strong> 7 (3) 035035</p>
    </header>
    {% include publication_links.liquid key="chen2026violation" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1021/jacs.6c00997">Nanoscale interfacial organization governs maturation and collapse in passive versus active condensates</a></h3>
      <p>Lilian Zeinalvand, Dipankar Barpuzary, Tae Hyun Ueon, Walter B. Lai, Yuanming Song, Zhaoxu Li, Rakia Dhaoui, Nehal S. Idris, Karthik Reddy Peddireddy, Rae M. Robertson-Anderson, Douglas J. Tobias, Zhibin Guan, Jason R. Green, Joseph P. Patterson</p>
      <p><em>J. Am. Chem. Soc.</em> <strong>2026</strong> 148 (17) p. 17967-17976</p>
    </header>
    {% include publication_links.liquid key="zeinalvand2026nanoscale" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1063/5.0311056">Phase space volume preserving dynamics for deterministic dynamical systems</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>Chaos</em> <strong>2026</strong> 36 (4) 043120</p>
    </header>
    {% include publication_links.liquid key="das2026volume" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1073/pnas.2531136123">Transiently amplified fluctuations assemble dissipative materials</a></h3>
      <p>Tae Hyun Ueon, Joseph P. Patterson, Jason R. Green</p>
      <p><em>Proc. Natl. Acad. Sci. USA</em> <strong>2026</strong> 123 (12) e2531136123</p>
    </header>
    {% include publication_links.liquid key="ueon2026fluctuations" %}
{% details Summary %}
Materials that assemble through chemical reactions are often designed with the expectation that fluctuations and inhomogeneities will relax toward a steady state, reflecting the equilibrium intuition commonly associated with Le Chatelier's principle. Here, we show that dissipative chemical networks can instead transiently amplify small concentration fluctuations, spontaneously producing more assembled material than expected from steady-state behavior. This nonequilibrium phenomenon of transient growth lies outside the regime of formal equilibrium thermodynamics and is governed by a precise mathematical condition derived from the linearized dynamics. Our results provide a theoretical foundation for engineering responsive, energy-efficient, and selective soft materials, with implications for synthetic active matter, stimuli-responsive systems, and chemically driven networks that emulate biological adaptability.
{% enddetails %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2025">2025</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1103/PhysRevE.111.054130">Phase space contraction rate for classical mixed states</a></h3>
      <p>Mohamed Sahbani, Swetamber Das, Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2025</strong> 111 (5) 054130</p>
    </header>
    {% include publication_links.liquid key="sahbani2025contraction" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1002/anie.202502197">Avoiding the Kauzmann paradox via interface-driven divergence in states</a></h3>
      <p>Andrew Martin, Jason R. Green, Martin M. Thuo</p>
      <p><em>Angew. Chem. Int. Ed.</em> <strong>2025</strong>, 64 (23), e202502197</p>
    </header>
    {% include publication_links.liquid key="martin2025kauzmann" %}
    <p><a href="https://doi.org/10.1002/anie.202509577">Inside Front Cover</a></p>
{% details Summary %}
Complexity in surfaces due to compositional self-organization generates a thermodynamic stress tensor that stretches the phase landscape, realizing previously inaccessible relaxation pathways. This surface driven control over thermodynamic speed limit and momentum creates a potential resolution for the Kauzmann paradox through divergence in entropy. More information can be found in the Research article by Martin Thuo, Andrew Martin, and Jason R. Green (e202502197).
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1103/PhysRevResearch.7.L012078">Dissipation rates from experimental uncertainty</a></h3>
      <p>Aishani Ghosal, Jason R. Green</p>
      <p><em>Phys. Rev. Res. (Letter)</em> <strong>2025</strong> 7 (1) L012078</p>
    </header>
    {% include publication_links.liquid key="ghosal2025dissipation" %}
{% details Summary %}
Reparameterizing the speed limit set by the Fisher information, we show how to infer dissipation rates from directly observable quantities without an analytically solvable model or full time-dependent probability distribution.
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1088/1751-8121/ad8f06">Spectral bounds on the entropy flow rate and Lyapunov exponents in differentiable dynamical systems</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>J. Phys. A: Math. Theor.</em> <strong>2025</strong> 58 (3) 035003</p>
    </header>
    {% include publication_links.liquid key="das2025spectral" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2024">2024</h2>

  <article>
    <header>
      <h3><a href="https://journals.aps.org/pre/abstract/10.1103/PhysRevE.109.L052104">Maximum speed of dissipation</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>Phys. Rev. E (Letter)</em> <strong>2024</strong> 109 (5) L052104</p>
    </header>
    {% include publication_links.liquid key="das2024maximum" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1021/acsnano.4c01524">Observing the dynamics of an electrochemically driven active material with liquid electron microscopy</a></h3>
      <p>Wyeth S. Gibson, Justin T. Mulvey, Swetamber Das, Serxho Selmani, Jovany G. Merham, Alexander M. Rakowski, Eric Schwartz, Allon I. Hochbaum, Zhibin Guan, Jason R. Green, Joseph P. Patterson</p>
      <p><em>ACS Nano</em> <strong>2024</strong> 18 (18) p. 11898–11909</p>
    </header>
    {% include publication_links.liquid key="gibson2024observing" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1039/D3SC05790A" target="_blank">CryoEM reveals the complex self-assembly of a chemically driven disulfide hydrogel</a></h3>
      <p>Paul Joshua Hurst, Justin T. Mulvey, Rebecca A. Bone, Serxho Selmani, Redford F. Hudson, Zhibin Guan, Jason R. Green, Joseph P. Patterson</p>
      <p><em>Chemical Science</em> <strong>2024</strong> 15 (3), p. 1106-1116</p>
    </header>
    {% include publication_links.liquid key="hurst2024cryoem" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2023">2023</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1063/5.0165484" target="_blank">Classical Fisher information for differentiable dynamical systems</a></h3>
      <p>Mohamed Sahbani, Swetamber Das, Jason R. Green</p>
      <p><em>Chaos</em> <strong>2023</strong> 33 (10) 103139</p>
    </header>
    {% include publication_links.liquid key="sahbani2023fisher" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1063/5.0142589" target="_blank">Prevalence of multistability and nonstationarity in driven chemical networks</a></h3>
      <p>Zachary G. Nicolaou, Schuyler B. Nicholson, Adilson E. Motter, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2023</strong> 158 (22) 225101</p>
    </header>
    {% include publication_links.liquid key="nicolaou2023multistability" %}
{% details Summary %}
Numerous biological and artificial processes exploit multistability and nonstationarity in networks of chemical reactions to achieve important functions. While thermodynamic driving and autocatalysis are known to give rise to such complex chemical behaviors in specific systems, it is unclear how general these mechanisms are in more generic chemical networks. Synthesizing knowledge from systems chemistry, network theory, and dynamical systems, we characterize general conditions leading to complexity in driven chemical networks. Our results will enable the design of synthetic chemical reactions and may provide insights into the origins of life.
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1515/jnet-2022-0104" target="_blank">Relations between timescales of stochastic thermodynamic observables</a></h3>
      <p>Erez Aghion, Jason R. Green</p>
      <p><em>J. Non-Equilib. Thermodyn.</em> <strong>2023</strong> 48 (4) p. 417-432</p>
    </header>
    {% include publication_links.liquid key="aghion2023timescales" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1088/1751-8121/acb5d6" target="_blank">Thermodynamic speed limits for mechanical work</a></h3>
      <p>Erez Aghion, Jason R. Green</p>
      <p><em>J. Phys. A: Math. Theor.</em> <em>(Letter) </em><strong>2023</strong> 56 (5) 05LT01</p>
    </header>
    {% include publication_links.liquid key="aghion2023mechanical" %}
  </article>

  <article>
    <header>
      <h3><a href="https://link.aps.org/doi/10.1103/PhysRevResearch.5.L012016" target="_blank">Speed limits on deterministic chaos and dissipation</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>Phys. Rev. Res. (Letter)</em> <strong>2023</strong> 5 (1) L012016</p>
    </header>
    {% include publication_links.liquid key="das2023chaos" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2022">2022</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1063/5.0125479" target="_blank">Optimizing dynamical functions for speed with stochastic paths</a></h3>
      <p>Rebecca A. Bone, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2022</strong> 157 (22) 224101</p>
    </header>
    {% include publication_links.liquid key="bone2022optimizing" %}
    <p><a href="https://doi.org/10.5281/zenodo.6823319">Supporting code: <img src="https://zenodo.org/badge/DOI/10.5281/zenodo.6823319.svg" alt="DOI 10.5281/zenodo.6823319"></a></p>
  </article>

  <article>
    <header>
      <h3><a href="https://journals.aps.org/pre/abstract/10.1103/PhysRevE.106.054151" target="_blank">Stochastic paths controlling speed and dissipation</a></h3>
      <p>Rebecca A. Bone, Daniel J. Sharpe, David J. Wales, Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2022</strong> 106 (5) 054151</p>
    </header>
    {% include publication_links.liquid key="bone2022paths" %}
    <p><a href="https://doi.org/10.5281/zenodo.6823402">Supporting code: <img src="https://zenodo.org/badge/DOI/10.5281/zenodo.6823402.svg" alt="DOI 10.5281/zenodo.6823402"></a></p>
{% details Summary %}
Thermodynamic intuition suggests that fast, irreversible processes will dissipate more energy and entropy than slow, quasistatic processes connecting the same initial and final states. Here, we show that this intuition does not necessarily hold for stochastic processes when there are strong nonequilibrium currents.
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1063/5.0106714" target="_blank">Dynamic scaling of stochastic thermodynamic observables for chemical reactions at and away from equilibrium</a></h3>
      <p>Shrabani Mondal, Jonah S. Greenberg, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2022</strong> 157 (19) 194105</p>
    </header>
    {% include publication_links.liquid key="mondal2022scaling" %}
  </article>

  <article>
    <header>
      <h3><a href="https://link.aps.org/doi/10.1103/PhysRevE.106.054135" target="_blank">Density matrix formulation of dynamical systems</a></h3>
      <p>Swetamber Das, Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2022</strong> 106 (5) 054135</p>
    </header>
    {% include publication_links.liquid key="das2022density" %}
{% details Summary %}
We derive a theory for any classical dynamical system that is analogous to the density matrix formulation of quantum mechanics. Defining states in terms of a classical density matrix leads to generalizations of Liouville's theorem and Liouville's equation, establishing an alternative computationally-tractable foundation for nonequilibrium statistical mechanics.
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://journals.aps.org/prx/abstract/10.1103/PhysRevX.12.011038">Unifying quantum and classical speed limits on observables</a></h3>
      <p>Luis Pedro García-Pintos, Schuyler B. Nicholson, Jason R. Green, Adolfo del Campo, Alexey V. Gorshkov</p>
      <p><em>Phys. Rev. X</em> <strong>2022</strong> 12 (1) 011038</p>
    </header>
    {% include publication_links.liquid key="garciapintos2022unifying" %}
{% details Summary %}
We derive a bound on the speed with which observables of open quantum systems evolve. It divides into Mandelstam and Tamm's original time-energy uncertainty relation and a time-information uncertainty relation recently derived for classical systems, generalizing both to open quantum systems.
{% enddetails %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2020">2020</h2>

  <article>
    <header>
      <h3><a href="https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.2.043059" target="_blank">Non-normality and non-monotonic dynamics in complex reaction networks</a></h3>
      <p>Zachary G. Nicolaou, Takashi Nishikawa, Schuyler B. Nicholson, Jason R. Green, Adilson E. Motter</p>
      <p><em>Phys. Rev. Res.</em> <strong>2020</strong> 2 (4) 043059</p>
    </header>
    {% include publication_links.liquid key="nicolaou2020nonnormality" %}
  </article>

  <article>
    <header>
      <h3><a href="https://www.nature.com/articles/s41567-020-0981-y" target="_blank">Time-information uncertainty relations in thermodynamics</a></h3>
      <p>Schuyler B. Nicholson, Luis Pedro García-Pintos, Adolfo del Campo, Jason R. Green</p>
      <p><em>Nat. Phys. </em><strong>2020</strong> 16 (12) p. 1211-1215</p>
    </header>
    {% include publication_links.liquid key="nicholson2020uncertainty" %}
{% details Summary %}
Editor summary: “A time–information uncertainty relation in thermodynamics has been derived, analogous to the time-energy uncertainty relation in quantum mechanics, imposing limits on the speed of energy and entropy exchange between a system and external reservoirs."
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://pubs.acs.org/doi/10.1021/acs.jpca.0c02734">Benchmarking the performance of the ReaxFF reactive force field on hydrogen combustion systems</a></h3>
      <p>Luke W. Bertels, Lucas B. Newcomb, Mohammad Alaghemandi, Jason R. Green, Martin Head-Gordon</p>
      <p><em>J. Phys. Chem. A</em> <strong>2020</strong> 124 (27) p.5631–5645</p>
    </header>
    {% include publication_links.liquid key="bertels2020reaxff" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2019">2019</h2>

  <article>
    <header>
      <h3><a href="https://www.nature.com/articles/s41467-019-10040-3" target="_blank">Critical fluctuations and slowing down of chaos</a></h3>
      <p>Moupriya Das, Jason R. Green</p>
      <p><em>Nat. Commun.</em> <strong>2019</strong> 10 (1) 2155</p>
    </header>
    {% include publication_links.liquid key="das2019critical" %}
    <!-- It is well known that cooling a fluid to its liquid-vapor critical point will cause a striking transformation -- the fluid will suddenly appear cloudy. But, what happens to the degree of chaos in the molecular motion as the fluid approaches the critical point and begins to practice splitting into liquid and gas? -->
{% details Editor Summary %}
"It is well known that fluids become opaque at the liquid-vapor critical point, but a description of the underlying mechanical instability is still missing. Das and Green leverage nonlinear dynamics to quantify the role of chaos in the emergence of this critical phenomenon."
{% enddetails %}
{% details Summary %}
In chemistry and physics, it is well known that cooling a fluid to its liquid-vapor critical point will cause a striking transformation called critical opalescence -- at this special set of conditions, the fluid suddenly appears cloudy. The hard-earned explanation for this phenomenon is that as it is cooled, the fluid practices splitting into liquid and gas by forming regions of low and high density. Fluctuations and correlations in these regions grow precipitously to macroscopic length scales and scatter light, making the fluid appear opaque. This statistical description has sufficed for towering advances in statistical physics including universal scaling laws and the powerful theoretical machinery of the renormalization group (for which K. Wilson was awarded the Nobel Prize in 1982). Less understood, however, is what impact this critical phenomenon has on the motion of individual molecules. Missing is a complete understanding of the mechanical instability driving the anomalous statistical features of this singular state. That is, we do not currently have an understanding worthy of Gibbs' name for this program -- statistical mechanics. Using theory and computer simulations, we have shed new light on this problem. We have shown that the degree of chaos in the molecular motion is suppressed as the fluid approaches the critical point and begins to practice splitting into liquid and gas.
{% enddetails %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1021/acs.jpcb.9b02811" target="_blank">Typical stochastic paths in the transient assembly of fibrous materials</a></h3>
      <p>Schuyler B. Nicholson, Rebecca A. Bone, Jason R. Green</p>
      <p><em>J. Phys. Chem. B</em> <strong>2019</strong> 123 (22) p. 4792-4802</p>
    </header>
    {% include publication_links.liquid key="nicholson2019transient" %}
    <p><strong><em>Invited submission to the "Deciphering Molecular Complexity in Dynamics and Kinetics - From the Single Molecule to the Single Cell Level" </em></strong><a href="https://pubs.acs.org/page/jpcbfk/vsi/molecular-complexity" target="_blank">issue</a></p>
  </article>
</section>

<section class="publication-group">
  <h2 id="2018">2018</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1103/PhysRevE.98.032106" target="_blank">Nonequilibrium uncertainty principle from information geometry</a></h3>
      <p>Schuyler B. Nicholson, Adolfo del Campo, Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2018</strong> 98 (3) 032106</p>
    </header>
    {% include publication_links.liquid key="nicholson2018geometry" %}
  </article>

  <article>
    <header>
      <h3><a href="http://pubs.rsc.org/en/content/articlelanding/2018/cp/c8cp00905h#!divAbstract" target="_blank">Explosion limits of hydrogen-oxygen mixtures from nonequilibrium critical points</a></h3>
      <p>Lucas B. Newcomb, Michael E. Marucci, Jason R. Green</p>
      <p><em>Phys. Chem. Chem. Phys.</em> <strong>2018</strong> 20 (23) p. 15746-15752</p>
    </header>
    {% include publication_links.liquid key="newcomb2018explosion" %}
    <p><strong><em>Selected as a 2018 PCCP HOT Article.</em></strong></p>
  </article>

  <article>
    <header>
      <h3><a href="https://link.aps.org/doi/10.1103/PhysRevE.97.012146" target="_blank">Entrance and escape dynamics for the typical set</a></h3>
      <p>Schuyler B. Nicholson, Jonah S. Greenberg, and Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2018</strong> 97 (1) 012146</p>
    </header>
    {% include publication_links.liquid key="nicholson2018entrance" %}
  </article>

  <article>
    <header>
      <h3><a href="http://scitation.aip.org/content/aip/journal/jcp/148/4/10.1063/1.5012760" target="_blank">Effects of temperature and mass conservation on the typical chemical sequences of hydrogen oxidation</a></h3>
      <p>Schuyler B. Nicholson, Mohammad Alaghemandi, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2018</strong> 148 (4) 044102</p>
    </header>
    {% include publication_links.liquid key="nicholson2018sequences" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2017">2017</h2>

  <article>
    <header>
      <h3><a href="http://dx.doi.org/10.1039/C7CP04572G" target="_blank">Nonexponential kinetics of ion pair dissociation in electrofreezing water</a></h3>
      <p>Mohammad Alaghemandi, Volkmar Koller, and Jason R. Green</p>
      <p><em>Phys. Chem. Chem. Phys.</em> <strong>2017</strong> 19 (38) p. 26396-26402</p>
    </header>
    {% include publication_links.liquid key="alaghemandi2017nonexponential" %}
  </article>

  <article>
    <header>
      <h3><a href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.119.115502" target="_blank">Self-averaging fluctuations in the chaoticity of simple fluids</a></h3>
      <p>Moupriya Das, Jason R. Green</p>
      <p><em>Phys. Rev. Lett.</em> <strong>2017</strong> 119 (11), 115502</p>
    </header>
    {% include publication_links.liquid key="das2017averaging" %}
    <p><strong><em>Featured on </em></strong><a href="http://physicsbuzz.physicscentral.com/2017/10/quantifying-chaos-to-understand-liquids.html" target="_blank"><strong><em>Physics Buzz</em></strong></a></p>
  </article>

  <article>
    <header>
      <h3><a href="http://aip.scitation.org/doi/full/10.1063/1.4994265" target="_blank">Nonequilibrium phase coexistence and criticality near the second explosion limit of hydrogen combustion</a></h3>
      <p>Lucas B. Newcomb, Mohammad Alaghemandi, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2017</strong> 147 (3), 034108</p>
    </header>
    {% include publication_links.liquid key="newcomb2017coexistence" %}
  </article>

  <article>
    <header>
      <h3><a href="http://pubs.acs.org/doi/abs/10.1021/acs.jpca.7b00249" target="_blank">Ignition in an atomistic model of hydrogen oxidation</a></h3>
      <p>Mohammad Alaghemandi, Lucas B. Newcomb, Jason R. Green</p>
      <p><em>J. Phys. Chem. A</em> <strong>2017</strong> 121 (8) p. 1686-1692</p>
    </header>
    {% include publication_links.liquid key="alaghemandi2017ignition" %}
  </article>

  <article>
    <header>
      <h3><a href="http://link.aps.org/doi/10.1103/PhysRevE.95.022102" target="_blank">Extensivity and additivity of the Kolmogorov-Sinai entropy for simple fluids</a></h3>
      <p>Moupriya Das, Anthony B. Costa, Jason R. Green</p>
      <p><em>Phys. Rev. E</em> <strong>2017</strong> 95 (2) 022102</p>
    </header>
    {% include publication_links.liquid key="das2017extensivity" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2016">2016</h2>

  <article>
    <header>
      <h3><a href="http://scitation.aip.org/content/aip/journal/jcp/145/8/10.1063/1.4961485" target="_blank">Learning the mechanisms of chemical disequilibria</a></h3>
      <p>Schuyler B. Nicholson, Mohammad Alaghemandi, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2016</strong> 145 (8) 084112</p>
    </header>
    {% include publication_links.liquid key="nicholson2016mechanisms" %}
  </article>

  <article>
    <header>
      <h3><a href="http://pubs.rsc.org/en/content/articlelanding/2015/cp/c5cp05125h#!divAbstract" target="_blank">Reactive symbol sequences for a model of hydrogen combustion</a></h3>
      <p>Mohammad Alaghemandi, Jason R. Green</p>
      <p><em>Phys. Chem. Chem. Phys.</em> <strong>2016</strong> 18 (4), p. 2810-2817</p>
    </header>
    {% include publication_links.liquid key="alaghemandi2016reactive" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2015">2015</h2>

  <article>
    <header>
      <h3><a href="http://scitation.aip.org/content/aip/journal/jcp/142/6/10.1063/1.4907629" target="_blank">Order and disorder in irreversible decay processes</a></h3>
      <p>Jonathan W. Nichols, Shane W. Flynn, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2015</strong> 142 (6) 064113</p>
    </header>
    {% include publication_links.liquid key="nichols2015order" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2014">2014</h2>

  <article>
    <header>
      <h3><a href="http://scitation.aip.org/content/aip/journal/jcp/141/10/10.1063/1.4895514" target="_blank">Measuring disorder in irreversible decay processes</a></h3>
      <p>Shane W. Flynn, Helen C. Zhao, Jason R. Green</p>
      <p><em>J. Chem. Phys.</em> <strong>2014</strong> 141 (10) 104107</p>
    </header>
    {% include publication_links.liquid key="flynn2014disorder" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2013">2013</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1073/pnas.1312165110" target="_blank">Relationship between dynamical entropy and energy dissipation far from thermodynamic equilibrium</a></h3>
      <p>Jason R. Green, Anthony B. Costa, Bartosz A. Grzybowski, Igal Szleifer</p>
      <p><em>Proc. Natl. Acad. Sci. USA</em> <strong>2013</strong> 110 (41) p. 16339-16343</p>
    </header>
    {% include publication_links.liquid key="green2013relationship" %}
  </article>

  <article>
    <header>
      <h3><a href="http://dx.doi.org/10.1016/j.jcp.2013.03.051" target="_blank">Extending the length and time scales of Gram-Schmidt Lyapunov vector computations</a></h3>
      <p>Anthony B. Costa, Jason R. Green</p>
      <p><em>J. Comp. Phys.</em> <strong>2013</strong> 246 p. 113-122</p>
    </header>
    {% include publication_links.liquid key="costa2013extending" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2012">2012</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1080/00268976.2012.684894" target="_blank">Chaotic dynamics near steep transition states</a></h3>
      <p>Jason R. Green, Thomas S. Hofer, David J. Wales, R. Stephen Berry</p>
      <p><em>Mol. Phys.</em> <strong>2012</strong> 110 (15–16) p. 1839–1848</p>
    </header>
    {% include publication_links.liquid key="green2012chaotic" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2011">2011</h2>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1063/1.3658642" target="_blank">Characterizing molecular motion in H2O and H3O+ with dynamical instability statistics</a></h3>
      <p>Jason R. Green, Thomas S. Hofer, R. Stephen Berry, David J. Wales</p>
      <p><em>J. Chem. Phys.</em> <strong>2011</strong> 135 (18) 184307</p>
    </header>
    {% include publication_links.liquid key="green2011motion" %}
  </article>

  <article>
    <header>
      <h3><a href="http://pubs.acs.org/doi/abs/10.1021/jp111843r" target="_blank">When do molecular bowls encapsulate metal cations?</a></h3>
      <p>Jason R. Green, Robert C. Dunbar</p>
      <p><em>J. Phys. Chem. A</em> <strong>2011</strong> 115 (19) p. 4968-4975</p>
    </header>
    {% include publication_links.liquid key="green2011bowls" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2009">2009</h2>

  <article>
    <header>
      <h3><a href="http://link.aps.org/doi/10.1103/PhysRevE.80.066205" target="_blank">Space-time properties of Gram-Schmidt vectors in classical Hamiltonian evolution</a></h3>
      <p>Jason R. Green, Julius Jellinek, R. Stephen Berry</p>
      <p><em>Phys. Rev. E</em> <strong>2009</strong> 80 (6) 066205</p>
    </header>
    {% include publication_links.liquid key="green2009vectors" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2005">2005</h2>

  <article>
    <header>
      <h3><a href="http://pubs.rsc.org/en/Content/ArticleLanding/2005/CP/b418056a" target="_blank">Ion/surface reactions and ion soft-landing</a></h3>
      <p>Bogdan Gologan, Jason R. Green, Jormarie Alvarez, Julia Laskin, R. Graham Cooks</p>
      <p><em>Phys. Chem. Chem. Phys.</em> <strong>2005</strong> 7 p. 1490-1500</p>
    </header>
    {% include publication_links.liquid key="gologan2005ions" %}
  </article>

  <article>
    <header>
      <h3><a href="https://doi.org/10.1021/jp058296o" target="_blank">Correction to “Inverse heavy-atom kinetic isotope effects in chloroalkanes”</a></h3>
      <p>Jason R. Green, R. Graham Cooks</p>
      <p><em>J. Phys. Chem. A</em> <strong>2005</strong> 109 (49) p. 11338</p>
    </header>
    {% include publication_links.liquid key="green2005correction" %}
  </article>
</section>

<section class="publication-group">
  <h2 id="2004">2004</h2>

  <article>
    <header>
      <h3><a href="http://pubs.acs.org/doi/abs/10.1021/jp046228g" target="_blank">Inverse heavy-atom kinetic isotope effects in chloroalkanes</a></h3>
      <p>Jason R. Green, R. Graham Cooks</p>
      <p><em>J. Phys. Chem. A</em> <strong>2004</strong> 108 (46) p. 10039-10043</p>
    </header>
    {% include publication_links.liquid key="green2004inverse" %}
  </article>

  <article>
    <header>
      <h3><a href="http://dx.doi.org/10.1016/j.apsusc.2004.03.017" target="_blank">Collisions of organic ions at surfaces</a></h3>
      <p>R. Graham Cooks, Sung-Chan Jo, Jason R. Green</p>
      <p><em>Appl. Surf. Sci.</em> <strong>2004</strong> 231-232 p. 13-21</p>
    </header>
    {% include publication_links.liquid key="cooks2004collisions" %}
  </article>
</section>
