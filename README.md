# 온가족 AI 블로그

GitHub Pages가 바로 빌드하는 Jekyll 블로그다. 주소는 https://ongajok-ai.github.io 이다.

## 새 글 쓰기

`_posts/2027-01-05-short-name.md`처럼 파일 하나를 만든다. `short-name`은 짧은 영문으로 쓰며 그대로 주소가 된다(`/parents/short-name/`). 같은 방에서 같은 이름을 두 번 쓰면 앞 글이 덮인다.

```yaml
---
title: 글 제목
description: 목록과 검색에 나오는 한 줄 설명
category: parents        # parents, kids, trends 가운데 하나. 꼭 쓴다
topic: 가족 약속          # 목록의 작은 분류
---
```

필요할 때만 더 쓰는 값:

| 값 | 뜻 |
|---|---|
| `cover` | 표지. `promise`, `secrets`, `find-cat`, `robot-cleaner` 또는 `/assets/images/파일.jpg`. 비우면 방의 기본 표지 |
| `cover_alt` | 표지에 글이 읽어 주지 않는 내용이 있을 때 쓰는 그림 설명 |
| `show_cover: false` | 글 안에서는 표지를 숨김(목록에는 나옴) |
| `video: "영상ID"` | 표지에 재생 단추가 생김. 꼭 따옴표로 감싼다 |
| `shorts: true` | `video`가 세로 영상(쇼츠)이면 넣는다. 재생 칸이 세로가 됨 |
| `minutes: 3` | "3분이면 읽어요" |
| `steps: true` | `##` 제목 앞에 01, 02 번호를 붙임 |
| `title_parts: [앞말, 붙여 둘 말]` | 제목 줄이 바뀔 때 떨어지면 안 되는 묶음 |
| `sources` | 출처 목록. 항목마다 `text`, `url`, `link`(링크 글자) |
| `preview: true` | 예고 글. 본문 없이 제목, 설명, 앞날의 `date`만 쓴다. feed와 sitemap에는 빠진다 |
| `image: /assets/images/파일.png` | 이 글만의 공유 이미지(1200×630) |

- 날짜가 앞날이어도 올리는 즉시 보인다. 아직 공개하지 않을 글은 `_drafts/short-name.md`에 두고, front matter에 `date`를 쓴다.
- `_drafts/`는 이 컴퓨터에만 둔다(`.gitignore`). 공개 저장소에 올리면 GitHub에서 읽을 수 있기 때문이다.
- 초안을 공개할 때는 날짜를 붙여 `_posts/`로 옮긴다.

## 글 안에서 부르는 그림

앞뒤로 한 줄씩 비우고 쓴다.

```liquid
{% include talk.html who="궁금이" mood="ask" text="바로 가입해도 돼?" %}
{% include talk.html who="든든이" right=true text="나랑 같이 보자." %}
{% include questions.html list="첫 질문 | 둘째 질문" %}
{% include privacy.html %}
{% include answer.html text="정답 문장" %}
{% include count-cat.html prompt="다리는 몇 개일까요?" %}
```

- `who`: 든든이, 다정이, 궁금이, 척척이
- `mood`: smile(기본), happy, ask, look, wink
- `right=true`: 말풍선을 오른쪽에 둔다
- `text` 안에 큰따옴표가 필요하면 바깥을 작은따옴표로 감싼다.

방 이름과 빈 화면 문구는 `_data/rooms.yml`에 있다.

## 로컬 미리보기

Ruby 3.3이 필요하다(GitHub Pages와 같은 버전. Ruby 4에서는 설치되지 않는다). 도구는 이 폴더의 `vendor/`에만 설치한다.

```sh
export PATH="$PWD/vendor/ruby/bin:$PATH"   # vendor/에 둔 Ruby를 쓸 때만
export BUNDLE_PATH="$PWD/vendor/bundle" BUNDLE_APP_CONFIG="$PWD/vendor/.bundle"
bundle install
bundle exec jekyll serve --drafts          # http://127.0.0.1:4000
```

올리기 전 검사:

```sh
bundle exec jekyll build
bundle exec ruby script/check.rb _site
```
