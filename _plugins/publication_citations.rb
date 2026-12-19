# frozen_string_literal: true

require "fileutils"

# Generate both downloads from the same records used by publication_links.liquid.
module PublicationCitations
  def self.bibtex(key, paper)
    fields = {
      author: paper.fetch("authors").join(" and "),
      title: "{#{paper.fetch('title')}}",
      journal: paper.fetch("journal"),
      year: paper.fetch("year"),
      volume: paper.fetch("volume").gsub("-", "--"),
      number: paper["issue"]&.gsub("-", "--"),
      pages: paper.fetch("pages").gsub("-", "--"),
      doi: paper.fetch("doi"),
      url: "https://doi.org/#{paper.fetch('doi')}",
      note: paper["note"]
    }
    lines = fields.compact.map do |name, value|
      text = value.to_s.gsub("–", "--").gsub(/[&%$#_]/) { |char| "\\#{char}" }
      "  #{name} = {#{text}}"
    end
    "@article{#{key},\n#{lines.join(",\n")}\n}\n"
  end

  def self.ris(paper)
    first, last = paper.fetch("pages").split("-", 2)
    lines = ["TY  - JOUR", "TI  - #{paper.fetch('title')}"]
    paper.fetch("authors").each { |author| lines << "AU  - #{author}" }
    lines << "JO  - #{paper.fetch('journal')}"
    lines << "PY  - #{paper.fetch('year')}"
    lines << "VL  - #{paper.fetch('volume')}"
    lines << "IS  - #{paper['issue']}" if paper["issue"]
    lines << "SP  - #{first}"
    lines << "EP  - #{last}" if last
    lines << "DO  - #{paper.fetch('doi')}"
    lines << "UR  - https://doi.org/#{paper.fetch('doi')}"
    lines << "N1  - #{paper['note']}" if paper["note"]
    lines << "ER  - "
    lines.join("\r\n") + "\r\n"
  end
end

Jekyll::Hooks.register :site, :post_write do |site|
  directory = site.in_dest_dir("assets", "citations")
  FileUtils.mkdir_p(directory)
  site.data.fetch("publication_citations").each do |key, paper|
    raise "Invalid citation key #{key}" unless /\A[a-z0-9-]+\z/.match?(key)

    File.write(File.join(directory, "#{key}.bib"), PublicationCitations.bibtex(key, paper))
    File.write(File.join(directory, "#{key}.ris"), PublicationCitations.ris(paper))
  end
end
