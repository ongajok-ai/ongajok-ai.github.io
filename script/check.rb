# 빌드 결과의 내부 링크, 자산, 기본 정보를 검사한다.
# 사용: bundle exec ruby script/check.rb _site
require "nokogiri"
require "uri"
require "yaml"

root = File.expand_path(ARGV[0] || "_site")
host = "https://ongajok-ai.github.io"
rooms = %w[parents kids trends lab]
errors = []
pages = Dir.glob("#{root}/**/*.html")
errors << "HTML이 없습니다: #{root}" if pages.empty?

resolve = lambda do |url|
  path = URI.decode_www_form_component(url.sub(/\A#{host}/, "").sub(/[?#].*/m, ""))
  file = File.join(root, path)
  file = File.join(file, "index.html") if path.end_with?("/")
  File.file?(file) ? file : nil
end
docs = pages.to_h { |f| [f, Nokogiri::HTML5(File.read(f, encoding: "UTF-8"))] }

docs.each do |file, doc|
  name = file.delete_prefix(root)
  bad = ->(message) { errors << "#{name}: #{message}" }

  lang = name.start_with?("/en/") ? "en" : "ko"
  bad["lang이 #{lang}가 아님"] unless doc.at("html")["lang"] == lang
  bad["h1이 하나가 아님"] unless doc.css("h1").size == 1
  { "title" => "제목", "meta[name=description][content]" => "설명", "link[rel=canonical]" => "canonical",
    "meta[property='og:image']" => "공유 이미지" }.each { |css, label| bad["#{label} 없음"] unless doc.at(css) }
  bad["주소의 방을 알 수 없음. category를 확인하세요"] if doc.at("article") && !rooms.include?(name.delete_prefix("/en").split("/")[1])

  ids = doc.css("[id]").map { |e| e["id"] }
  bad["겹친 id: #{ids.tally.select { |_, n| n > 1 }.keys}"] if ids.uniq.size != ids.size

  cards = doc.css(".stories > a, .playbooks > a, .older a").map { |e| e["href"] }
  bad["같은 주소를 쓰는 글: #{cards.tally.select { |_, n| n > 1 }.keys}"] if cards.uniq.size != cards.size

  urls = doc.css("[href]").map { |e| e["href"] } + doc.css("[src]").map { |e| e["src"] } +
         doc.css("[data-cover]").map { |e| e["data-cover"] } + doc.css("[data-surprised]").map { |e| e["data-surprised"] } +
         doc.css("meta[property='og:image']").map { |e| e["content"] }
  urls.uniq.each do |url|
    if url.start_with?("#")
      bad["없는 위치 #{url}"] unless ids.include?(url[1..])
    elsif url.start_with?(host) || (url.start_with?("/") && !url.start_with?("//"))
      target = resolve[url]
      next bad["깨진 주소 #{url}"] unless target
      anchor = url[/#(.+)/, 1]
      bad["없는 위치 #{url}"] if anchor && docs[target] && !docs[target].at_css("[id='#{anchor}']")
    elsif !url.match?(/\A(https|mailto):/)
      bad["알 수 없는 주소 #{url.inspect}"]
    end
  end
end

# 한국어와 영어의 짝: 언어 단추, hreflang, 영어 화면의 정보와 남은 한글
address = ->(name) { name.sub(/index\.html\z/, "") }
languages = docs.to_h do |file, doc|
  [file.delete_prefix(root), doc.css("link[rel=alternate][hreflang]").map { |e| [e["hreflang"], e["href"]] }]
end
in_sitemap = File.read(File.join(root, "sitemap.xml")).scan(%r{<loc>(.+?)</loc>}).flatten
docs.each do |file, doc|
  name = file.delete_prefix(root)
  bad = ->(message) { errors << "#{name}: #{message}" }
  english = name.start_with?("/en/")
  ko, en = english ? [name.delete_prefix("/en"), name] : [name, "/en#{name}"]
  twin = languages.key?(english ? ko : en)
  hidden = [ko, en].any? { |n| docs[root + n]&.at("meta[name=robots][content=noindex]") }

  want = twin && !hidden ? [["ko", ko], ["en", en], ["x-default", ko]].map { |l, n| [l, host + address[n]] } : []
  bad["hreflang이 짝과 맞지 않음: #{languages[name]}"] unless languages[name] == want

  buttons = doc.css(".lang a").map { |a| [a["lang"], a["hreflang"], a["href"], a["aria-current"]] }
  links = { "ko" => english && !twin ? "/" : address[ko], "en" => !english && !twin ? "/en/" : address[en] }
  bad["언어 단추가 짝과 맞지 않음: #{buttons}"] unless buttons == links.map { |l, url| [l, l, url, (l == "en") == english ? "true" : nil] }

  next unless english
  bad["한국어 짝이 없음. _posts의 파일 이름과 category를 확인하세요"] unless twin
  bad["canonical이 자기 주소가 아님"] unless doc.at("link[rel=canonical]")&.[]("href") == host + address[name]
  { "og:locale" => "en_US", "og:site_name" => "Whole Family AI", "og:url" => host + address[name] }.each do |key, value|
    bad["#{key}가 #{value}가 아님"] unless doc.at("meta[property='#{key}']")&.[]("content") == value
  end
  bad["sitemap.xml에 없음"] unless doc.at("meta[name=robots][content=noindex]") || in_sitemap.include?(host + address[name])
  doc.css(".lang a[lang=ko]").each { |a| a.content = "" }
  left = doc.to_html.scan(/[^<>"\n]{0,20}[ㄱ-ㅎㅏ-ㅣ가-힣][^<>"\n]{0,20}/)
  bad["한글이 남음: #{left.first(5)}"] if left.any?
end

# 다락 연구실: 메뉴와 새 글 목록에는 없고, 첫 화면 다락과 같은 이름의 쉬운 글에서 들어간다
docs.each do |file, doc|
  name = file.delete_prefix(root)
  bad = ->(message) { errors << "#{name}: #{message}" }
  base = name.start_with?("/en/") ? "/en" : ""
  lab = "#{base}/lab/"
  links = ->(page, css) { page.css(css).map { |a| a["href"] } }
  bad["위쪽 메뉴나 첫 화면의 글 목록에 다락 연구실이 들어감"] if links[doc, "nav a, .latest a"].any? { |url| url.start_with?(lab) }
  if doc.at(".house") && links[doc, ".attic"] != (docs.key?("#{root}#{lab}index.html") ? [lab] : [])
    bad["첫 화면의 다락이 #{lab} 화면이 있는지와 맞지 않음"]
  end
  next unless doc.at("article")

  _, room, slug = name.delete_prefix("/en").split("/")
  cards = links[doc, ".series a"]
  bad["글 끝의 카드가 겹침: #{cards.tally.select { |_, n| n > 1 }.keys}"] if cards.uniq.size != cards.size
  banned = { "kids" => lab, "lab" => "#{base}/kids/" }[room]
  bad["아이편과 다락 연구실은 서로 잇지 않음. easy를 확인하세요"] if banned && cards.any? { |url| url.start_with?(banned) }
  next if room == "kids"
  (room == "lab" ? %w[parents trends] : %w[lab]).each do |other|
    twin = docs["#{root}#{base}/#{other}/#{slug}/index.html"]
    bad["같은 이름의 글 #{base}/#{other}/#{slug}/로 이어지지 않음"] if twin && !twin.at(".comingsoon") && !cards.include?("#{base}/#{other}/#{slug}/")
  end
  next unless room == "lab" && !doc.at(".comingsoon")
  cards.each do |url|
    easy = docs[resolve[url]]
    bad["#{url}에서 이 글로 돌아오는 카드가 없음"] if easy && !links[easy, ".series a"].include?(address[name])
  end
  bad["sitemap.xml에 없음"] unless doc.at("meta[name=robots][content=noindex]") || in_sitemap.include?(host + address[name])
end

Dir.glob("#{root}/**/*.css").each do |file|
  File.read(file).scan(/url\(["']?([^)"']+)/).flatten.each do |url|
    next if url.start_with?("data:")
    errors << "#{file.delete_prefix(root)}: 깨진 주소 #{url}" unless File.file?(File.expand_path(url, File.dirname(file)))
  end
end

noindex = docs.select { |_, doc| doc.at("meta[name=robots][content=noindex]") }.keys
%w[feed.xml sitemap.xml].each do |file|
  xml = Nokogiri::XML(File.read(File.join(root, file)), &:strict)
  xml.remove_namespaces!
  (xml.xpath("//loc").map(&:text) + xml.xpath("//link/@href").map(&:value)).each do |url|
    errors << "#{file}: 깨진 주소 #{url}" unless resolve[url]
    errors << "#{file}: 예고 글이 들어감 #{url}. preview: true를 따옴표 없이 쓰세요" if noindex.include?(resolve[url])
  end
end
# 직접 해 보는 놀이의 내용: 점수의 합, 끝나는 문장, 비지 않는 메뉴
play = YAML.load_file(File.join(__dir__, "../_data/play.yml"), aliases: true)
sums = play["context"].flat_map { |k, d| d["picks"].map { |p| [k, d["words"], p["scores"]] } } +
       play["duel"].map { |k, d| [k, d["words"], d["scores"]] } + [["practice", *play["practice"].values_at("words", "scores")]]
sums.each { |k, words, scores| errors << "play.yml #{k}: 점수 개수나 합이 틀림 #{scores}" unless words.size == scores.size && scores.sum == 100 }
play["chain"].each do |k, d|
  errors << "play.yml #{k}: 시작 말이 next에 없음" unless d["next"].key?(d["start"])
  d["next"].each do |from, to|
    errors << "play.yml #{k}: #{from} 다음 점수의 합이 100이 아님" unless to.values.sum == 100
    to.each_key { |w| errors << "play.yml #{k}: #{w}에서 문장이 끊김" unless d["next"].key?(w) || w.match?(/[.?!]\z/) }
  end
end
wants = play["dinner"]["wants"].map { |w| w["key"] }
errors << "play.yml dinner: 상황을 모두 고르면 남는 메뉴가 없음" if play["dinner"]["menus"].none? { |m| (wants - m["fits"].split).empty? }

Dir.glob("#{root}/**/*.{mp4,m4v,mov,webm}", File::FNM_CASEFOLD).each do |file|
  errors << "#{file.delete_prefix(root)}: 영상은 이 저장소에 넣지 않습니다. README의 「인스타 릴스 영상」을 보세요"
end

errors << "robots.txt 없음" unless File.file?(File.join(root, "robots.txt"))

if errors.empty?
  puts "이상 없음: #{pages.size}개 화면"
else
  puts errors
  exit 1
end
