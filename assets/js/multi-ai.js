// 「AI 하나만 쓰면 손해일까?」 글의 놀이. 이 파일이 없어도 그림과 설명은 모두 보인다.
{
  const $ = (box, s) => box.querySelector(s), all = (box, s) => [...box.querySelectorAll(s)]
  const each = (s, run) => document.querySelectorAll(s).forEach(run)
  const onReturn = run => addEventListener('pageshow', run) // 뒤로 가기로 돌아오면 브라우저가 전에 넣은 값을 되살린다

  each('.mx-tools', box => {
    const show = pick => {
      const { rate } = pick.dataset, heads = all(box, `.mx-crowd .g${pick.value}`).length
      box.dataset.on = ''
      all(box, '.mx-crowd i, .mx-key li').forEach(e => e.classList.toggle('on', e.classList.contains('g' + pick.value)))
      $(box, '.mx-say').textContent = rate < 1 ? `나와 같은 답은 ${rate}%. 100명 가운데 한 명이 채 안 돼요.` : `나와 같은 답은 ${rate}%. 100명 가운데 ${heads}명쯤이에요.`
    }
    box.addEventListener('change', e => show(e.target))
    onReturn(() => { const kept = $(box, 'input:checked'); if (kept) show(kept) })
  })

  each('.mx-sort', box => {
    const jobs = all(box, '.mx-job'), say = $(box, '.mx-say'), next = $(box, '.mx-next')
    let now, same
    function show(i) {
      now = i
      if (!i) {
        same = 0
        all(box, 'button[data-pick]').forEach(b => { b.removeAttribute('aria-disabled'); b.removeAttribute('aria-pressed'); b.classList.remove('best') })
      }
      jobs.forEach((job, j) => { job.hidden = j !== i; $(job, '.mx-why').hidden = true })
      say.textContent = ''
      next.hidden = true
    }
    jobs.forEach(job => job.addEventListener('click', e => {
      const button = e.target.closest('button[data-pick]')
      if (!button || button.hasAttribute('aria-disabled')) return
      const { best } = job.dataset, { pick } = button.dataset, why = $(job, '.mx-why')
      all(job, 'button').forEach(b => {
        b.setAttribute('aria-disabled', 'true')
        b.setAttribute('aria-pressed', b === button)
        b.classList.toggle('best', b.dataset.pick === best)
      })
      if (pick === best) same++
      const head = pick === best ? '온가족 AI도 같은 생각이에요!' : (best === 'light' && pick === 'main' ? '주력 AI에 맡겨도 괜찮아요. ' : '') + $(why, 'b').textContent
      const last = now === jobs.length - 1
      say.textContent = `${head} ${why.lastChild.textContent.trim()}` + (last ? ` 여섯 가지 가운데 ${same}가지를 같게 골랐어요. 정답은 아니니 내 일에 맞게 바꿔도 돼요.` : '')
      next.textContent = last ? '처음부터 다시' : '다음 일'
      next.hidden = false
    }))
    next.addEventListener('click', () => {
      show((now + 1) % jobs.length)
      $(jobs[now], '.mx-task').focus({ preventScroll: true })
    })
    show(0)
  })

  each('.mx-cascade', box => {
    const slide = $(box, 'input'), LIGHT = .02, MAIN = .59, FULL = .61
    const first = all(box, '.mx-dots:not(.two) i'), second = all(box, '.two i'), bars = all(box, '.mx-cost i')
    function draw() {
      const n = +slide.value, again = MAIN * n / 100, sum = LIGHT + again, less = Math.round((1 - sum / MAIN) * 100)
      first.forEach((dot, i) => dot.classList.toggle('on', i >= 100 - n))
      second.forEach((dot, i) => dot.classList.toggle('on', i < n))
      bars[0].style.width = LIGHT / FULL * 100 + '%'
      bars[1].style.width = again / FULL * 100 + '%'
      $(box, '.mx-n').textContent = n
      $(box, '.mx-sum').textContent = sum.toFixed(2) + '달러'
      $(box, 'output').textContent = `100개 중 ${n}개`
      const result = sum > MAIN ? `두 번씩 돈을 내느라 주력 AI만 쓸 때보다 ${less > -2 ? '조금' : '오히려'} 비싸요.` : less < 5 ? '주력 AI만 쓸 때와 거의 같아요.' : `주력 AI만 쓸 때보다 약 ${less}% 적어요.`
      $(box, '.mx-say').textContent = `가벼운 AI 0.02달러에 주력 AI ${again.toFixed(2)}달러를 더해요. ${result}`
      slide.setAttribute('aria-valuetext', `100개 중 ${n}개, ${sum.toFixed(2)}달러. ${result}`)
    }
    slide.addEventListener('input', draw)
    onReturn(draw)
  })

  each('.mx-test', box => {
    const rows = all(box, 'tbody tr').map(tr => all(tr, 'input')), say = $(box, '.mx-say'), start = say.textContent
    const tidy = n => +n.toFixed(1), EXAMPLE = [[2, 3], [6, 2], [4, 4], [9, 5], [5, 3]]
    function draw() {
      const done = rows.filter(([, a, b]) => a.value && b.value && a.validity.valid && b.validity.valid)
      if (!done.length) return say.textContent = start
      const [one, two] = [1, 2].map(i => done.reduce((sum, row) => sum + +row[i].value, 0))
      const gap = Math.abs(one - two), alike = gap <= Math.max(one, two) * .2 + 1e-9 // 20%까지 비슷함. 소수 계산 오차를 봐준다
      const made = rows.every(([, a, b], i) => a.value == EXAMPLE[i][0] && b.value == EXAMPLE[i][1])
      say.textContent = (made ? '지어낸 예시예요. ' : '') + `${done.length}가지 일을 더하면 AI 1은 ${tidy(one)}분, AI 2는 ${tidy(two)}분. ` +
        (alike ? '비슷하니 더 싼 쪽을 써도 좋아요.' : `${one < two ? 'AI 1' : 'AI 2'}을 고치는 시간이 ${tidy(gap)}분 짧으니 그쪽이 내 일에 더 맞아요.`.replace('AI 2을', 'AI 2를')) +
        (done.length < 5 ? ' 다섯 가지를 다 채우면 더 믿을 만해요.' : '')
    }
    box.addEventListener('input', draw)
    $(box, '.mx-eg').addEventListener('click', () => {
      EXAMPLE.forEach((time, i) => {
        rows[i][0].value ||= rows[i][0].placeholder
        rows[i][1].value = time[0]
        rows[i][2].value = time[1]
      })
      draw()
    })
    $(box, '.mx-clear').addEventListener('click', () => { rows.flat().forEach(i => { i.value = '' }); draw() })
    onReturn(draw)
  })

  each('.mx-copy', box => $(box, 'button').addEventListener('click', async () => {
    const text = $(box, '.mx-paste'), say = $(box, '.mx-say')
    try {
      await navigator.clipboard.writeText(text.innerText)
      say.textContent = '복사했어요. 쓰는 AI에 붙여 넣고 [ ] 안을 바꿔 보세요.'
    } catch {
      getSelection().selectAllChildren(text)
      say.textContent = '글을 골라 두었어요. 복사 단추나 단축키로 복사해 주세요.'
    }
  }))
}
