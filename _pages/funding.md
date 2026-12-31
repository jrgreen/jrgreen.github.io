---
layout: page
permalink: /funding/
title: Funding
meta_description: Research funding and sponsorship supporting the Green Research Group at UMass Boston.
nav: true
nav_order: 4
_styles: |
  .post-title { font-weight: 400; }
  .funding {
    --detail-color: var(--global-text-color-light);
    --rule-color: var(--global-divider-color);
    font-size: 1.125rem;
    font-weight: 400;
  }
  .funding section {
    display: grid;
    grid-template-columns: 5.5rem minmax(0, 1fr);
    column-gap: 1.5rem;
    align-items: center;
  }
  .funding section + section {
    border-top: 1px solid var(--rule-color);
    margin-top: 1.6rem;
    padding-top: 1.6rem;
  }
  .funding img { display: block; margin-inline: auto; max-width: 100%; height: auto; }
  .funding header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .15rem 1rem;
  }
  .funding h2 { margin: 0; font-size: 1.45rem; font-weight: 600; line-height: 1.25; }
  .funding .years { color: var(--detail-color); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .funding p { margin: .35rem 0 0; color: var(--detail-color); text-wrap: pretty; }
  .funding a { text-decoration: underline; text-underline-offset: .15em; }
  .funding a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
  .funding .sponsor { align-items: start; }
  .funding .sponsor > a { justify-self: center; margin-top: .2rem; }
  .funding .sponsor h2 { font-size: 1.35rem; }

  @media (max-width: 730px) {
    .post-title { font-size: 2.1rem; }
    .funding { font-size: 1.0625rem; }
    .funding section, .funding .sponsor {
      grid-template-columns: 3.75rem minmax(0, 1fr);
      gap: .75rem 1rem;
      align-items: center;
    }
    .funding section + section { margin-top: 1.35rem; padding-top: 1.35rem; }
    .funding section > div { display: contents; }
    .funding section:first-child img { width: 86%; }
    .funding .sponsor > a { width: 80%; margin: 0; }
    .funding header { flex-direction: column; }
    .funding h2, .funding .sponsor h2 { font-size: 1.25rem; }
    .funding p { grid-column: 1 / -1; margin: 0; }
    .funding p + p { margin-top: -.3rem; }
  }
---

<div class="funding">
  <section>
    {%
      include figure.liquid picture_only=true path="assets/img/DOE_Logo_Color-Seal_White-Text_2893x719.png"
      width="76" height="75" sizes="(max-width: 730px) 52px, 76px" loading="eager" alt=""
    %}
    <div>
      <header>
        <h2>Department of Energy</h2>
        <span class="years">2023–2026</span>
      </header>
      <p>Office of Basic Energy Sciences<br>Biomolecular Materials Program</p>
    </div>
  </section>

  <section>
    {%
      include figure.liquid picture_only=true path="assets/img/NSF_Official_logo_High_Res_1200ppi.png"
      width="88" height="88" sizes="(max-width: 730px) 60px, 88px" loading="eager" alt=""
    %}
    <div>
      <header>
        <h2>National Science Foundation</h2>
        <span class="years">2021–2024</span>
      </header>
      <p>Dynamics, Control and Systems Diagnostics</p>
    </div>
  </section>

  <section class="sponsor">
    <a href="https://zulip.com/">
      <img src="../assets/img/zulip-icon-circle.svg" width="60" height="60" alt="Zulip homepage">
    </a>
    <div>
      <h2>Zulip</h2>
      <p><a href="https://zulip.com/">Zulip</a> is an organized team chat app designed for efficient communication.</p>
      <p>We thank Zulip for providing our group with free Cloud Standard hosting.</p>
    </div>
  </section>
</div>
