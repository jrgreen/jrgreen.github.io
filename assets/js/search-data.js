---
layout: null
sitemap: false
---
{% if site.search_enabled %}
// Jekyll renders this page after the collections. Every page therefore searches
// the same finished article text, including the movie titles and author bylines.
(() => {
  const menu = document.querySelector("ninja-keys");

  function social(id, title, url, description = "") {
    return {
      id: "socials-" + id,
      title,
      description,
      section: "Socials",
      handler: () => window.open(url, "_blank", "noopener"),
    };
  }

  const entries = [
    {% assign home = site.pages | where: 'permalink', '/' | first %}
    {% assign overview = site.pages | where: 'permalink', '/research/' | first %}
    {
      id: "nav-{{ home.title | slugify }}",
      title: {{ home.title | escape_once | jsonify }},
      section: "Navigation",
      url: {{ home.url | relative_url | jsonify }},
    },
    {% assign sorted_pages = site.pages | sort: 'nav_order' %}
    {% for p in sorted_pages %}
      {% if p.nav and p.autogen == null %}
        {% if p.dropdown %}
          {% for child in p.children %}
            {% unless child.title == 'divider' %}
              {
                id: "dropdown-{{ child.title | slugify }}",
                title: {{ child.title | escape_once | jsonify }},
                description: {{ child.description | strip_html | normalize_whitespace | jsonify }},
                section: "Dropdown",
                url: {{ child.permalink | default: child.url | relative_url | jsonify }},
              },
            {% endunless %}
          {% endfor %}
        {% else %}
          {
            id: "nav-{{ p.title | slugify }}",
            title: {{ p.title | escape_once | jsonify }},
            description: {{ p.description | strip_html | normalize_whitespace | jsonify }},
            section: "Navigation",
            url: {{ p.url | relative_url | jsonify }},
          },
        {% endif %}
      {% endif %}
    {% endfor %}
    {
      id: "nav-research-overview",
      title: {{ overview.title | escape_once | jsonify }},
      description: {{ overview.meta_description | jsonify }},
      section: "Navigation",
      url: {{ overview.url | relative_url | jsonify }},
    },
    {
      id: "nav-highlights",
      title: "Highlights archive",
      description: "Research highlights",
      section: "Navigation",
      url: {{ '/research-highlights/' | relative_url | jsonify }},
    },
    {
      id: "nav-news",
      title: "News archive",
      description: "Group announcements",
      section: "Navigation",
      url: {{ '/news/' | relative_url | jsonify }},
    },
    {% for theme in site.data.research_themes %}
      {
        id: "research-{{ theme[0] }}",
        title: {{ theme[1].title | escape_once | jsonify }},
        section: "Research themes",
        parent: "nav-research",
        url: {{ overview.url | relative_url | append: '#' | append: theme[1].anchor | jsonify }},
      },
    {% endfor %}
    {% for post in site.posts %}
      {
        id: "post-{{ post.title | slugify }}",
        title: {{ post.title | escape_once | jsonify }},
        description: {{ post.description | strip_html | normalize_whitespace | jsonify }},
        section: "Posts",
        {% if post.redirect contains '://' %}
          handler: () => window.open({{ post.redirect | jsonify }}, "_blank", "noopener"),
        {% else %}
          url: {{ post.redirect | default: post.url | relative_url | jsonify }},
        {% endif %}
      },
    {% endfor %}
    {% for item in site.news %}
      {
        id: {{ item.url | slugify | jsonify }},
        title: {{ item.meta_title | default: item.title | escape_once | jsonify }},
        description: {{ item.content | strip_html | replace: '&nbsp;', ' ' | normalize_whitespace | jsonify }},
        section: "{% if item.research_highlight %}Research highlights{% else %}News{% endif %}",
        url: {{ item.url | relative_url | jsonify }},
      },
    {% endfor %}
    {% for project in site.projects %}
      {% assign theme = site.data.research_themes[project.area] %}
      {
        id: "projects-{{ project.title | slugify }}",
        title: {{ project.title | escape_once | jsonify }},
        description: [
          "Research projects",
          {{ theme.title | jsonify }},
          {{ project.description | jsonify }},
          {{ project.caption | jsonify }},
          {{ project.content | strip_html | normalize_whitespace | jsonify }},
        ].join(" "),
        section: "Projects",
        url: {{ project.url | relative_url | jsonify }},
      },
    {% endfor %}
    {% if site.socials_in_search %}
      {% if site.email %}
        social("email", "Send email", {{ site.email | encode_email | prepend: 'mailto:' | jsonify }}),
      {% endif %}
      {% if site.telegram_username %}
        social("telegram", "Telegram", {{ site.telegram_username | prepend: 'https://telegram.me/' | jsonify }}),
      {% endif %}
      {% if site.whatsapp_number %}
        social("whatsapp", "WhatsApp", {{ site.whatsapp_number | prepend: 'https://wa.me/' | jsonify }}),
      {% endif %}
      {% if site.orcid_id %}
        social("orcid", "ORCID", {{ site.orcid_id | prepend: 'https://orcid.org/' | jsonify }}),
      {% endif %}
      {% if site.scholar_userid %}
        social("google-scholar", "Google Scholar", {{ site.scholar_userid | prepend: 'https://scholar.google.com/citations?user=' | jsonify }}),
      {% endif %}
      {% if site.semanticscholar_id %}
        social("semantic-scholar", "Semantic Scholar", {{ site.semanticscholar_id | prepend: 'https://www.semanticscholar.org/author/' | jsonify }}),
      {% endif %}
      {% if site.publons_id %}
        social("publons", "Publons", {{ site.publons_id | prepend: 'https://publons.com/a/' | append: '/' | jsonify }}),
      {% endif %}
      {% if site.lattes_id %}
        social("lattes", "Lattes", {{ site.lattes_id | prepend: 'http://lattes.cnpq.br/' | jsonify }}),
      {% endif %}
      {% if site.osf_id %}
        social("open-science-framework", "Open Science Framework", {{ site.osf_id | prepend: 'https://osf.io/' | append: '/' | jsonify }}),
      {% endif %}
      {% if site.research_gate_profile %}
        social("researchgate", "ResearchGate", {{ site.research_gate_profile | prepend: 'https://www.researchgate.net/profile/' | append: '/' | jsonify }}),
      {% endif %}
      {% if site.ieee_id %}
        social("ieee-xplore", "IEEE Xplore", {{ site.ieee_id | prepend: 'https://ieeexplore.ieee.org/author/' | append: '/' | jsonify }}),
      {% endif %}
      {% if site.acm_id %}
        social("acm-dl", "ACM DL", {{ site.acm_id | prepend: 'https://dl.acm.org/profile/' | append: '/' | jsonify }}),
      {% endif %}
      {% if site.scopus_id %}
        social("scopus", "Scopus", {{ site.scopus_id | prepend: 'https://www.scopus.com/authid/detail.uri?authorId=' | jsonify }}),
      {% endif %}
      {% if site.github_username %}
        social("github", "GitHub", {{ site.github_username | prepend: 'https://github.com/' | jsonify }}),
      {% endif %}
      {% if site.linkedin_username %}
        social("linkedin", "LinkedIn", {{ site.linkedin_username | prepend: 'https://www.linkedin.com/in/' | jsonify }}),
      {% endif %}
      {% if site.x_username %}
        social("x", "X", {{ site.x_username | prepend: 'https://twitter.com/' | jsonify }}, "Twitter"),
      {% endif %}
      {% if site.mastodon_username %}
        social("mastodon", "Mastodon", {{ site.mastodon_username | prepend: 'https://' | jsonify }}),
      {% endif %}
      {% if site.medium_username %}
        social("medium", "Medium", {{ site.medium_username | prepend: 'https://medium.com/@' | jsonify }}),
      {% endif %}
      {% if site.quora_username %}
        social("quora", "Quora", {{ site.quora_username | prepend: 'https://www.quora.com/profile/' | jsonify }}),
      {% endif %}
      {% if site.flickr_id %}
        social("flickr", "Flickr", {{ site.flickr_id | prepend: 'https://www.flickr.com/' | jsonify }}),
      {% endif %}
      {% if site.blogger_url %}
        social("blogger", "Blogger", {{ site.blogger_url | jsonify }}),
      {% endif %}
      {% if site.work_url %}
        social("work", "Work", {{ site.work_url | jsonify }}),
      {% endif %}
      {% if site.wikidata_id %}
        social("wikidata", "Wikidata", {{ site.wikidata_id | prepend: 'https://www.wikidata.org/wiki/' | jsonify }}),
      {% endif %}
      {% if site.wikipedia_id %}
        social("wikipedia", "Wikipedia", {{ site.wikipedia_id | prepend: 'https://wikipedia.org/wiki/User:' | jsonify }}),
      {% endif %}
      {% if site.strava_userid %}
        social("strava", "Strava", {{ site.strava_userid | prepend: 'https://www.strava.com/athletes/' | jsonify }}),
      {% endif %}
      {% if site.keybase_username %}
        social("keybase", "Keybase", {{ site.keybase_username | prepend: 'https://keybase.io/' | jsonify }}),
      {% endif %}
      {% if site.gitlab_username %}
        social("gitlab", "GitLab", {{ site.gitlab_username | prepend: 'https://gitlab.com/' | jsonify }}),
      {% endif %}
      {% if site.dblp_url %}
        social("dblp", "DBLP", {{ site.dblp_url | jsonify }}),
      {% endif %}
      {% if site.stackoverflow_id %}
        social("stackoverflow", "Stackoverflow", {{ site.stackoverflow_id | prepend: 'https://stackoverflow.com/users/' | jsonify }}),
      {% endif %}
      {% if site.kaggle_id %}
        social("kaggle", "Kaggle", {{ site.kaggle_id | prepend: 'https://www.kaggle.com/' | jsonify }}),
      {% endif %}
      {% if site.lastfm_id %}
        social("last-fm", "Last FM", {{ site.lastfm_id | prepend: 'https://www.last.fm/user/' | jsonify }}),
      {% endif %}
      {% if site.spotify_id %}
        social("spotify", "Spotify", {{ site.spotify_id | prepend: 'https://open.spotify.com/user/' | jsonify }}),
      {% endif %}
      {% if site.pinterest_id %}
        social("pinterest", "Pinterest", {{ site.pinterest_id | prepend: 'https://www.pinterest.com/' | jsonify }}),
      {% endif %}
      {% if site.unsplash_id %}
        social("unsplash", "Unsplash", {{ site.unsplash_id | prepend: 'https://unsplash.com/@' | jsonify }}),
      {% endif %}
      {% if site.instagram_id %}
        social("instagram", "Instagram", {{ site.instagram_id | prepend: 'https://instagram.com/' | jsonify }}),
      {% endif %}
      {% if site.facebook_id %}
        social("facebook", "Facebook", {{ site.facebook_id | prepend: 'https://facebook.com/' | jsonify }}),
      {% endif %}
      {% if site.bluesky_url %}
        social("bluesky", "Bluesky", {{ site.bluesky_url | prepend: 'https://bsky.app/profile/' | jsonify }}),
      {% endif %}
      {% if site.youtube_id %}
        social("youtube", "YouTube", {{ site.youtube_id | prepend: 'https://youtube.com/@' | jsonify }}),
      {% endif %}
      {% if site.discord_id %}
        social("discord", "Discord", {{ site.discord_id | prepend: 'https://discord.com/users/' | jsonify }}),
      {% endif %}
      {% if site.zotero_username %}
        social("zotero", "Zotero", {{ site.zotero_username | prepend: 'https://www.zotero.org/' | jsonify }}),
      {% endif %}
      {% if site.rss_icon %}
        social("rss", "RSS Feed", {{ '/feed.xml' | relative_url | jsonify }}),
      {% endif %}
    {% endif %}
    {% if site.enable_darkmode %}
      {
        id: "light-theme",
        title: "Change theme to light",
        description: "Change the theme of the site to Light",
        section: "Theme",
        handler: () => setThemeSetting("light"),
      },
      {
        id: "dark-theme",
        title: "Change theme to dark",
        description: "Change the theme of the site to Dark",
        section: "Theme",
        handler: () => setThemeSetting("dark"),
      },
      {
        id: "system-theme",
        title: "Use system default theme",
        description: "Change the theme of the site to System Default",
        section: "Theme",
        handler: () => setThemeSetting("system"),
      },
    {% endif %}
    {% for record in site.data.publication_citations %}
      {% assign paper = record[1] %}
      {% if paper.abstract_url %}
        {
          id: "paper-{{ record[0] }}",
          title: {{ paper.title | escape_once | jsonify }},
          description: [
            {{ paper.byline | jsonify }},
            {{ paper.journal | jsonify }},
            {{ paper.year | jsonify }},
            {{ paper.doi | prepend: 'https://doi.org/' | jsonify }},
            {{ paper.arxiv | jsonify }},
          ].join(" "),
          section: "Publications",
          parent: "nav-publications",
          url: {{ paper.abstract_url | relative_url | jsonify }},
        },
      {% endif %}
    {% endfor %}
    {% assign team = site.pages | where: 'layout', 'profiles' | first %}
    {% for group in team.groups %}
      {% for member in group.profiles %}
        {% assign anchor = member.name | slugify %}
        {
          id: "profile-{{ anchor }}",
          title: {{ member.name | escape_once | jsonify }},
          description: {{ member.role | append: ' ' | append: group.title | jsonify }},
          section: "Team",
          parent: "nav-team",
          url: {{ team.url | relative_url | append: '#' | append: anchor | jsonify }},
        },
      {% endfor %}
    {% endfor %}
  ];

  // Parent IDs keep long lists out of the initial view until the reader types.
  for (const entry of entries) {
    if (entry.url) entry.handler = () => { window.location.href = entry.url; };
  }
  menu.data = entries;

  // The menu scores scattered letters across entire articles. Prefer results
  // containing the actual words and keep fuzzy matching for abbreviations.
  const index = entries.map(item => (item.title + " " + (item.description || "")).toLowerCase());
  function filterResults(event) {
    const input = event.composedPath()[0];
    if (input.tagName !== "INPUT") return;
    const query = input.value.trim().toLowerCase();
    // A project listing query should open the card grid on Enter. Give the grid
    // the requested label so the menu ranks it ahead of individual projects.
    if (query === "projects" || query === "research projects") {
      const title = query === "projects" ? "Projects" : "Research projects";
      menu.data = entries
        .filter(item => item.id === "nav-research" || item.section === "Projects")
        .map(item => item.id === "nav-research" ? { ...item, title } : item);
      return;
    }
    const terms = query.split(/\s+/);
    const matches = query ? entries.filter((_, i) => terms.every(term => index[i].includes(term))) : entries;
    menu.data = matches.length ? matches : entries;
  }
  menu.addEventListener("input", filterResults, true);
  menu.addEventListener("focusin", filterResults);
})();
{% endif %}
