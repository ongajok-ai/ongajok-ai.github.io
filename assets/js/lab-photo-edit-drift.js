// 「AI 사진 편집, 오차는 어디서 생기고 어떻게 쌓일까」의 밀어 보기와 코드 복사. 이 파일이 없어도 열 번째 사진과 숫자는 모두 보인다.
{
  document.querySelectorAll('.lab-play').forEach(box => {
    const $ = s => box.querySelector(s), data = JSON.parse($('script').textContent), slide = $('[type=range]'), [less, more] = box.querySelectorAll('.lab-step button')
    const cards = [...box.querySelectorAll('.lab-three figure')], ready = new Set()
    const src = (key, k, zoom) => `${box.dataset.dir}${k ? `${key}-${String(k).padStart(2, '0')}` : 'start'}${zoom ? '-zoom' : ''}.webp`
    function draw() {
      const k = +slide.value, view = $('[name=lab-view]:checked').value, zoom = view === 'zoom'
      cards.forEach(card => {
        const key = card.dataset.key, d = data[key], img = card.querySelector('img'), name = card.dataset.name
        if (!ready.has(key + view)) { ready.add(key + view); for (let i = 0; i <= 10; i++) new Image().src = src(key, i, zoom) } // 밀 때 끊기지 않게
        img.src = src(key, k, zoom)
        img.alt = k ? `${name} ${k}번 뒤의 ${zoom ? '볼과 입' : '얼굴과 카페 배경'}. 색 차이 ${d.de[k].toFixed(2)}.` : '처음 사진.'
        card.querySelector('output').textContent = d.de[k].toFixed(2)
        const [all, fine] = card.querySelectorAll('small')
        all.textContent = `온 사진 ${d.all[k].toFixed(2)}`; fine.textContent = `잔무늬 ${d.fine[k].toFixed(2)}배`
      })
      $('.lab-step strong').textContent = k ? `${k}번 뒤` : '처음 사진'
      less.disabled = k === 0; more.disabled = k === 10
      const text = cards.map(c => `${c.dataset.name} ${data[c.dataset.key].de[k].toFixed(2)}`).join(', ')
      $('.lab-say').textContent = k ? `볼과 이마의 색 차이는 ${text}이에요.` : '세 갈래 모두 같은 사진에서 출발해요. 오른쪽으로 밀어 보세요.'
      slide.setAttribute('aria-valuetext', k ? `${k}번 뒤. ${text}` : '처음 사진')
    }
    const step = n => { slide.value = +slide.value + n; draw() }
    less.addEventListener('click', () => step(-1)); more.addEventListener('click', () => step(1))
    box.addEventListener('input', draw)
  })
  document.querySelectorAll('.lab-code .cta').forEach(button => button.addEventListener('click', async () => {
    const pre = button.closest('.lab-code').querySelector('pre')
    try { await navigator.clipboard.writeText(pre.textContent.trim() + '\n'); button.textContent = '복사했어요' }
    catch { getSelection().selectAllChildren(pre); button.textContent = '골라 두었어요. 복사해 주세요' }
  }))
}
