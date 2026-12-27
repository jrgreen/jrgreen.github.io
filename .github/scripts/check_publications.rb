# frozen_string_literal: true

# From the repository root, run after a production Jekyll build:
#   bundle exec ruby .github/scripts/check_publications.rb [site-directory] [previous-catalog.yml]
# Read the actual release files. No network requests or writes.
require "bibtex"
require "json"
require "nokogiri"
require "uri"
require "yaml"
require_relative "../../_plugins/publication_catalog"

class PublicationCheck
  def initialize(site, previous = nil)
    @site = site
    config = YAML.safe_load_file("_config.yml", aliases: true)
    @base = "#{config.fetch('url')}#{config['baseurl']}".delete_suffix("/")
    catalog_file = "_data/publication_citations.yml"
    # A YAML loader otherwise silently keeps only the last record with a repeated key.
    keys = YAML.parse_file(catalog_file).root.children.each_slice(2).map { |key, _| key.value }
    raise "Duplicate publication keys: #{keys.tally.select { |_, count| count > 1 }.keys.join(', ')}" unless keys.uniq == keys
    @papers = YAML.safe_load_file(catalog_file)
    @corrections = @papers.filter_map { |key, paper| [paper["correction_of"], key] if paper["correction_of"] }.to_h
    @previous = previous && YAML.safe_load_file(previous)
    @groups = PublicationCitations::Catalog.new(
      "publication_citations" => @papers,
      "publication_subjects" => YAML.safe_load_file("_data/publication_subjects.yml"),
      "publication_submissions" => YAML.safe_load_file("_data/publication_submissions.yml"),
      "related_publications" => YAML.safe_load_file("_data/related_publications.yml")
    ).groups
    @fragments = {}
    @targets = []
    @errors = []
  end

  def run
    raise "Empty publication catalog" if @papers.empty?
    raise "Expected an HTTPS site URL" unless @base.start_with?("https://")

    pages = Dir.glob("**/*.html", base: @site).reject { |f| f == "404.html" || f.start_with?("assets/") }
    paths = pages.map { |f| "/#{f}".sub(%r{/index\.html\z}, "/") }
    check_sitemap(paths)
    if @previous
      @previous.each do |key, old|
        @errors << "Missing or renamed publication #{key}" unless @papers.key?(key)
        @errors << "Published slug changed for #{key}" unless old.fetch("slug") == @papers.dig(key, "slug")
      end
    end
    publications = {}
    @papers.each do |key, paper|
      slug = paper.fetch("slug")
      raise "Invalid publication key or slug for #{key}" unless [key, slug].all? { |s| /\A[a-z0-9-]+\z/.match?(s) }
      path = "/publications/#{slug}/"
      raise "Duplicate publication URL #{path}" if publications.key?(path)

      publications[path] = [key, paper]
      @errors << "#{key} missing page #{path}" unless paths.include?(path)
      inspect_file("assets/citations/#{key}.bib") { |text| check_bibtex(text, key, paper) }
      inspect_file("assets/citations/#{key}.ris") { |text| check_ris(text, paper) }
    end

    @errors << "Missing Publications index" unless paths.include?("/publications/")
    pages.zip(paths).each do |file, path|
      inspect_file(file) do |text|
        doc = Nokogiri::HTML5(text)
        collect_targets(doc, path)
        robots = doc.css("meta[name=robots], meta[name=googlebot]").map { |n| n["content"] }.join(" ")
        @errors << "#{file} blocks indexing" if robots.match?(/\b(noindex|none)\b/i)
        compare("canonical", ["#{@base}#{path}"], doc.css('head link[rel~="canonical"]').map { |n| n["href"] })
        if path == "/publications/"
          check_index(doc)
        elsif publications.key?(path)
          key, paper = publications.fetch(path)
          check_article(doc, path, key, paper)
        end
      end
    end
    @targets.each do |file, url|
      path = url.path.empty? ? "/" : url.path
      unless @fragments.key?(path)
        @errors << "#{file} missing local target #{url}" unless File.file?(File.join(@site, URI::DEFAULT_PARSER.unescape(path)))
        next
      end
      next if url.fragment.to_s.empty?

      fragment = URI::DEFAULT_PARSER.unescape(url.fragment)
      @errors << "#{file} broken or ambiguous fragment #{url}" unless @fragments[path][fragment] == 1
    end

    unless @errors.empty?
      @errors.each { |error| warn "Publication check failed in #{error}" }
      return false
    end
    puts "Verified #{@papers.size} publication records, #{@papers.size * 2} downloads and #{pages.size} canonical URLs and sitemap entries."
    true
  end

  private

  def collect_targets(doc, path)
    @fragments[path] = doc.css("[id]").map { |node| node["id"] }.tally
    doc.css("a[href]").each do |link|
      href = link["href"]
      next if href.match?(%r{\A(?:[a-z][a-z0-9+.-]*:|//)}i) && !href.start_with?("#{@base}/")

      @targets << [@file, URI.join("#{@base}#{path}", href)]
    end
  end

  def check_index(doc)
    sections = doc.css("main section.publication-group")
    compare("year groups", @groups.map { |group| group["id"] }, sections.map { |s| s.at_css("h2")["id"] })
    @groups.zip(sections).each do |group, section|
      next unless section

      rows = section.css("article")
      compare("row count for #{group['id']}", group["rows"].size, rows.size)
      group["rows"].zip(rows).each do |entry, row|
        next unless row

        compare("subjects", entry["subjects"], row["data-subjects"].to_s.split)
        if entry["submission"]
          compare("submission", entry.dig("submission", "title"), row.at_css("h3").text.strip)
          next
        end
        paper = @papers.fetch(entry.fetch("key"))
        compare("title link", ["/publications/#{paper['slug']}/"], row.css("h3 a").map { |a| a["href"] })
        compare("DOI", paper["doi"], row.at_css(".publication-links")["data-doi"])
        compare("DOI link", "https://doi.org/#{paper['doi']}", row.at_css(".publication-links a")["href"])
      end
    end
  end

  def inspect_file(file)
    @file = file
    yield File.read(File.join(@site, file), encoding: "UTF-8")
  rescue StandardError => e
    @errors << "#{file} (#{e.class}) #{e.message.lines.first.to_s.strip}"
  end

  def compare(field, expected, actual)
    return if expected == actual

    @errors << "#{@file} #{field} expected #{expected.inspect[0, 180]}, found #{actual.inspect[0, 180]}"
  end

  def check_sitemap(paths)
    inspect_file("sitemap.xml") do |text|
      xml = Nokogiri::XML(text) { |config| config.strict.nonet }
      ns = { "s" => "http://www.sitemaps.org/schemas/sitemap/0.9" }
      entries = xml.xpath("/s:urlset/s:url", ns)
      counts = entries.map do |entry|
        locations = entry.xpath("s:loc", ns)
        raise "Each sitemap entry must have one location" unless locations.size == 1

        locations.first.text.strip
      end.tally
      paths.each do |path|
        url = "#{@base}#{path}"
        compare(url, 1, counts.delete(url) || 0)
      end
      counts.each_key { |url| @errors << "sitemap.xml unexpected URL #{url}" }
    end
  end

  def check_article(doc, path, key, p)
    compare("article fragment", 1, doc.css("main article#article").size)
    authors = p.fetch("authors").map { |author| author.split(", ", 2).reverse.join(" ") }
    compare("visible byline", authors.join(", "), compact_text(doc.at_css("main .publication-authors").text))
    blocks = doc.css("main article#article .publication-abstract")
    compare("abstract count", p["correction_of"] ? 0 : 1, blocks.size)
    if (abstract = blocks.first)
      compare("visible abstract", compact_text(p.fetch("abstract")), compact_text(abstract.text))
      hidden = (abstract.ancestors.to_a + [abstract] + abstract.css("*").to_a).any? do |node|
        node.element? && (node.key?("hidden") || node["aria-hidden"] == "true" || %w[details template].include?(node.name) ||
                          node["style"].to_s.match?(/(?:display:\s*none|visibility:\s*hidden)/i))
      end
      @errors << "#{path} abstract is hidden" if hidden
    end
    peer = p["correction_of"] || @corrections[key]
    if peer
      url = "/publications/#{@papers.fetch(peer).fetch('slug')}/"
      @errors << "#{path} missing correction relationship" unless doc.at_css("main a[href='#{url}']")
    end
    check_metadata(doc, path, p, authors)
    check_schema(doc, path, p, authors)
    { "bibtex" => "bib", "ris" => "ris" }.each do |resource, ext|
      links = doc.css("main a[download][data-publication-resource='#{resource}']")
      compare("#{ext} download", ["/assets/citations/#{key}.#{ext}"], links.map { |a| a["href"] })
    end
    if p["preprint"]
      links = doc.css('main a[data-publication-resource="pdf"]')
      compare("arXiv PDF link", ["https://arxiv.org/pdf/#{p['arxiv']}"], links.map { |a| a["href"] })
    end
  end

  def compact_text(text)
    text.gsub(/[[:space:]]+/, " ").strip
  end

  def check_metadata(doc, path, p, authors)
    meta = doc.css('head meta[name^="citation_"]').group_by { |tag| tag["name"].delete_prefix("citation_") }
    first, last = p["pages"].to_s.split("-", 2)
    fields = {
      "author" => authors, "title" => p.fetch("title"), "doi" => p.fetch("doi"),
      "publication_date" => p.fetch("published_on").tr("-", "/"),
      "journal_title" => p["journal"], "volume" => p["volume"], "issue" => p["issue"],
      "firstpage" => first, "lastpage" => last, "arxiv_id" => nil,
      "technical_report_number" => nil, "technical_report_institution" => nil
    }
    if p["preprint"]
      fields.merge!("arxiv_id" => p.fetch("arxiv"), "technical_report_number" => p["arxiv"],
                    "technical_report_institution" => "arXiv")
    end
    fields.each do |name, expected|
      compare("citation_#{name}", Array(expected), meta.fetch(name, []).map { |tag| tag["content"] })
    end
    # The visible PDF may be external. A tagged PDF must be beside the abstract.
    meta.fetch("pdf_url", []).each do |tag|
      url = tag["content"].to_s
      filename = url.delete_prefix("#{@base}#{path}")
      unless filename != url && /\A[^\/?#]+\.pdf\z/i.match?(filename) && File.file?(File.join(@site, path, filename))
        @errors << "#{@file} citation_pdf_url must point to a PDF in the abstract directory"
      end
    end
  end

  def check_schema(doc, path, p, authors)
    articles = doc.css('script[type="application/ld+json"]').flat_map { |script| JSON.parse(script.text) }
                  .select { |data| data.is_a?(Hash) && data["@type"] == "ScholarlyArticle" }
    compare("ScholarlyArticle count", 1, articles.size)
    return unless articles.size == 1

    article = articles.first
    expected = {
      "@id" => "#{@base}#{path}#article",
      "@context" => "https://schema.org", "url" => "#{@base}#{path}", "identifier" => "https://doi.org/#{p.fetch('doi')}",
      "name" => p["title"], "headline" => p["title"],
      "abstract" => p["abstract"], "description" => p.fetch("description"),
      "datePublished" => p.fetch("first_published_on", p["published_on"])
    }
    people = article.fetch("author").map { |author| author.values_at("@type", "name") }
    compare("ScholarlyArticle authors", authors.map { |name| ["Person", name] }, people)
    profile_links = article.fetch("author").filter_map { |a| (a["url"] || a["sameAs"])&.delete_prefix(@base) }
    compare("byline destinations", profile_links, doc.css(".publication-authors a").map { |a| a["href"] })
    article.fetch("author").each do |author|
      Array(author["affiliation"]).each do |org|
        @errors << "#{path} affiliation absent from article" unless doc.css("main details").text.include?(org.fetch("name"))
      end
    end
    if p["preprint"]
      expected.merge!("genre" => "Preprint", "sameAs" => "https://arxiv.org/abs/#{p['arxiv']}")
    else
      expected["genre"] = "Correction" if p["correction_of"]
      expected["pagination"] = p.fetch("pages")
      container = article.fetch("isPartOf")
      compare("issue date", p["published_on"], container["datePublished"]) if p["first_published_on"]
      if p["issue"]
        compare("issue", ["PublicationIssue", p["issue"]], container.values_at("@type", "issueNumber"))
        container = container.fetch("isPartOf")
      end
      compare("volume", ["PublicationVolume", p.fetch("volume")], container.values_at("@type", "volumeNumber"))
      compare("journal", ["Periodical", p.fetch("journal")], container.fetch("isPartOf").values_at("@type", "name"))
    end
    expected.each { |field, value| compare("ScholarlyArticle #{field}", value, article[field]) }
  end

  # Parse each format independently of the Jekyll generators so generator errors are detectable.
  def check_bibtex(text, key, p)
    bib = BibTeX.parse(text, parse_names: false)
    raise "Expected a single valid BibTeX entry" unless bib.errors.empty? && bib.size == 1 && bib.entries.size == 1

    entry = bib.entries.values.first
    compare("key", key, entry.key)
    compare("type", p["preprint"] ? :misc : :article, entry.type)
    expected = { title: p.fetch("title"), author: p.fetch("authors").join(" and "),
                 year: p.fetch("year").to_s, doi: p.fetch("doi") }
    if p["preprint"]
      expected.merge!(eprint: p.fetch("arxiv"), archiveprefix: "arXiv", primaryclass: p.fetch("primary_class"),
                      url: "https://arxiv.org/abs/#{p['arxiv']}", note: "Preprint")
    else
      expected.merge!(journal: p.fetch("journal"), volume: p.fetch("volume"), number: p["issue"],
                      pages: p.fetch("pages"), url: "https://doi.org/#{p['doi']}", note: p["note"])
    end
    expected.each do |field, value|
      actual = entry.fields[field]&.to_s&.gsub(/\\([&%$#_])/, '\1')
      actual = actual&.sub(/\A\{(.*)\}\z/m, '\1') if field == :title
      actual = actual&.gsub("--", "-") if %i[volume number pages].include?(field)
      compare(field, value&.gsub("–", "--"), actual)
    end
  end

  def check_ris(text, p)
    lines = text.lines(chomp: true)
    raise "Invalid RIS record boundaries" unless lines.first&.start_with?("TY  - ") && lines.last&.rstrip == "ER  -"

    tags = Hash.new { |hash, tag| hash[tag] = [] }
    lines.each do |line|
      match = /\A([A-Z][A-Z0-9])  - ?(.*)\z/.match(line) or raise "Invalid RIS line #{line.inspect}"
      tags[match[1]] << match[2]
    end
    expected = { "TI" => p.fetch("title"), "AU" => p.fetch("authors"), "PY" => p.fetch("year").to_s,
                 "DO" => p.fetch("doi"), "ER" => "" }
    if p["preprint"]
      expected.merge!("TY" => "UNPB", "DA" => p.fetch("published_on").tr("-", "/"),
                      "DB" => "arXiv", "AN" => p.fetch("arxiv"), "N1" => "Preprint",
                      "UR" => "https://arxiv.org/abs/#{p['arxiv']}", "L1" => "https://arxiv.org/pdf/#{p['arxiv']}")
    else
      first, last = p.fetch("pages").split("-", 2)
      expected.merge!("TY" => "JOUR", "JO" => p.fetch("journal"), "VL" => p.fetch("volume"), "IS" => p["issue"],
                      "SP" => first, "EP" => last, "N1" => p["note"], "UR" => "https://doi.org/#{p['doi']}")
    end
    expected.each { |tag, value| compare(tag, Array(value), tags[tag]) }
  end
end

exit(PublicationCheck.new(ARGV.fetch(0, "_site"), ARGV[1]).run) if $PROGRAM_NAME == __FILE__
