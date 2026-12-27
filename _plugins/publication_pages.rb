# frozen_string_literal: true

require "date"
require_relative "publication_catalog"

module PublicationCitations
  class Pages < Jekyll::Generator
    # Generate pages before the sitemap plugin collects URLs.
    priority :normal

    def generate(site)
      site.data["publication_groups"] = Catalog.new(site.data).groups
      papers = site.data.fetch("publication_citations")
      @identities = site.data.fetch("publication_authors")
      @team = team_profiles(site)
      papers.each do |key, paper|
        slug = paper.fetch("slug")

        raise "Invalid publication slug for #{key}" unless /\A[a-z0-9]+(-[a-z0-9]+)*\z/.match?(slug)
        if paper["correction_of"]
          original = papers.fetch(paper["correction_of"])
          raise "Missing original article page for #{key}" unless original["slug"]

          original["correction"] = key
        elsif paper.fetch("abstract").strip.empty?
          raise "Missing abstract for #{key}"
        end
        raise "Inconsistent publication date for #{key}" unless Date.iso8601(paper.fetch("published_on")).year == paper.fetch("year")

        if paper["first_published_on"] && Date.iso8601(paper["first_published_on"]) > Date.iso8601(paper["published_on"])
          raise "First publication is after the issue date for #{key}"
        end

        path = "/publications/#{slug}/"
        raise "Duplicate publication URL #{path}" if site.pages.any? { |p| p.url == path }

        # Display names in publication order, keeping the original family-first names for downloads.
        names = paper.fetch("authors").map { |name| name.split(", ", 2).reverse.join(" ") }
        paper["byline"] = names.join(", ")
        paper["abstract_url"] = path
        page = Jekyll::PageWithoutAFile.new(site, site.source, "publications/#{slug}", "index.html")
        page.data.merge!(
          "layout" => "publication",
          "publication_key" => key,
          "permalink" => path,
          "title" => paper["correction_of"] ? paper.fetch("list_title") : paper.fetch("title"),
          "meta_author" => paper["byline"],
          "meta_description" => paper.fetch("description"),
          "scholarly_article" => schema(paper, authors(key, names), "#{site.config['url']}#{site.config['baseurl']}#{path}")
        )
        site.pages << page
      end
    end

    private

    def team_profiles(site)
      team = site.pages.find { |page| page.data["layout"] == "profiles" }
      base = "#{site.config['url']}#{site.config['baseurl']}"
      profiles = {}
      team.data.fetch("groups").flat_map { |group| group.fetch("profiles") }.each do |profile|
        next unless profile["publication_name"] || profile["all_publications"]

        name = profile.fetch("publication_name", profile.fetch("name"))
        slug = Jekyll::Utils.slugify(profile.fetch("name"))
        url = "#{base}#{team.url}##{slug}"
        # The homepage defines the PI's Person ID independently of the Team biography.
        id = profile["orcid_id"] && profile["orcid_id"] == site.config["orcid_id"] ? "#{base}/##{slug}" : url
        profiles[name] = { "@id" => id, "url" => url, "orcid" => profile["orcid_id"] }
      end
      profiles
    end

    def authors(key, names)
      institutions = @identities.fetch("affiliations").fetch(key, {})
      departments = @identities.fetch("departments").fetch(key, {})
      unknown = (institutions.values.flatten + departments.keys) - names
      raise "Unknown author in affiliations for #{key}: #{unknown.join(', ')}" unless unknown.empty?

      names.map do |name|
        team_name = @identities.dig("team_aliases", key, name) || name
        profile = @team.fetch(team_name, {})
        orcid = profile["orcid"] || @identities.fetch("orcids")[name]
        identity = "https://orcid.org/#{orcid}" if orcid
        person = { "@type" => "Person", "name" => name, "@id" => profile["@id"] || identity,
                   "url" => profile["url"], "sameAs" => identity }.compact
        affiliations = institutions.filter_map do |institution, members|
          next unless members.include?(name)

          org = { "@type" => "Organization", "name" => institution }
          if departments[name]
            org["department"] = departments[name].map { |dept| { "@type" => "Organization", "name" => dept } }
          end
          org
        end
        person["affiliation"] = affiliations unless affiliations.empty?
        person
      end
    end

    def journal_container(paper)
      journal = { "@type" => "Periodical", "name" => paper.fetch("journal") }
      volume = { "@type" => "PublicationVolume", "volumeNumber" => paper.fetch("volume"), "isPartOf" => journal }
      container = paper["issue"] ? { "@type" => "PublicationIssue", "issueNumber" => paper["issue"], "isPartOf" => volume } : volume
      # When an article appears online before its issue, keep the issue date for the journal citation.
      container["datePublished"] = paper.fetch("published_on") if paper["first_published_on"]
      container
    end

    def schema(paper, authors, url)
      article = {
        "@context" => "https://schema.org",
        "@type" => "ScholarlyArticle",
        "@id" => "#{url}#article",
        "url" => url,
        "name" => paper.fetch("title"),
        "headline" => paper.fetch("title"),
        "author" => authors,
        "datePublished" => paper.fetch("first_published_on", paper.fetch("published_on")),
        "identifier" => "https://doi.org/#{paper.fetch('doi')}",
        "genre" => paper["correction_of"] ? "Correction" : nil,
        "abstract" => paper["abstract"],
        "description" => paper.fetch("description")
      }.compact
      if paper["preprint"]
        article.merge("genre" => "Preprint", "sameAs" => "https://arxiv.org/abs/#{paper.fetch('arxiv')}")
      else
        article.merge("isPartOf" => journal_container(paper), "pagination" => paper.fetch("pages"))
      end
    end
  end
end
