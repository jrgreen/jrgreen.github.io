# frozen_string_literal: true

require "date"

module PublicationCitations
  class Pages < Jekyll::Generator
    # Generate pages before the sitemap plugin collects URLs.
    priority :normal

    def generate(site)
      papers = site.data.fetch("publication_citations")
      papers.each do |key, paper|
        slug = paper["slug"]
        next unless slug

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
          "scholarly_article" => schema(paper, names, "#{site.config['url']}#{site.config['baseurl']}#{path}")
        )
        site.pages << page
      end
    end

    private

    def journal_container(paper)
      journal = { "@type" => "Periodical", "name" => paper.fetch("journal") }
      volume = { "@type" => "PublicationVolume", "volumeNumber" => paper.fetch("volume"), "isPartOf" => journal }
      container = paper["issue"] ? { "@type" => "PublicationIssue", "issueNumber" => paper["issue"], "isPartOf" => volume } : volume
      # When an article appears online before its issue, keep the issue date for the journal citation.
      container["datePublished"] = paper.fetch("published_on") if paper["first_published_on"]
      container
    end

    def schema(paper, names, url)
      article = {
        "@context" => "https://schema.org",
        "@type" => "ScholarlyArticle",
        "url" => url,
        "name" => paper.fetch("title"),
        "headline" => paper.fetch("title"),
        "author" => names.map { |name| { "@type" => "Person", "name" => name } },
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
