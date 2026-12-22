# frozen_string_literal: true

# From the repository root, run after a production Jekyll build:
#   bundle exec ruby .github/scripts/check_publications.rb [site-directory]
# Read the actual release files. No network requests or writes.
require "bibtex"
require "json"
require "nokogiri"
require "yaml"

class PublicationCheck
  def initialize(site)
    @site = site
    config = YAML.safe_load_file("_config.yml", aliases: true)
    @base = "#{config.fetch('url')}#{config['baseurl']}".delete_suffix("/")
    @papers = YAML.safe_load_file("_data/publication_citations.yml")
    @errors = []
  end

  def run
    raise "Empty publication catalog" if @papers.empty?
    raise "Expected an HTTPS site URL" unless @base.start_with?("https://")

    pages = Dir.glob("**/*.html", base: @site).reject { |f| f == "404.html" || f.start_with?("assets/") }
    paths = pages.map { |f| "/#{f}".sub(%r{/index\.html\z}, "/") }
    check_sitemap(paths)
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
        compare("canonical", ["#{@base}#{path}"], doc.css('head link[rel~="canonical"]').map { |n| n["href"] })
        if path == "/publications/"
          links = doc.css("main a[href]").map { |a| a["href"] }
          (publications.keys - links).each { |missing| @errors << "#{file} missing link to #{missing}" }
        elsif publications.key?(path)
          key, paper = publications.fetch(path)
          check_article(doc, path, key, paper)
        end
      end
    end

    unless @errors.empty?
      @errors.each { |error| warn "Publication check failed in #{error}" }
      return false
    end
    puts "Verified #{@papers.size} publication records, #{@papers.size * 2} downloads and #{pages.size} canonical URLs and sitemap entries."
    true
  end

  private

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
    authors = p.fetch("authors").map { |author| author.split(", ", 2).reverse.join(" ") }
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
      "@context" => "https://schema.org", "url" => "#{@base}#{path}", "identifier" => "https://doi.org/#{p.fetch('doi')}",
      "name" => p["title"], "headline" => p["title"],
      "abstract" => p["abstract"], "description" => p.fetch("description"),
      "datePublished" => p.fetch("first_published_on", p["published_on"])
    }
    people = article.fetch("author").map { |author| author.values_at("@type", "name") }
    compare("ScholarlyArticle authors", authors.map { |name| ["Person", name] }, people)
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

exit(PublicationCheck.new(ARGV.fetch(0, "_site")).run) if $PROGRAM_NAME == __FILE__
