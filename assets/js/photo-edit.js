// 「AI 사진 편집, 왜 고칠수록 얼굴이 달라질까?」 글의 체험. 이 파일이 없어도 그림과 예시 문장은 모두 보인다.
{
  const $ = (box, s) => box.querySelector(s), all = (box, s) => [...box.querySelectorAll(s)]
  const each = (s, run) => document.querySelectorAll(s).forEach(run)

  each('.pe-cheek', box => {
    const slide = $(box, '[type=range]'), now = $(box, '.pe-now'), first = $(box, 'img'), bars = all(box, '.pe-graph i')
    const src = (view, n) => `${box.dataset.dir}${view}-${String(n).padStart(2, '0')}.jpg`, ready = new Set()
    function draw() {
      const n = +slide.value, view = $(box, '[name=pe-view]:checked').value, v = bars[n].dataset.v
      if (!ready.has(view)) { ready.add(view); bars.forEach((_, i) => { new Image().src = src(view, i) }) } // 밀 때 끊기지 않게 미리 받는다
      const part = view === 'cheek' ? '볼' : '얼굴과 카페 배경'
      first.src = src(view, 0)
      first.alt = `처음 사진의 ${part}.`
      now.src = src(view, n)
      now.alt = n ? `${n}번째 사진의 ${part}. 피부색이 처음과 ${v}만큼 다르다.` : `처음 사진의 ${part}.`
      bars.forEach((b, i) => b.classList.toggle('on', i === n))
      $(box, '.pe-when').textContent = n ? `${n}번째 사진` : '처음 사진'
      const say = !n ? '아직 아무것도 부탁하지 않은 사진이에요. 오른쪽으로 밀어 보세요.'
        : view === 'same' ? `피부색 차이 ${v}. 전체로 보면 같은 사람이고, 차이를 찾기 어려워요.`
        : `피부색 차이 ${v}. ` + (v < 1 ? '아직은 거의 똑같아 보여요.' : v < 2 ? '조금씩 붉어지고 있어요.' : '볼의 붉은 얼룩과 가는 줄무늬를 찾아보세요.')
      $(box, '.pe-say').textContent = say
      slide.setAttribute('aria-valuetext', n ? `${n}번째 사진, 피부색 차이 ${v}` : '처음 사진')
    }
    slide.addEventListener('input', draw)
    box.addEventListener('change', e => { if (e.target !== slide) draw() })
    for (const start of ['pointerenter', 'focusin']) box.addEventListener(start, draw, { once: true })
  })

  each('.pe-ask', box => {
    const rows = all(box, '.pe-change > div').map(div => ({ pick: $(div, 'label input'), name: $(div, 'label span').textContent, text: $(div, '[type=text]') }))
    const keeps = all(box, '.pe-keep input'), say = $(box, '.pe-say'), copy = $(box, '.cta'), notes = all(box, '.pe-note')
    const saved = { one: ['shirt'], all: ['shirt', 'wall', 'glasses'] }
    let mode = 'one'

    const bare = word => word.replace(/[^가-힣a-z0-9]+$/i, '') // 끝의 따옴표와 괄호는 빼고 본다
    const end = word => { const c = bare(word).slice(-1).charCodeAt() - 0xac00; return c >= 0 && c < 11172 ? c % 28 : -1 } // 받침 번호. 한글이 아니면 -1
    // 이미 '로'를 붙여 쓴 말인지 본다. '통로'는 앞 글자 받침으로, '도로'는 목록으로 가린다.
    // ponytail: 목록에 없는 장소 이름은 '로'가 한 번만 붙는다. 어색한 말이 나오면 목록에 더한다.
    const done = word => { const w = bare(word); return w.endsWith('으로') || w.endsWith('로') && [-1, 0, 8].includes(end(w.slice(0, -1))) && !/(^|\s)(도로|대로|미로|수로|회로|차로|화로|철로|활주로|고속도로|자전거도로)$/.test(w) }
    const ro = word => done(word) ? word : word + (end(word) < 0 ? '(으)로' : [0, 8].includes(end(word)) ? '로' : '으로')
    const ONE = {
      shirt: v => `옷만 ${ro(v)} 바꿔 줘.`, wall: v => `배경만 ${ro(v)} 바꿔 줘.`, glasses: v => `${v}만 씌워 줘.`,
      light: v => `빛만 ${v} 바꿔 줘.`, add: v => `${v}만 더해 줘.`, remove: v => `${v}만 지워 줘.`
    }
    const value = row => row.text.value.trim() || row.text.placeholder

    function draw() {
      const on = rows.filter(r => r.pick.checked), has = key => on.some(r => r.pick.value === key)
      keeps.forEach(k => { k.disabled = on.some(r => r.name === k.value) })
      const stay = keeps.filter(k => k.checked && !k.disabled).map(k => k.value === '배경' && (has('add') || has('remove')) ? '나머지 배경' : k.value)
      const last = stay.at(-1), keep = last ? `${stay.join(', ')}${end(last) ? '은' : '는'} 그대로 둬.\n` : ''
      notes.forEach(n => { n.hidden = n.dataset.for !== mode })
      const paste = $(box, `[data-for=${mode}] .pe-paste`)
      copy.disabled = !on.length
      if (!on.length) { paste.textContent = '지금까지 바꾼 것을 하나 이상 골라 주세요.'; say.textContent = ''; return }
      if (mode === 'one') {
        paste.textContent = `${ONE[on[0].pick.value](value(on[0]))}\n${keep}다른 곳은 바꾸지 마.`
        say.textContent = '다음에 또 고칠 때도 그대로 둘 것을 다시 적어 주세요.'
      } else {
        const off = rows.filter(r => !r.pick.checked).map(r => r.name)
        paste.textContent = `이 사진을 아래처럼 한 번에 바꿔 줘.\n${on.map(r => `- ${r.name}: ${value(r)}`).join('\n')}\n${keep}적지 않은 곳은 바꾸지 마.`
        say.textContent = '처음 사진을 다시 올리고 붙여 넣으세요.' + (off.length ? ` 고르지 않은 것(${off.join(', ')})은 처음 모습으로 돌아가요.` : '')
      }
    }
    box.addEventListener('change', e => {
      if (e.target.name === 'pe-mode') {
        saved[mode] = rows.filter(r => r.pick.checked).map(r => r.pick.value)
        mode = e.target.value
        rows.forEach(r => { r.pick.checked = false; r.pick.type = mode === 'one' ? 'radio' : 'checkbox' })
        rows.forEach(r => { r.pick.checked = saved[mode].includes(r.pick.value) })
        $(box, '.pe-q').textContent = mode === 'one' ? '이번에 바꿀 것 하나' : '지금까지 바꾼 것 모두'
      }
      draw()
    })
    box.addEventListener('input', e => {
      const row = rows.find(r => r.text === e.target)
      if (row) { row.pick.checked = true; draw() }
    })
    copy.addEventListener('click', async () => {
      const paste = $(box, `[data-for=${mode}] .pe-paste`)
      try {
        await navigator.clipboard.writeText(paste.textContent)
        say.textContent = mode === 'one' ? '복사했어요. 사진을 올린 AI에 붙여 넣으세요.' : '복사했어요. 처음 사진을 다시 올리고 붙여 넣으세요.'
      } catch {
        getSelection().selectAllChildren(paste)
        say.textContent = '글을 골라 두었어요. 복사 단추나 단축키로 복사해 주세요.'
      }
    })
    draw()
  })
}
