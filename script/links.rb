# 바깥 링크 가운데 사라진 것을 찾는다. 사용: bundle exec ruby script/links.rb _site
# 로봇을 막는 사이트(403, 429 등)나 잠깐의 서버 오류는 사라진 것으로 보지 않는다.
require "nokogiri"
require "net/http"
require "uri"

root = File.expand_path(ARGV[0] || "_site")
pages = Hash.new { |h, k| h[k] = [] }
Dir.glob("#{root}/**/*.html").each do |file|
  Nokogiri::HTML5(File.read(file, encoding: "UTF-8")).css("a[href^='http']").each do |a|
    url = a["href"].sub(/#.*/, "")
    pages[url] |= [file.delete_prefix(root)] unless url.start_with?("https://ongajok-ai.github.io")
  end
end
abort "바깥 링크를 하나도 찾지 못했습니다: #{root}" if pages.empty?

def status(url, hops = 5)
  uri = URI(url.gsub(/[^[:ascii:]]/) { |c| URI.encode_www_form_component(c) }) # 한글 주소
  res = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 10, read_timeout: 15) do |http|
    http.request_get(uri.request_uri, "User-Agent" => "Mozilla/5.0 (link check)") { |r| break r }
  end
  return res.code.to_i unless res.is_a?(Net::HTTPRedirection) && res["location"] && hops.positive?
  status(URI.join(url, res["location"]).to_s, hops - 1)
end

gone = pages.keys.select do |url|
  code = begin
    status(url)
  rescue Socket::ResolutionError
    "주소를 찾을 수 없음"
  rescue StandardError => e
    puts "확인 못 함 #{url} (#{e.class})"
    next
  end
  puts "#{code} #{url}"
  [404, 410, "주소를 찾을 수 없음"].include?(code)
end
if gone.empty?
  puts "사라진 링크 없음: #{pages.size}개 확인"
else
  gone.each { |url| puts "사라진 링크 #{url} (#{pages[url].join(', ')})" }
  exit 1
end
