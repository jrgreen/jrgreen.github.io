# frozen_string_literal: true

require "open3"

module ResponsiveImages
  # ImageMagick caps each resize at the original width. Several output names
  # can therefore represent the same size, e.g. 800 and 1400 for a 504px photo.
  def self.index(site)
    config = site.config["imagemagick"]
    return {} unless config && config["enabled"] && defined?(JekyllImagemagick::ImageFile)

    generated = site.static_files.grep(JekyllImagemagick::ImageFile).select { |file| file.extname == ".webp" }
    return {} if generated.empty?

    by_stem = generated.group_by { |file| file.relative_path.sub(/(?:-\d+)?\.webp\z/, "") }
    originals = site.static_files.select do |file|
      config["input_formats"].include?(file.extname.downcase) && by_stem.key?(file.relative_path.delete_suffix(file.extname))
    end
    sizes = dimensions(originals + generated)
    originals.each_with_object({}) do |file, images|
      width, height = sizes[file]
      next unless width

      variants = by_stem.fetch(file.relative_path.delete_suffix(file.extname)).filter_map do |variant|
        { "path" => variant.relative_path, "width" => sizes[variant].first } if sizes[variant]
      end
      next if variants.empty?

      images[file.relative_path] = {
        "width" => width, "height" => height,
        "variants" => variants.uniq { |v| v["width"] }.sort_by { |v| v["width"] }
      }
    end
  end

  # One metadata pass also gives the browser an aspect ratio before the image loads.
  def self.dimensions(files)
    output, error, status = Open3.capture3("identify", "-ping", "-format", "%w %h\n", *files.map(&:path))
    pairs = output.lines.map { |line| line.split.map(&:to_i) }
    return files.zip(pairs).to_h if status.success? && pairs.size == files.size && pairs.all? { |pair| pair.size == 2 && pair.all?(&:positive?) }

    Jekyll.logger.warn("Responsive images:", "Could not verify image sizes. Using originals. #{error}")
    {}
  rescue Errno::ENOENT
    Jekyll.logger.warn("Responsive images:", "ImageMagick identify is unavailable. Using originals.")
    {}
  end
end

# Run after jekyll-imagemagick has registered the files produced in this build.
Jekyll::Hooks.register :site, :pre_render do |site|
  site.data["responsive_images"] = ResponsiveImages.index(site)
end
