# 온가족 AI 블로그

Jekyll 블로그다. `main`에 올리면 GitHub Actions가 검사하고, 이상이 없을 때만 GitHub Pages에 반영한다. 주소는 https://ongajok-ai.github.io 이다.

## 새 글 쓰기

`_posts/2027-01-05-short-name.md`처럼 파일 하나를 만든다. `short-name`은 짧은 영문으로 쓰며 그대로 주소가 된다(`/parents/short-name/`). 같은 방에서 같은 이름을 두 번 쓰면 앞 글이 덮인다.

```yaml
---
title: 글 제목
description: 목록과 검색에 나오는 한 줄 설명
category: parents        # parents, kids, trends, lab 가운데 하나. 꼭 쓴다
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
| `play: true` | 직접 해 보는 놀이를 쓰는 글. 아래 표 참고 |
| `minutes: 3` | "3분이면 읽어요" |
| `steps: true` | `##` 제목 앞에 01, 02 번호를 붙임 |
| `title_parts: [앞말, 붙여 둘 말]` | 제목 줄이 바뀔 때 떨어지면 안 되는 묶음 |
| `series: 짧은-영문` | 같은 소재의 글끼리 같은 값을 쓰면 글 끝에서 서로 이어진다. `series_label`(부모편, 학생편, 유아편)을 함께 쓴다 |
| `easy: parents/이름` | 다락 연구실 글에만 쓴다. 이름이 다른 쉬운 글과 이을 때. 아래 「다락 연구실」 참고 |
| `sources` | 출처 목록. 항목마다 `text`, `url`, `link`(링크 글자) |
| `preview: true` | 예고 글. 본문 없이 제목, 설명, 앞날의 `date`만 쓴다. feed와 sitemap에는 빠진다 |
| `image: /assets/images/파일.png` | 이 글만의 공유 이미지(1200×630) |

- 날짜가 앞날이어도 올리는 즉시 보인다. 아직 공개하지 않을 글은 `_drafts/short-name.md`에 두고, front matter에 `date`를 쓴다.
- `_drafts/`는 이 컴퓨터에만 둔다(`.gitignore`). 공개 저장소에 올리면 GitHub에서 읽을 수 있기 때문이다.
- 초안을 공개할 때는 날짜를 붙여 `_posts/`로 옮긴다.

## 다락 연구실

원리와 수식, 논문과 시험까지 깊게 다루는 글을 두는 네 번째 방이다. 주소는 `/lab/`이고 `category: lab`을 쓴다. 파일은 `_posts/lab/`에 둔다. 쉬운 글과 날짜와 이름이 같아도 겹치지 않게 하려는 것이다.

- 가족 독자가 어려운 글을 먼저 만나지 않게, 위쪽 메뉴와 첫 화면의 「새로 올라온 글」, 「다음 글 예고」에는 나오지 않는다. 첫 화면 지붕의 다락, 쉬운 글의 끝, 소개 화면에서 들어간다. feed와 사이트맵에는 들어간다.
- 쉬운 글과 파일 이름을 똑같이 하면(`/trends/x/`와 `/lab/x/`) 두 글의 끝에 서로의 카드가 저절로 생긴다. 따로 적을 것은 없다.
- 이름이 다르면 심화 글에 `easy: 방/이름`을 쓴다. 예: 다음 말 맞히기 부모편과 이으려면 `easy: parents/next-word-parents`. 쉬운 글은 고치지 않는다. `easy`를 쓰면 이름이 같은 글과는 잇지 않는다.
- 아이편(`kids`)은 유아편과 학생편 모두 잇지 않는다. 심화 글의 `series`는 카드로 나오지 않는다.
- `cover`를 비우면 `assets/art/covers/lab.svg`가 나온다.
- 영어 방은 첫 영어 심화 글을 올릴 때 연다. 글은 `_en/lab/이름.md`에 쓰고(한국어 글에 `easy`가 있으면 같은 값을 쓴다), `lab/index.html`을 `en/lab/index.html`로 복사해 `title`과 `description`을 `_data/en/rooms.yml`의 `heading`과 `lead`로 바꾼다. 그러면 영어 첫 화면의 시계도 다락으로 바뀌고 언어 단추도 이어진다.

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

### 직접 해 보는 놀이와 단계별 그림

front matter에 `play: true`를 써야 `play.css`와 `play.js`가 함께 나온다. 놀이의 문장과 점수는 `_data/play.yml`에 있다. 점수는 설명하려고 정한 숫자이므로 글에서 실제 측정값처럼 쓰지 않는다.

| 부르는 법 | 하는 일 |
|---|---|
| `{% include play/next.html said="앞말 \| 앞말" word="다음 말" note="설명" %}` | 앞말 → AI → 다음 말 그림. `box="척척이"`로 상자 이름을 바꾼다 |
| `{% include play/loop.html said="앞말" words="말:점수 \| 말:점수" note="설명" %}` | 점수 매기기 → 고르기 → 붙이기 그림 |
| `{% include play/learn.html note="설명" %}` | AI가 배우는 두 단계 그림 |
| `{% include play/context.html key="cha" %}` | 앞말을 바꾸면 점수가 달라지는 놀이(`cha`, `lunch`) |
| `{% include play/chain.html key="dinner" %}` | 한 조각씩 골라 문장을 잇는 놀이(`dinner`, `rain`) |
| `{% include play/practice.html %}` | 책과 비교해 조금씩 고치는 연습 |
| `{% include play/dinner.html %}` | 상황을 더해 저녁 메뉴를 좁히는 놀이 |
| `{% include play/duel.html key="r1" %}`, `play/score.html` | 척척이와 대결(`r1`~`r3`)과 점수판 |
| `{% include play/odd.html %}` | 이상한 문제 찾기 |
| `{% include play/animals.html %}`, `play/snow.html` | 목소리가 나오는 유아 놀이. 소리는 `assets/audio/next-word/` |

같은 놀이를 한 글에서 두 번 부를 때는 `key`가 달라야 한다.

방 이름과 빈 화면 문구는 `_data/rooms.yml`에 있다.

## 한국어와 영어를 한 벌로 쓰기

영어 화면은 `/en/` 아래에 있고 주소의 나머지는 한국어와 같다(`/trends/x/`와 `/en/trends/x/`). 주소가 같으면 짝으로 보고 언어 단추, hreflang, 사이트맵을 알아서 잇는다. 따로 적을 것은 없다. 영어 글이 아직 없으면 한국어 글의 English 단추는 영어 첫 화면으로 간다.

1. 한국어 글을 `_posts/2027-01-05-short-name.md`에 쓴다.
2. 영어 글을 `_en/<방>/short-name.md`에 쓴다. 파일 이름에 날짜를 붙이지 않고, 한국어 글과 이름을 똑같이 한다. 번역하지 말고 미국 부모에게 말하듯 새로 쓰되 사실, 숫자, 한계, 출처는 한국어 글과 같게 한다.

```yaml
---
title: Post title
description: One line for lists and search
date: 2027-01-05                  # 꼭 쓴다. 한국어 글과 같은 날
category: parents                 # 폴더 이름과 같게
topic: Family rules
cover: /assets/images/en/short-name.jpg
image: /assets/images/en/short-name-share.jpg
---
```

나머지 값은 한국어 글과 같다. `title_parts`는 영어에 필요 없고, `video`는 영어 영상이 있을 때만 쓴다. `talk.html`의 `who`는 Steady(든든이), Sunny(다정이), Curio(궁금이), Snappy(척척이)다.

문구는 한국어와 영어 파일의 같은 자리에 둔다. 한쪽에 줄을 더하면 다른 쪽에도 더한다.

| 무엇 | 한국어 | 영어 |
|---|---|---|
| 메뉴, 바닥글, 공유 같은 공통 문구 | `_data/text.yml` | `_data/en/text.yml` |
| 방 이름과 빈 화면 | `_data/rooms.yml` | `_data/en/rooms.yml` |
| 그림과 놀이에 처음부터 보이는 글, 대체 글 | `_data/<놀이>.yml` | `_data/en/<놀이>.yml` |
| 누른 뒤 바뀌는 말 | `assets/js/<놀이>.js` 맨 위 `T.ko` | 같은 파일의 `T.en` |
| 글자가 든 그림, 공유 그림(1200×630) | `assets/images/` | `assets/images/en/` |

- 그림 파일(`_includes/`)은 언어마다 복사하지 않는다. 첫 줄에 `{%- assign data = site.data[page.lang] | default: site.data -%}`를 쓰고 `data["<놀이>"]`에서 문구를 꺼낸다. 조사값이나 단가 같은 숫자는 그림 파일에 한 번만 둔다.
- 다음 말 놀이(`play/`)와 `count-cat.html`은 아직 한국어만 된다. 영어 글을 쓸 때 문장과 점수는 `_data/play.yml`과 같은 모양으로 `_data/en/play.yml`에, `_includes/play/`에 적힌 문구는 두 `play.yml`에, 누른 뒤의 말은 `play.js`의 `T`에 둔다. 글자가 길어 360px에서 잘리지 않는지 꼭 띄워 본다.
- `script/check.rb`는 영어 화면에 남은 한글, `lang`, 언어 단추와 hreflang의 짝, canonical, 사이트맵을 본다. 영어 글만 있고 한국어 짝이 없으면 막고, 한국어 글만 있으면 통과한다. 그래서 한국어를 먼저 올리고 영어를 나중에 올려도 된다.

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

## 올린 뒤 확인

`main`에 올리면 1~3분 뒤 반영된다. 저장소의 Actions에서 「검사하고 올리기」가 초록색인지 보고, 글 주소를 열어 확인한다. 검사에 걸리면 블로그는 이전 상태 그대로 남는다. 로그에 나온 문제를 고쳐 다시 올린다. 저장소 설정의 Pages → Source가 「GitHub Actions」여야 이렇게 동작한다.

「바깥 링크 확인」은 매주 월요일 오전 9시에 글의 출처 링크가 사라졌는지 본다. 손으로 볼 때는 `bundle exec ruby script/links.rb _site`를 쓴다.

## 인스타 릴스 영상

영상 파일은 이 저장소에 넣지 않는다(사이트 한도가 1GB이고, 넣으면 검사에 걸린다). 인스타에 올릴 때 필요한 공개 주소는 [media 저장소](https://github.com/ongajok-ai/media)에 `<글 이름>/reel.mp4`로 올려 `https://ongajok-ai.github.io/media/<글 이름>/reel.mp4`를 쓴다. 카드 그림은 지금처럼 `assets/images/feed/<글 이름>/`에 둔다.

## 방문 집계와 검색 등록

- 방문은 [GoatCounter](https://www.goatcounter.com)로 센다. `_config.yml`의 `goatcounter`에 사이트 코드를 쓰면 켜지고, 비우면 꺼진다. 켜면 소개 화면에 안내 문장이 함께 나온다.
- 숫자는 사람 수가 아니라 글을 본 횟수다. 같은 사람이 글 세 개를 보면 3이다.
- 내 방문을 빼려면 쓰는 브라우저마다 `https://ongajok-ai.github.io/#toggle-goatcounter`를 한 번 연다.
- `webmaster_verifications`의 `google`과 `naver_site_verification`은 검색 등록 확인 표시다. 지우면 등록이 풀린다.
