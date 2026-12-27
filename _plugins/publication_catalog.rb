# frozen_string_literal: true

# Validate the reviewed inputs before generating any publication pages.
module PublicationCitations
  class Catalog
    def initialize(data)
      @papers = data.fetch("publication_citations")
      @subjects = data.fetch("publication_subjects").keys
      @submissions = data.fetch("publication_submissions", []) || []
      @related = data.fetch("related_publications", {})
    end

    def groups
      dois = {}
      corrected = {}
      rows = @papers.map do |key, paper|
        check_row(key, paper)
        doi = paper.fetch("doi").strip.downcase.delete_prefix("doi:").strip
                   .sub(%r{\Ahttps?://(?:dx\.)?doi\.org/}, "")
        raise "Duplicate DOI for #{key} and #{dois[doi]}" if dois.key?(doi)
        raise "Use a bare DOI for #{key}" unless %r{\A10\.\d{4,9}/\S+\z}.match?(paper["doi"])
        dois[doi] = key
        raise "Missing slug for #{key}" if paper["slug"].to_s.empty?

        if (original = paper["correction_of"])
          unless @papers.key?(original) && !@papers[original]["correction_of"] && !@papers[original]["preprint"]
            raise "Invalid original article #{original} for #{key}"
          end
          raise "Multiple corrections for #{original} need separate links" if corrected.key?(original)
          corrected[original] = key
        end
        paper.slice("display_order", "subjects", "preprint", "list_note_html").merge(
          "key" => key, "group" => paper["preprint"] ? "manuscripts" : paper.fetch("year").to_s
        )
      end
      @related.each do |key, targets|
        raise "Unknown related publication source #{key}" unless @papers.key?(key)
        unless targets.is_a?(Array) && targets.uniq == targets && !targets.include?(key) && (targets - @papers.keys).empty?
          raise "Invalid related publications for #{key}: #{targets.inspect}"
        end
      end
      @submissions.each do |entry|
        check_row(entry["title"], entry)
        raise "Submission requires a catalog record" if entry["doi"] || entry["arxiv"]
        raise "Unknown equal contributor" unless (Array(entry["equal_contributors"]) - entry["authors"]).empty?
        rows << entry.slice("display_order", "subjects").merge("submission" => entry, "group" => "manuscripts")
      end
      grouped = rows.group_by { |row| row.fetch("group") }
      ids = grouped.keys.sort_by { |id| [id == "manuscripts" ? 0 : 1, -id.to_i] }
      ids.map do |id|
        members = grouped.fetch(id).sort_by { |row| row.fetch("display_order") }
        raise "Duplicate display_order in #{id}" unless members.uniq { |row| row["display_order"] }.size == members.size

        { "id" => id, "title" => id.capitalize, "rows" => members }
      end
    end

    private

    def check_row(key, row)
      raise "Missing title for #{key}" if row["title"].to_s.strip.empty?
      authors = row["authors"]
      unless authors.is_a?(Array) && authors.any? && authors.all? { |name| name.is_a?(String) && !name.strip.empty? }
        raise "Empty or malformed byline for #{key}"
      end
      topics = row["subjects"]
      unless topics.is_a?(Array) && topics.any? && topics.uniq == topics && (topics - @subjects).empty?
        raise "Missing, unknown or duplicate subjects for #{key}"
      end
      raise "Set a numeric display_order for #{key}" unless row["display_order"].is_a?(Integer)
    end
  end
end
