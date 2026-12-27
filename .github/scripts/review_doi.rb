# frozen_string_literal: true

# Print a proposal or a comparison for an editor. Never import or publish remote data.
require "json"
require "net/http"
require "nokogiri"
require "optparse"
require "time"
require "yaml"

class DoiReview
  def initialize(directory = nil)
    @directory = directory
    @catalog = YAML.safe_load_file("_data/publication_citations.yml")
  end

  def review(input)
    doi = @catalog.dig(input, "doi") || input.strip.sub(%r{\A(?:doi:\s*|https?://(?:dx\.)?doi\.org/)}i, "")
    raise "Expected a DOI or catalog key" unless %r{\A10\.\d{4,9}/[^\s?#]+\z}.match?(doi)

    @key, paper = @catalog.find { |_, record| doi.casecmp?(record.fetch("doi")) }
    @sources = []
    if (match = %r{\A10\.48550/arxiv\.(\d{4}\.\d{4,5})\z}i.match(doi))
      fields = preprint(doi, match[1])
    else
      fields = journal(doi)
    end
    raise "Registry returned a different DOI" unless doi.casecmp?(fields.fetch("doi"))

    differences = {}
    if paper
      fields.each do |name, value|
        local = paper[name]
        next if name == "doi" ? local.casecmp?(value) : local == value

        differences[name] = { "catalog" => local, "source" => value }
      end
    end
    needs_review = !differences.empty? || @sources.any? { |source| source["agrees_with_datacite"] == false }
    decision = needs_review ? "review" : "match"
    { "key" => @key, "sources" => @sources, "fields" => fields, "differences" => differences,
      "decision" => paper ? decision : "candidate" }
  end

  private

  def fetch(url, filename)
    if @directory
      raise "Offline review requires a catalog key" unless @key
      path = File.join(@directory, filename)
      text = File.read(path)
      source = { "snapshot_modified" => File.mtime(path).utc.iso8601 }
    else
      uri = URI(url)
      response = Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 10, read_timeout: 30) do |client|
        client.get(uri.request_uri, "User-Agent" => "GreenPublicationReview/1.0 (https://jasonrgreen.net/)")
      end
      raise "#{url} returned HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)

      text = response.body.force_encoding("UTF-8")
      source = { "retrieved" => Time.now.utc.iso8601 }
    end
    @sources << source.merge("url" => url)
    text
  end

  def date(record, field)
    parts = record.dig(field, "date-parts", 0)
    parts&.map { |part| format("%02d", part) }&.join("-")
  end

  def journal(doi)
    url = "https://api.crossref.org/works/#{URI::DEFAULT_PARSER.escape(doi)}"
    item = JSON.parse(fetch(url, "#{@key}.json")).fetch("message")
    online = date(item, "published-online")
    print_date = date(item, "published-print")
    # Keep partial and conflicting dates in the evidence. Do not invent a month or day.
    @sources.last.merge!("online" => online, "print" => print_date)
    dates = [print_date, online, date(item, "published")].compact
    chosen = dates.find { |d| d.length == 10 }
    earlier = online if online&.length == 10 && chosen && online < chosen
    authors = item.fetch("author").map { |a| [a["family"], a["given"]].compact.join(", ").then { |n| n.empty? ? a["name"] : n } }
    title = Nokogiri::HTML5.fragment(item.fetch("title").first).text.gsub(/[[:space:]]+/, " ").strip
    { "doi" => item.fetch("DOI"), "title" => title, "authors" => authors,
      "journal" => item.dig("container-title", 0), "volume" => item["volume"], "issue" => item["issue"],
      "pages" => item["page"] || item["article-number"], "year" => (chosen || dates.first)&.to_i,
      "published_on" => chosen, "first_published_on" => earlier }
  end

  def preprint(doi, id)
    data = JSON.parse(fetch("https://api.datacite.org/dois/#{doi.downcase}", "#{@key}.json")).dig("data", "attributes")
    xml = fetch("https://export.arxiv.org/api/query?id_list=#{id}", "#{id}.xml")
    entry = Nokogiri::XML(xml) { |cfg| cfg.strict.nonet }.remove_namespaces!.at_xpath("/feed/entry")
    unless entry && entry.at_xpath("id").text.match?(%r{/abs/#{Regexp.escape(id)}(?:v\d+)?\z})
      raise "No matching arXiv record for #{id}"
    end

    authors = data.fetch("creators").map { |a| a.fetch("name") }
    names = authors.map { |name| name.split(", ", 2).reverse.join(" ") }
    title = data.dig("titles", 0, "title")
    posted = entry.at_xpath("published").text[0, 10]
    atom = { "title" => entry.at_xpath("title").text.split.join(" "),
             "authors" => entry.xpath("author/name").map(&:text), "posted" => posted }
    @sources.last.merge!(atom)
    @sources.first["year"] = data.fetch("publicationYear")
    @sources.last["agrees_with_datacite"] = atom["title"] == title && atom["authors"] == names && posted.to_i == data["publicationYear"]
    { "doi" => data.fetch("doi"), "arxiv" => id, "preprint" => true, "title" => title, "authors" => authors,
      "year" => posted.to_i, "published_on" => posted, "primary_class" => entry.at_xpath("primary_category")["term"] }
  end
end

if $PROGRAM_NAME == __FILE__
  options = {}
  parser = OptionParser.new do |opts|
    opts.banner = "Usage: bundle exec ruby .github/scripts/review_doi.rb [--from DIR] DOI_OR_KEY"
    opts.on("--from DIR", "Compare saved registry files offline") { |dir| options[:directory] = dir }
  end
  parser.parse!
  abort(parser.to_s) unless ARGV.size == 1
  begin
    puts JSON.pretty_generate(DoiReview.new(options[:directory]).review(ARGV.first))
  rescue StandardError => e
    abort("DOI review failed: #{e.message}")
  end
end
