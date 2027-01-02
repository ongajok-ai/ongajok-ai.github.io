// 글과 링크는 이 파일 없이도 모두 보인다. 여기서는 누르는 놀이와 영상, 예고 창만 다룬다.
const $ = s => document.querySelector(s)
// 바꿔 쓰는 말. 한국어와 영어의 자리를 같게 둔다. 처음부터 보이는 말은 _data/text.yml과 _data/en/text.yml에 있다.
const SITE = {
  ko: { close: '닫기', preview: '아직 본문이 없는 예고 글이에요.', copied: '주소를 복사했어요.', failed: '공유하지 못했어요. 주소창의 주소를 복사해 주세요.' },
  en: { close: 'Close', preview: 'This is a preview. The full post isn’t up yet.', copied: 'Link copied.', failed: 'Sharing didn’t work. Please copy the link from your address bar.' }
}[document.documentElement.lang]

function playVideo(link) {
  const frame = document.createElement('iframe')
  frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&playsinline=1&rel=0'
  frame.title = link.dataset.title
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
  frame.allowFullscreen = true
  frame.referrerPolicy = 'strict-origin-when-cross-origin'
  const box = document.createElement('div')
  box.className = 'tall' in link.dataset ? 'movie tall' : 'movie'
  box.append(frame)
  link.replaceWith(box)
  frame.focus()
}

function openPreview(link) {
  let modal = $('dialog')
  if (!modal) {
    modal = document.createElement('dialog')
    modal.setAttribute('aria-labelledby', 'previewTitle')
    modal.innerHTML = '<span class="cover"><img width="480" height="260" alt=""></span><h2 id="previewTitle"></h2><p></p><small></small><form method="dialog"><button class="cta">' + SITE.close + '</button></form>'
    document.body.append(modal)
  }
  const { cover, title, text, date } = link.dataset
  modal.querySelector('img').src = cover
  modal.querySelector('h2').textContent = title
  modal.querySelector('p').textContent = text
  modal.querySelector('small').textContent = date + ' · ' + SITE.preview
  modal.showModal()
}

document.querySelectorAll('[data-preview]').forEach(a => a.setAttribute('aria-haspopup', 'dialog'))

document.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const video = event.target.closest('[data-video]')
  const preview = event.target.closest('[data-preview]')
  if (!video && !(preview && window.HTMLDialogElement)) return // dialog가 없으면 예고 글 주소로 간다
  event.preventDefault()
  video ? playVideo(video) : openPreview(preview)
})

// 다리 세기. 아직 한국어 글에서만 쓴다
document.querySelectorAll('.counting').forEach(game => {
  const paws = [...game.querySelectorAll('.paw')]
  const state = game.querySelector('.countState'), restart = game.querySelector('.restart')
  const face = game.querySelector('.reaction img'), who = game.querySelector('.reaction .sr'), line = game.querySelector('.reaction .line')
  const first = { src: face.src, state: state.textContent, who: who.textContent, line: line.textContent }
  new Image().src = face.dataset.surprised

  paws.forEach(paw => paw.addEventListener('click', () => {
    if (paw.hasAttribute('aria-disabled')) return
    const count = game.querySelectorAll('.paw[aria-disabled]').length + 1
    paw.firstElementChild.textContent = count
    paw.setAttribute('aria-disabled', 'true')
    paw.setAttribute('aria-label', `${paw.dataset.label} 다리, 센 순서 ${count}번`)
    restart.hidden = false
    state.textContent = `지금까지 ${count}개를 셌어요.`
    if (count === paws.length) {
      face.src = face.dataset.surprised
      face.width = 144; face.height = 130
      who.textContent = '궁금이가 놀라서 말해요. '
      line.textContent = '어라? 다리가 다섯 개나 돼!'
    }
  }))

  restart.addEventListener('click', () => {
    paws.forEach(paw => {
      paw.removeAttribute('aria-disabled')
      paw.firstElementChild.textContent = ''
      paw.setAttribute('aria-label', paw.dataset.label + ' 다리 세기')
    })
    paws[0].focus({ preventScroll: true })
    restart.hidden = true
    state.textContent = first.state
    face.src = first.src
    face.width = 124; face.height = 125
    who.textContent = first.who
    line.textContent = first.line
    game.closest('article').querySelectorAll('details').forEach(d => { d.open = false })
  })
})

// 공유하기. 공유 창이 없는 브라우저에서는 주소를 복사한다.
document.querySelectorAll('.share').forEach(box => {
  const url = $('link[rel=canonical]').href
  const status = box.querySelector('[role=status]')
  if (!navigator.share && !navigator.clipboard) return
  box.hidden = false
  box.querySelector('button').addEventListener('click', async () => {
    if (navigator.share) {
      try {
        return await navigator.share({ title: $('h1').textContent, url })
      } catch (error) {
        if (error.name === 'AbortError') return // 공유 창을 그냥 닫음
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      status.textContent = SITE.copied
    } catch {
      status.textContent = SITE.failed
    }
  })
})
